# Тестирование автопилота в SITL {#testing-the-autopilot-in-sitl}

Это руководство рассказывает, как тестировать автопилот и полётный план в SITL (Software In The Loop). SITL компилирует прошивку как программу Linux. Симулятор отправляет данные датчиков в SITL по UDP. SITL отправляет обратно выходы моторов.

Можно использовать два симулятора:

- **Обвязка SITL.** Скрипт Python в репозитории прошивки. У неё есть простая полётная модель, и она запускает автоматические тестовые сценарии. Трёхмерный симулятор ей не нужен.
- **Gazebo Harmonic.** Полноценный трёхмерный физический симулятор.

О функциях и настройках автопилота см. [Flight Plan and Autopilot](/docs/wiki/guides/current/Flight-Plan-and-Autopilot).

## Сборка SITL {#build-sitl}

Таргет SITL включает полётный план (`USE_FLIGHT_PLAN`), GPS (`USE_VIRTUAL_GPS`), удержание высоты и удержание позиции. Дополнительные флаги не нужны.

```bash
cd /path/to/betaflight
make TARGET=SITL
```

На выходе получается `obj/main/betaflight_SITL.elf`.

Чтобы тестировать автопилот крыла, нужна ещё и сборка SITL для крыла (`-DUSE_WING`). У сборки крыла и сборки мультикоптера одно и то же имя выходного файла. Поэтому сначала соберите сборку крыла и скопируйте её. Затем соберите сборку мультикоптера последней, чтобы `obj/main/betaflight_SITL.elf` был сборкой мультикоптера, которую используют остальные команды этого руководства:

```bash
make TARGET=SITL EXTRA_FLAGS="-DUSE_WING"
cp obj/main/betaflight_SITL.elf betaflight_SITL_wing.elf
make TARGET=SITL
cp obj/main/betaflight_SITL.elf betaflight_SITL_quad.elf
```

При изменении `EXTRA_FLAGS` `make` компилирует все файлы заново.

У SITL есть эти параметры командной строки:

| Параметр          | Описание                                                              |
| ----------------- | --------------------------------------------------------------------- |
| `--ip <address>`  | IP-адрес симулятора. По умолчанию `127.0.0.1`.                        |
| `--config <file>` | Применяет команды CLI из файла, сохраняет `eeprom.bin` и завершается. |
| `--gpx`           | Записывает трек полёта и путевые точки в `sitl_track.gpx`.            |

SITL хранит свою конфигурацию в `eeprom.bin` в текущем каталоге.

## Порты {#ports}

| Порт     | Направление       | Содержимое                                        |
| -------- | ----------------- | ------------------------------------------------- |
| UDP 9001 | SITL → RealFlight | Сырые выходы PWM.                                 |
| UDP 9002 | SITL → Gazebo     | Скорости моторов, 0,0–1,0.                        |
| UDP 9003 | Симулятор → SITL  | Состояние FDM (IMU, позиция, скорость, давление). |
| UDP 9004 | Симулятор → SITL  | Каналы RC.                                        |
| TCP 5761 | Оба               | UART1 (MSP и CLI). UART*n* — это TCP 5760+_n_.    |

### Пакет FDM (UDP 9003) {#fdm-packet-udp-9003}

```c
typedef struct {
    double timestamp;                       // seconds
    double imu_angular_velocity_rpy[3];     // rad/s, body frame
    double imu_linear_acceleration_xyz[3];  // m/s², body frame
    double imu_orientation_quat[4];         // w, x, y, z
    double velocity_xyz[3];                 // m/s, ENU (east, north, up)
    double position_xyz[3];                 // longitude, latitude, altitude (m)
    double pressure;                        // Pa
} fdm_packet;
```

С виртуальным GPS `position_xyz` хранит долготу, широту и высоту. Высота — AMSL. Мост Gazebo отражает широту и долготу относительно первого пакета. SITL убирает это отражение. Если широта или долгота вне диапазона, SITL переводит GPS в состояние «нет фикса».

### Пакет RC (UDP 9004) {#rc-packet-udp-9004}

```c
typedef struct {
    double timestamp;       // seconds
    uint16_t channels[16];  // 1000 to 2000
} rc_packet;
```

## Тестирование обвязкой SITL {#test-with-the-sitl-harness}

Обвязка — это `src/test/sitl/sitl_harness.py`. Для каждого сценария она выполняет эти шаги:

1. Записывает конфигурацию через `--config`. ARM на AUX1, AUTOPILOT на AUX2 и ANGLE на AUX3.
2. Запускает SITL.
3. Отправляет пакеты RC и FDM от простой модели квада или крыла.
4. Читает режимы полёта и флаги армирования через MSP на TCP 5761.
5. Выполняет сценарий и проверяет результат.

Запустить один сценарий:

```bash
python3 src/test/sitl/sitl_harness.py --binary obj/main/betaflight_SITL.elf --scenario mission_flight -v
```

Запустить один сценарий крыла. Обвязка использует файл `--binary-wing` для сценариев крыла:

```bash
python3 src/test/sitl/sitl_harness.py --binary betaflight_SITL_quad.elf --binary-wing betaflight_SITL_wing.elf --scenario wing_mission -v
```

Запустить все сценарии:

```bash
python3 src/test/sitl/sitl_harness.py --binary obj/main/betaflight_SITL.elf --scenario all
```

Эта команда не запускает A/B-сценарии спасения и сценарии крыла. Обвязка показывает их как `SKIP`. Чтобы запустить их, также укажите `--binary-b` и `--binary-wing`. См. таблицу ниже.

Обвязка записывает лог для каждого сценария в `--workdir` (по умолчанию `/tmp/sitl_harness`). Если `blackbox_decode` есть в вашем `PATH`, обвязка также пробует декодировать каждый blackbox-файл `.BFL` в каталоге сценария. Ошибки декодирования обвязка игнорирует, и декодирование не меняет результат PASS или FAIL.

| Сценарии                                                                                            | Что они тестируют                                                                                                                        |
| --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `mission_flight`, `mission_corner`, `mission_engage_backwards`                                      | Отрезки, виражи и включение.                                                                                                             |
| `mission_takeoff`, `mission_land`, `mission_vert_rate`                                              | Взлёт, посадка с дизармом и вертикальная скорость.                                                                                       |
| `mission_orbit`, `mission_figure8`                                                                  | Фигуры удержания.                                                                                                                        |
| `mission_yaw`, `mission_face_target`, `mission_face_next`                                           | Поведение рыскания.                                                                                                                      |
| `rx_disable`, `rx_continue`, `rx_land`                                                              | `ap_rx_loss_policy`.                                                                                                                     |
| `geofence_land`, `geofence_rth`, `geofence_rth_rxloss`                                              | `ap_max_distance_from_home` и `ap_geofence_action`.                                                                                      |
| `rescue*`                                                                                           | GPS Rescue, летавшее как полётный план. Некоторым сценариям нужен `--binary-b`.                                                          |
| `wing_mission`, `wing_mission_wind`, `wing_mission_land`                                            | Миссии крыла: линии, виражи, удержания в кружении и посадка у путевой точки `LAND`. Эти и все сценарии `wing_*` требуют `--binary-wing`. |
| `wing_autoland`, `wing_autoland_crosswind`, `wing_autoland_headwind`, `wing_autoland_tailwind_flip` | Круг описания при посадке крыла, вытяжка и касание, также при ветре.                                                                     |
| `wing_go_around_stick`, `wing_go_around_baro`, `wing_go_around_gps`                                 | Уход крыла на второй круг.                                                                                                               |
| `wing_launch_into_althold`, `wing_launch_into_poshold`                                              | Ручной запуск, затем удержание принимает управление.                                                                                     |
| `wing_loiter*`, `wing_althold`, `wing_turn*`                                                        | Удержание позиции крыла (кружение), удержание высоты и виражи.                                                                           |
| `wing_rx_loss_*`, `wing_rescue*`                                                                    | Потеря сигнала аппаратуры крыла и GPS Rescue.                                                                                            |

Обвязка использует TCP 5761. Пока обвязка работает, приложение Betaflight не может подключиться к UART1.

## Тестирование с Gazebo Harmonic {#test-with-gazebo-harmonic}

### Установка Gazebo {#install-gazebo}

В репозитории [aeroloop_gazebo](https://github.com/betaflight/aeroloop_gazebo) есть модели, миры и плагин-мост Betaflight. Используйте ветку `gz`.

```bash
git clone -b gz https://github.com/betaflight/aeroloop_gazebo.git ~/aeroloop_gazebo
cd ~/aeroloop_gazebo
./install_gazebo_harmonic.sh
./build_plugin.sh
```

Скрипт установки добавляет репозиторий пакетов OSRF и устанавливает `gz-harmonic`. Он поддерживает Ubuntu 22.04–24.04. Нельзя установить `gz-harmonic` вместе с Gazebo Classic (`gazebo11`).

`build_plugin.sh` собирает `libBetaflightPlugin.so` в `plugins/build/`. Плагин читает скорости моторов из UDP 9002 и отправляет пакеты FDM в UDP 9003.

Основной мир — `betaloop_iris_betaflight_demo_harmonic.sdf`. Его начало находится в 40.46350, -79.51825 на высоте 0 м. Поэтому в этом мире высота AMSL совпадает с высотой над землёй.

### Запуск симуляции {#start-the-simulation}

Запускатель [Betaloop](https://github.com/betaflight/betaloop) (ветка `gz`) запускает Gazebo и SITL вместе:

```bash
git clone -b gz https://github.com/betaflight/betaloop.git ~/betaloop
cd ~/betaloop
python3 start.py --gazebo-assets ~/aeroloop_gazebo --world betaloop_iris_betaflight_demo_harmonic.sdf --elf /path/to/betaflight/obj/main/betaflight_SITL.elf --gazebo
```

Betaloop также запускает websockify на порту 6761 для приложения Betaflight. Поэтому websockify должен быть в вашем `PATH` перед запуском Betaloop. Если вы установили websockify в виртуальное окружение (см. [Подключение приложения Betaflight](#connect-the-betaflight-app)), сначала активируйте его командой `source ~/.venv/websockify/bin/activate`. Если вы не хотите, чтобы Betaloop запускал websockify, добавьте `--disable-websockify` и запустите websockify сами.

Betaloop запускает SITL в каталоге ELF-файла (`obj/main`). Поэтому SITL хранит `eeprom.bin` в этом каталоге.

Чтобы запустить части вручную, используйте два терминала:

```bash
# Terminal 1
cd /path/to/betaflight
./obj/main/betaflight_SITL.elf
```

```bash
# Terminal 2
cd ~/aeroloop_gazebo
./start_gazebo.sh betaloop_iris_betaflight_demo_harmonic.sdf
```

Gazebo не отправляет пакеты RC. Отправляйте их в UDP 9004 собственным скриптом или используйте класс `RcFeed` из обвязки SITL.

### Настройки физики {#physics-settings}

- Держите `max_step_size` на уровне 0,0025 с или меньше.
- Если компьютер не может работать в реальном времени, уменьшите `real_time_update_rate`.

## Подключение приложения Betaflight {#connect-the-betaflight-app}

Браузер не может открыть TCP-порт. Используйте websockify, чтобы подключить приложение к UART1. Если Betaloop уже запустил websockify, не запускайте второй.

```bash
python3 -m venv ~/.venv/websockify
~/.venv/websockify/bin/pip install websockify
~/.venv/websockify/bin/websockify 127.0.0.1:6761 127.0.0.1:5761
```

В настройках приложения включите **Expert Mode** и **Enable manual connection mode**. Затем выберите **Betaflight SITL** (`ws://127.0.0.1:6761`) и нажмите **Connect**. Настольное приложение подключается к `tcp://127.0.0.1:5761` напрямую.

В SITL `save` и `exit` останавливают программу SITL. Поэтому после нажатия **Save** на вкладке (например на вкладке Flight Plan) запустите SITL снова из того же каталога. SITL читает `eeprom.bin` из текущего каталога. Если запустить его из другого каталога, он не найдёт вашу конфигурацию и полётный план.

## Настройка SITL {#configure-sitl}

Используйте CLI:

```
feature GPS
set gps_provider = VIRTUAL
aux 0 0 0 1700 2100 0 0
aux 1 56 1 1700 2100 0 0
aux 2 1 2 1700 2100 0 0
set mag_calibration = 1,1,1
set ap_max_distance_from_home = 500
set ap_geofence_action = LAND
set ap_rx_loss_policy = LAND
set debug_mode = FLIGHT_PLAN
save
```

- Строки `aux` ставят ARM на AUX1, AUTOPILOT (режим 56) на AUX2 и ANGLE на AUX3.
- У виртуального магнитометра нет калибровки. `mag_calibration = 1,1,1` помечает его как откалиброванный, чтобы автопилот доверял курсу.

Затем добавьте полётный план командой `waypoint` или на вкладке Flight Plan. См. [Команда waypoint](/docs/wiki/guides/current/Flight-Plan-and-Autopilot#the-waypoint-command).

## Полёт миссии {#fly-a-mission}

1. Дождитесь фикса GPS и отсутствия флагов запрета армирования.
2. Поднимите AUX3 (ANGLE) и AUX1 (ARM) в высокое состояние. Газ должен быть низким.
3. Поднимите газ выше `airmode_start_throttle_percent`.
4. Поднимите AUX2 (AUTOPILOT) в высокое состояние.
5. Поставьте газ в среднее положение стика. Во время отрезка автопилот игнорирует газ.

CLI нельзя открыть при заармленном аппарате. Чтобы следить за миссией, запишите лог blackbox с `debug_mode = FLIGHT_PLAN` или используйте трек `--gpx`.

## Что проверять {#things-to-check}

| Тест                                                                   | Ожидаемый результат                                                                                                 |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Включить тумблер AUTOPILOT до армирования.                             | Армирование невозможно. Флаг запрета армирования — AUTOPILOT.                                                       |
| Полететь по плану из путевых точек `FLYOVER` и `FLYBY`.                | Аппарат пролетает промежуточные точки без остановки. Виражи `FLYBY` плавнее. Он останавливается на последней точке. |
| Полететь по `HOLD` с длительностью и `ORBIT` или `FIGURE8`.            | Аппарат замедляется, выполняет фигуру с радиусом `ap_waypoint_hold_radius`, затем продолжает.                       |
| Завершить план точкой `LAND`.                                          | Аппарат снижается с `ap_landing_descent_rate`, обнаруживает касание и дизармляется.                                 |
| Задать `ap_max_distance_from_home` меньше расстояния до путевой точки. | Когда аппарат выходит за предел, он садится (`LAND`) или летит домой и садится (`RTH`).                             |
| Остановить пакеты RC во время миссии.                                  | Результат соответствует `ap_rx_loss_policy`.                                                                        |
| Остановить GPS (отправить широту вне диапазона).                       | Режим AUTOPILOT отключается.                                                                                        |
| Выключить и снова включить тумблер AUTOPILOT.                          | Миссия начинается заново с путевой точки 1.                                                                         |

## Устранение неполадок {#troubleshooting}

### SITL не получает данные FDM {#sitl-gets-no-fdm-data}

- Убедитесь, что симулятор отправляет на `127.0.0.1:9003`.
- Наблюдайте за трафиком через `sudo tcpdump -i lo udp port 9003`.

### Нет фикса GPS {#no-gps-fix}

- Убедитесь, что `position_xyz` хранит долготу, широту и высоту в этом порядке.
- Убедитесь, что `gps_provider` равен `VIRTUAL`, а функция GPS включена.

### Режим AUTOPILOT не включается {#the-autopilot-mode-does-not-engage}

- Убедитесь, что аппарат заармлен и у GPS есть трёхмерный фикс.
- Убедитесь, что вы подняли газ после армирования.
- Убедитесь, что GPS Rescue не активен.
- Убедитесь, что режим AUTOPILOT стоит на канале AUX и канал находится в диапазоне.

### Миссия останавливается {#the-mission-stops}

Задайте `debug_mode = FLIGHT_PLAN` и посмотрите `debug[1]` в логе blackbox. См. [Остановки миссии](/docs/wiki/guides/current/Flight-Plan-and-Autopilot#mission-stops). В SITL, если магнитометр не помечен как откалиброванный, автопилот не доверяет курсу. Задайте `mag_calibration = 1,1,1`.

### Websockify не подключается {#websockify-does-not-connect}

- Убедитесь, что SITL запущен и TCP 5761 открыт.
- Убедитесь, что другая программа (например обвязка SITL) не использует TCP 5761.
- Проверьте порт командой `nc 127.0.0.1 5761`.

## Репозитории {#repositories}

| Репозиторий                                                                 | Ветка    | Назначение                                  |
| --------------------------------------------------------------------------- | -------- | ------------------------------------------- |
| [betaflight/betaflight](https://github.com/betaflight/betaflight)           | `master` | Прошивка, таргет SITL и обвязка SITL.       |
| [betaflight/aeroloop_gazebo](https://github.com/betaflight/aeroloop_gazebo) | `gz`     | Модели, миры Gazebo Harmonic и плагин-мост. |
| [betaflight/betaloop](https://github.com/betaflight/betaloop)               | `gz`     | Запускатель симуляции.                      |
