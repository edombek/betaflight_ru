# Тестирование автопилота Betaflight с SITL и Gazebo в Ubuntu 24.04 {#testing-betaflight-autopilot-with-sitl-and-gazebo-on-ubuntu-2404}

Это руководство описывает, как собрать, настроить и протестировать систему навигации по путевым точкам автопилота Betaflight с помощью симулятора SITL (Software In The Loop) и Gazebo Harmonic в качестве физической модели/модели мира в Ubuntu 24.04 LTS.

## Содержание {#table-of-contents}

- [Обзор](#overview)
- [Архитектура](#architecture)
- [Предварительные требования](#prerequisites)
- [Шаг 1: Установка Gazebo Harmonic](#step-1-install-gazebo-harmonic)
- [Шаг 2: Сборка Betaflight SITL](#step-2-build-betaflight-sitl)
- [Шаг 3: Мир Gazebo и модель квадрокоптера](#step-3-gazebo-world-and-quadcopter-model)
- [Шаг 4: Установка Betaloop Launcher](#step-4-install-the-betaloop-launcher)
- [Шаг 5: Настройка Betaflight для автопилота](#step-5-configure-betaflight-for-autopilot)
- [Шаг 6: Запуск симуляции](#step-6-run-the-simulation)
- [Шаг 7: Загрузка плана полёта и тестирование](#step-7-upload-a-flight-plan-and-test)
- [Сценарии тестирования](#testing-scenarios)
- [Устранение неполадок](#troubleshooting)
- [Справочник](#reference)

---

## Обзор {#overview}

Betaflight SITL компилирует прошивку полётного контроллера в виде нативного исполняемого файла Linux x86_64. Вместо чтения реальных датчиков и управления реальными моторами он обменивается данными по UDP с внешним симулятором физики, который предоставляет данные датчиков (IMU, GPS, барометр) и принимает выходы моторов.

Система путевых точек автопилота (`src/main/flight/autopilot_waypoint.c`) реализует полноценный конечный автомат навигации по путевым точкам, поддерживающий:

- Путевые точки **FLYOVER** (точный путь, пересечение перпендикулярной плоскости)
- Путевые точки **FLYBY** (плавное срезание углов с радиусом поворота)
- Путевые точки **HOLD** (удержание позиции с необязательными шаблонами орбиты или восьмёрки)
- Путевые точки **LAND** (автономное снижение с обнаружением касания)
- **Геозона** (максимальное расстояние от домашней точки с настраиваемыми действиями RTH или посадки)
- **Аварийная посадка** (немедленное снижение в текущей позиции)
- **Нелинейное наведение L1** (плавное следование по пути между путевыми точками)

## Архитектура {#architecture}

```
┌──────────────────────────────────────────────────────────────────────┐
│                        Ubuntu 24.04 Host                            │
│                                                                      │
│  ┌────────────────────┐       UDP        ┌────────────────────────┐  │
│  │  Betaflight SITL   │◄────────────────►│   Gazebo Harmonic      │  │
│  │  (betaflight_SITL  │  9002: PWM out   │                        │  │
│  │       .elf)        │  9003: FDM in    │  ┌──────────────────┐  │  │
│  │                    │  9004: RC in     │  │  Quadcopter      │  │  │
│  │ ┌────────────────┐ │                  │  │  Model + Plugin  │  │  │
│  │ │ Autopilot      │ │                  │  └──────────────────┘  │  │
│  │ │ - Waypoints    │ │                  │                        │  │
│  │ │ - Pos Control  │ │                  │  ┌──────────────────┐  │  │
│  │ │ - L1 Guidance  │ │                  │  │  World Physics   │  │  │
│  │ │ - Landing      │ │                  │  │  (ODE/Bullet)    │  │  │
│  │ └────────────────┘ │                  │  └──────────────────┘  │  │
│  └──────┬─────────────┘                  └────────────────────────┘  │
│         │ TCP :5761                                                   │
│  ┌──────▼─────────────┐                                              │
│  │  Betaflight App    │                                              │
│  │  (Configurator)    │                                              │
│  └────────────────────┘                                              │
└──────────────────────────────────────────────────────────────────────┘
```

### Карта портов UDP {#udp-port-map}

| Порт | Направление       | Содержимое                             |
| ---- | ----------------- | -------------------------------------- |
| 9001 | SITL → RealFlight | Сырой выход PWM (1100–1900 мкс)        |
| 9002 | SITL → Gazebo     | Скорости моторов [0.0 - 1.0]           |
| 9003 | Gazebo → SITL     | Состояние FDM (IMU, положение и т. д.) |
| 9004 | External → SITL   | Вход каналов RC                        |

### Формат пакета FDM (порт 9003, Gazebo → Betaflight) {#fdm-packet-format-port-9003-gazebo--betaflight}

```c
typedef struct {
    double timestamp;                       // seconds
    double imu_angular_velocity_rpy[3];     // rad/s (body frame)
    double imu_linear_acceleration_xyz[3];  // m/s² (NED, body frame)
    double imu_orientation_quat[4];         // quaternion [w, x, y, z]
    double velocity_xyz[3];                 // m/s (ENU for GPS mode)
    double position_xyz[3];                 // Lon, Lat, Alt (for GPS mode)
    double pressure;                        // Pa (barometer)
} fdm_packet;
```

> **Важно**: когда включён `USE_VIRTUAL_GPS` (по умолчанию для SITL), поля позиции интерпретируются как **долгота, широта, высота** в соглашении ENU. Поля скорости — **Ve, Vn, Vup** (восток, север, вверх).

### Формат пакета сервоприводов (порт 9002, Betaflight → Gazebo) {#servo-packet-format-port-9002-betaflight--gazebo}

```c
typedef struct {
    float motor_speed[4];   // normalised [0.0, 1.0], 3D mode: [-1.0, 1.0]
} servo_packet;
```

## Предварительные требования {#prerequisites}

- Ubuntu 24.04 LTS (Noble Numbat)
- Инструментарий GCC (`build-essential`)
- Git
- Веб-браузер (для конфигуратора Betaflight App)
- Python 3 (для прокси websockify)

Установите базовые инструменты сборки:

```bash
sudo apt-get update
sudo apt-get install -y build-essential git curl wget lsb-release gnupg python3 python3-pip
```

## Шаг 1: Установка Gazebo Harmonic {#step-1-install-gazebo-harmonic}

Gazebo Harmonic — текущий выпуск LTS и рекомендуемая версия для Ubuntu 24.04.

### Клонирование ресурсов Aeroloop Gazebo {#clone-the-aeroloop-gazebo-resources}

Репозиторий [aeroloop_gazebo](https://github.com/betaflight/aeroloop_gazebo) содержит модели Gazebo, файлы миров и плагин-мост Betaflight. Клонируйте его, используя ветку `gz`:

```bash
git clone -b gz https://github.com/betaflight/aeroloop_gazebo.git ~/aeroloop_gazebo
```

### Запуск скрипта установки {#run-the-install-script}

Репозиторий включает автоматический скрипт установки, который добавляет репозиторий OSRF и ключи GPG, а также устанавливает Gazebo Harmonic со всеми необходимыми зависимостями для разработки:

```bash
cd ~/aeroloop_gazebo
./install_gazebo_harmonic.sh
```

Скрипт поддерживает Ubuntu 22.04, 23.04, 23.10 и 24.04. Он установит `gz-harmonic` вместе с библиотеками разработки, нужными для сборки плагинов (`libgz-sim8-dev`, `libgz-plugin2-dev`, `libgz-math7-dev` и т. д.).

Проверьте установку:

```bash
gz sim --version
```

> **Примечание**: `gz-harmonic` нельзя установить вместе с `gazebo-classic` (gazebo11). Если у вас установлен старый Gazebo, сначала удалите его командой `sudo apt remove gazebo11`.

## Шаг 2: Сборка Betaflight SITL {#step-2-build-betaflight-sitl}

```bash
cd /path/to/betaflight

# Clean any previous build
make clean

# Build the SITL target (with flight planning enabled)
make TARGET=SITL EXTRA_FLAGS="-DENABLE_FLIGHT_PLANNING=1"
```

Итоговый исполняемый файл будет находиться в `obj/main/betaflight_SITL.elf`.

### Проверка сборки {#verify-the-build}

```bash
./obj/main/betaflight_SITL.elf &
# Should print:
#   [SITL] The SITL will output to IP 127.0.0.1:9002 (Gazebo) and 127.0.0.1:9001 (RealFlightBridge)
kill %1
```

## Шаг 3: Мир Gazebo и модель квадрокоптера {#step-3-gazebo-world-and-quadcopter-model}

Gazebo Harmonic использует новую команду `gz sim` (а не классическую `gazebo`) и файлы миров в формате SDF. Репозиторий [aeroloop_gazebo](https://github.com/betaflight/aeroloop_gazebo) (клонированный на шаге 1) содержит готовые модели и миры.

### Доступные модели {#available-models}

Каталог `models/` включает несколько конфигураций квадрокоптера:

- **betaloop_iris_with_standoffs** — квадрокоптер Iris (основная тестовая модель)
- **betaloop_iris_with_standoffs_demo** — демонстрационный вариант с подвесом
- **quadcopter_model** — универсальный квадрокоптер
- Модели компонентов: моторы (`motor_emax_rs2306`), камера (`camera_runcam_micro_swift`), батарея (`battery_tattu_1300`), подвес (`betaloop_gimbal_2d`)

### Доступные миры {#available-worlds}

Каталог `worlds/` включает несколько файлов миров SDF для Gazebo Harmonic:

- `betaloop_iris_betaflight_demo_harmonic.sdf` — основной демонстрационный мир для Betaflight SITL
- `test_harmonic.sdf` — базовый тестовый мир
- `test_betaflight.sdf` — тестовый мир для Betaflight
- `quadcopter_test_harmonic.sdf` — мир для тестирования квадрокоптера

### Сборка плагина-моста Betaflight {#build-the-betaflight-bridge-plugin}

Плагин-мост обеспечивает обмен данными по UDP между Gazebo и Betaflight SITL. Соберите его с помощью предоставленного скрипта:

```bash
cd ~/aeroloop_gazebo
./build_plugin.sh
```

Он запускает CMake и компилирует `libBetaflightPlugin.so` в каталог `plugins/build/`. Плагин:

1. Читает команды моторов от Betaflight через UDP-порт 9002
2. Прикладывает силы моторов к модели квадрокоптера в Gazebo, используя управление скоростью на основе PID
3. Читает данные датчиков (IMU, GPS, барометр) из симуляции Gazebo
4. Упаковывает и отправляет пакеты FDM в Betaflight через UDP-порт 9003

**Замечания по настройке физики** (в файлах SDF мира):

- `max_step_size` не должен превышать `0.0025` (2,5 мс) для стабильности
- `real_time_update_rate` со значением `400` требует достаточно быстрого CPU
- Снизьте до `100`, если ваша машина не успевает за реальным временем
- Отношение `real_time_update_rate × max_step_size` определяет коэффициент скорости симуляции

## Шаг 4: Установка Betaloop Launcher {#step-4-install-the-betaloop-launcher}

Проект [Betaloop](https://github.com/betaflight/betaloop) предоставляет лаунчер, который организует всё окружение симуляции — запускает Gazebo, Betaflight SITL и необязательные компоненты (виртуальную радиоаппаратуру, видеоприёмник) одной командой.

```bash
git clone -b gz https://github.com/betaflight/betaloop.git ~/betaloop
```

### Настройка Betaloop {#configure-betaloop}

Создайте файл `config.txt` в каталоге `betaloop`:

```ini
[Betaloop]
AeroloopGazeboHome=~/aeroloop_gazebo
World=betaloop_iris_betaflight_demo_harmonic.sdf
BetaflightElf=/path/to/betaflight/obj/main/betaflight_SITL.elf
```

Либо передайте пути аргументами командной строки (см. шаг 6).

## Шаг 5: Настройка Betaflight для автопилота {#step-5-configure-betaflight-for-autopilot}

### Подключение к SITL {#connect-to-the-sitl}

Betaflight 2025.12+ использует websockets для подключения конфигуратора. Настройте прокси:

```bash
# Install websockify
pip3 install websockify

# Run the proxy (UART1 is at TCP port 5761)
websockify 127.0.0.1:6761 127.0.0.1:5761 &
```

Откройте [Betaflight App](https://app.betaflight.com), включите режим ручного подключения и подключитесь к `ws://127.0.0.1:6761`.

### Основные настройки SITL {#essential-sitl-settings}

В конфигураторе Betaflight:

1. **Вкладка Configuration**:

   - Протокол ESC/моторов: `PWM`
   - Отключите «Motor PWM speed separated from PID speed»
   - Задайте как можно более высокую частоту PID-цикла

2. **Вкладка Modes**:
   - Назначьте режим `AUTOPILOT` на канал AUX (например, AUX1 > 1700)
   - Назначьте `ARM` на канал AUX

### Настройка автопилота через CLI {#autopilot-configuration-via-cli}

Подключитесь к CLI (через конфигуратор или TCP) и задайте параметры автопилота:

```
# Position control gains
set ap_position_p = 40
set ap_position_i = 10
set ap_position_d = 30
set ap_position_a = 20
set ap_position_cutoff = 5

# Altitude control
set ap_altitude_p = 50
set ap_altitude_i = 30
set ap_altitude_d = 20
set ap_altitude_f = 10
set ap_hover_throttle = 1500

# Waypoint navigation
set ap_waypoint_arrival_radius = 500
set ap_waypoint_hold_radius = 200
set ap_max_angle = 25

# L1 guidance (smooth path following)
set ap_l1_enable = ON
set ap_l1_period = 20
set ap_l1_min_lookahead = 1000
set ap_l1_max_lookahead = 10000

# Landing
set ap_landing_descent_rate = 50
set ap_landing_detection_time = 10
set ap_landing_velocity_threshold = 50

# Yaw mode (velocity = nose follows direction of travel)
set ap_yaw_mode = VELOCITY
set ap_max_yaw_rate = 90

# Safety: Geofence
set ap_max_distance_from_home = 500
set ap_geofence_action = LAND

# Save
save
```

## Шаг 6: Запуск симуляции {#step-6-run-the-simulation}

### Вариант A: использовать Betaloop Launcher (рекомендуется) {#option-a-use-the-betaloop-launcher-recommended}

Лаунчер betaloop запускает Gazebo и Betaflight SITL вместе:

```bash
cd ~/betaloop
python3 start.py --gazebo-assets ~/aeroloop_gazebo \
                  --elf /path/to/betaflight/obj/main/betaflight_SITL.elf \
                  --gazebo
```

Используйте флаг `--gazebo`, чтобы запустить с графическим интерфейсом Gazebo. Без него симуляция работает без интерфейса (полезно для режима FPV с видеоприёмником). Используйте `-l`, чтобы интерактивно выбрать один из доступных файлов миров.

Если вы настроили `config.txt` (см. шаг 4), просто выполните:

```bash
python3 start.py --gazebo
```

### Вариант B: запуск компонентов вручную {#option-b-start-components-manually}

#### Терминал 1: запуск Betaflight SITL {#terminal-1-start-betaflight-sitl}

```bash
cd /path/to/betaflight
./obj/main/betaflight_SITL.elf
```

Вы должны увидеть:

```
[SITL] The SITL will output to IP 127.0.0.1:9002 (Gazebo) and 127.0.0.1:9001 (RealFlightBridge)
[SITL] init PwmOut UDP link to gazebo 127.0.0.1:9002...0
[SITL] init PwmOut UDP link to RF9 127.0.0.1:9001...0
[SITL] start UDP server @9003...0
[SITL] start UDP server @9004...0
```

#### Терминал 2: запуск Gazebo {#terminal-2-start-gazebo}

С помощью скрипта запуска aeroloop_gazebo:

```bash
cd ~/aeroloop_gazebo
./start_gazebo.sh betaloop_iris_betaflight_demo_harmonic.sdf
```

Либо вручную задайте переменные среды и запустите:

```bash
export SDF_PATH=~/aeroloop_gazebo/models:${SDF_PATH}
export GZ_SIM_RESOURCE_PATH=~/aeroloop_gazebo/worlds:${GZ_SIM_RESOURCE_PATH}
export GZ_SIM_SYSTEM_PLUGIN_PATH=~/aeroloop_gazebo/plugins/build:${GZ_SIM_SYSTEM_PLUGIN_PATH}

gz sim -r ~/aeroloop_gazebo/worlds/betaloop_iris_betaflight_demo_harmonic.sdf
```

#### Терминал 3: запуск прокси Websockify (для конфигуратора) {#terminal-3-start-the-websockify-proxy-for-configurator}

```bash
websockify 127.0.0.1:6761 127.0.0.1:5761
```

### Терминал 4: отправка входных данных RC (необязательно, для проверки ручного управления) {#terminal-4-send-rc-input-optional-for-manual-override-testing}

Вы можете передавать команды RC через UDP-порт 9004 или использовать приложение-контроллер MSP. Формат пакета RC:

```c
typedef struct {
    double timestamp;       // seconds
    uint16_t channels[16];  // RC values (typically 1000-2000)
} rc_packet;
```

Минимальный скрипт Python для армирования и включения режима автопилота:

```python
#!/usr/bin/env python3
"""Send RC commands to Betaflight SITL via UDP port 9004."""

import socket
import struct
import time

SITL_RC_PORT = 9004
sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)

def send_rc(channels):
    timestamp = time.time()
    # Pack: double timestamp + 16 x uint16_t channels
    data = struct.pack('<d', timestamp)
    for ch in channels:
        data += struct.pack('<H', ch)
    sock.sendto(data, ('127.0.0.1', SITL_RC_PORT))

# Channel mapping (adjust to match your mode assignments):
#   CH1=Roll, CH2=Pitch, CH3=Throttle, CH4=Yaw, CH5=ARM, CH6=AUTOPILOT
MID = 1500
channels = [MID] * 16

# Arm the craft (CH5 high)
channels[4] = 2000   # ARM
channels[2] = 1100   # Throttle low for arming

print("Arming...")
for _ in range(100):
    send_rc(channels)
    time.sleep(0.02)

# Raise throttle to hover
channels[2] = 1500
print("Hovering...")
for _ in range(200):
    send_rc(channels)
    time.sleep(0.02)

# Enable autopilot mode (CH6 high)
channels[5] = 2000
print("Autopilot engaged!")
while True:
    send_rc(channels)
    time.sleep(0.02)
```

## Шаг 7: Загрузка плана полёта и тестирование {#step-7-upload-a-flight-plan-and-test}

Планы полёта хранятся как путевые точки в конфигурации Betaflight. Загружайте их через CLI.

### Загрузка через CLI {#upload-via-cli}

Команда `waypoint` управляет планом полёта. Синтаксис:

```
waypoint insert <idx> <lat> <lon> <alt> <spd> <type> <dur> <pat>
waypoint update <idx> <lat> <lon> <alt> <spd> <type> <dur> <pat>
waypoint remove <idx>
waypoint list
waypoint status
waypoint clear
```

Где:

- `idx` — индекс путевой точки (от 0)
- `lat` / `lon` — десятичные градусы (например, `40.4640000`, `-79.5175000`)
- `alt` — высота в сантиметрах над домашней точкой
- `spd` — скорость в см/с (0 = по умолчанию)
- `type` — `FLYOVER`, `FLYBY`, `HOLD` или `LAND`
- `dur` — длительность в децисекундах (0 = бесконечно)
- `pat` — шаблон удержания: `ORBIT` или `FIGURE8`

Пример: квадратный маршрут вокруг 40.4635° с. ш., 79.5182° з. д. на высоте 50 м:

```
# Clear any existing waypoints
waypoint clear

# WP0: Fly to north-east corner (FLYOVER)
waypoint insert 0 40.4640000 -79.5175000 5000 0 FLYOVER 0 ORBIT

# WP1: Fly to south-east corner (FLYBY - smooth turn)
waypoint insert 1 40.4630000 -79.5175000 5000 0 FLYBY 0 ORBIT

# WP2: Hold at south-west corner with orbit pattern for 30 seconds
waypoint insert 2 40.4630000 -79.5190000 5000 0 HOLD 300 ORBIT

# WP3: Return and land at start position
waypoint insert 3 40.4640000 -79.5190000 5000 0 LAND 0 ORBIT

# Verify the flight plan
waypoint list

save
```

### Система координат путевых точек {#waypoint-coordinate-system}

| Поле        | Формат CLI                     | Внутреннее хранение | Пример                     |
| ----------- | ------------------------------ | ------------------- | -------------------------- |
| `latitude`  | десятичные градусы             | градусы × 10^7      | `40.4635100` → 404635100   |
| `longitude` | десятичные градусы             | градусы × 10^7      | `-79.5181700` → -795181700 |
| `altitude`  | сантиметры над домашней точкой | int32 cm            | `5000` = 50 m              |
| `speed`     | cm/s                           | uint16 cm/s         | `500` = 5 m/s              |
| `duration`  | децисекунды (0,1 с)            | uint16 децисекунды  | `300` = 30 seconds         |

### Типы путевых точек {#waypoint-types}

| Тип       | Поведение                                                         |
| --------- | ----------------------------------------------------------------- |
| `FLYOVER` | Пересекает перпендикулярную плоскость через путевую точку (точно) |
| `FLYBY`   | Начинает поворот с вычисленным радиусом (плавно)                  |
| `HOLD`    | Удерживает позицию; необязательный шаблон орбиты или восьмёрки    |
| `LAND`    | Снижается с заданной скоростью с обнаружением касания             |

### Шаблоны удержания {#hold-patterns}

| Шаблон    | Поведение                                   |
| --------- | ------------------------------------------- |
| `ORBIT`   | Круг вокруг путевой точки заданного радиуса |
| `FIGURE8` | Шаблон восьмёрки с центром в путевой точке  |

## Сценарии тестирования {#testing-scenarios}

### Сценарий 1: базовая навигация по путевым точкам {#scenario-1-basic-waypoint-navigation}

**Цель**: проверить, что конечный автомат проходит переходы APPROACHING → ARRIVED → следующая путевая точка.

1. Загрузите миссию из 3 путевых точек FLYOVER
2. Армируйте и включите режим автопилота
3. Наблюдайте переходы состояний в логе blackbox или OSD
4. Убедитесь, что аппарат посещает каждую путевую точку по порядку
5. Подтвердите, что конечное состояние — `WP_STATE_COMPLETE`

**За чем следить**:

- Расстояние до текущей путевой точки уменьшается
- Переходы состояний на правильных расстояниях (радиус прибытия по умолчанию = 5 м)
- Целевые координаты обновляются при переходе к следующим путевым точкам

### Сценарий 2: сравнение FLYBY и FLYOVER {#scenario-2-flyby-vs-flyover-comparison}

**Цель**: проверить плавные повороты для FLYBY и точное следование для FLYOVER.

1. Загрузите миссию-зигзаг с чередующимися путевыми точками FLYBY и FLYOVER
2. Сравните наземные траектории в логе blackbox
3. Путевые точки FLYBY должны показывать плавные кривые
4. Путевые точки FLYOVER должны показывать перелёт и коррекцию

**Формула радиуса поворота** (FLYBY):

```
R = V² / (g × tan(maxAngle))
```

При 5 м/с и maxAngle=25°: R ≈ 5,5 м

### Сценарий 3: удержание с шаблоном орбиты {#scenario-3-hold-with-orbit-pattern}

**Цель**: проверить, что аппарат входит в шаблон орбиты и удерживает его.

1. Загрузите одну путевую точку HOLD с шаблоном `ORBIT`
2. Задайте радиус орбиты 10 м и скорость поворота 3°/с
3. Наблюдайте переходы состояний: APPROACHING → ARRIVED → HOLDING → ORBITING
4. Убедитесь, что аппарат движется по круговой траектории вокруг путевой точки
5. Если задана длительность, убедитесь, что аппарат переходит дальше по истечении времени

### Сценарий 4: последовательность посадки {#scenario-4-landing-sequence}

**Цель**: проверить автономную посадку с обнаружением касания.

1. Загрузите одну путевую точку LAND в текущей позиции
2. Наблюдайте снижение с заданной скоростью (по умолчанию 50 см/с)
3. Следите за равномерным уменьшением высоты
4. Убедитесь, что обнаружение касания срабатывает, когда:
   - Высота ниже посадочной
   - Путевая скорость &lt; порога скорости (50 см/с)
   - Газ ниже порога относительно висения
5. Подтвердите, что аппарат снимается с армирования после времени обнаружения (по умолчанию 1 с)

### Сценарий 5: нарушение геозоны {#scenario-5-geofence-violation}

**Цель**: проверить соблюдение геозоны во время миссии.

1. Задайте `ap_max_distance_from_home = 100` (ограничение 100 м)
2. Загрузите путевую точку на расстоянии 150 м от домашней точки
3. Убедитесь, что миссия **отклоняется** при запуске (`WP_STATE_IDLE`)
4. Загрузите корректную миссию, затем вручную переместите аппарат дальше 100 м
5. Убедитесь, что в зависимости от `ap_geofence_action` срабатывает аварийная посадка или RTH

### Сценарий 6: аварийная посадка (потеря RX) {#scenario-6-emergency-landing-rx-loss}

**Цель**: проверить поведение при потере сигнала RC.

1. Задайте `ap_rx_loss_policy = LAND`
2. Начните миссию с несколькими путевыми точками
3. Прекратите отправку пакетов RC (завершите скрипт отправки RC)
4. Убедитесь, что аппарат переходит в аварийную посадку в текущей позиции
5. Подтвердите `WP_STATE_LANDING` с путевой точкой LAND по текущим координатам GPS

### Сценарий 7: следование по пути с наведением L1 {#scenario-7-l1-guidance-path-following}

**Цель**: проверить плавное следование по пути между путевыми точками.

1. Включите наведение L1 (`ap_l1_enable = ON`)
2. Загрузите длинную миссию по прямой (2 путевые точки на расстоянии 200 м)
3. Создайте боковой ветер в Gazebo (плагин ветра)
4. Наблюдайте коррекцию ошибки бокового отклонения
5. Убедитесь, что аппарат следует по линии между путевыми точками, а не просто направляется к каждой из них

### Сценарий 8: возврат домой {#scenario-8-return-to-home}

**Цель**: проверить, что функция RTH создаёт корректные путевые точки.

1. Улетит�� в точку вдали от дома
2. Запустите RTH (командой MSP или через геозону)
3. Убедитесь, что созданы 2 путевые точки: FLYOVER у дома + LAND у дома
4. Наблюдайте, как аппарат летит домой и садится

## Устранение неполадок {#troubleshooting}

### SITL не получает данные FDM {#sitl-not-receiving-fdm-data}

- Проверьте, что Gazebo отправляет UDP-пакеты на `127.0.0.1:9003`
- Убедитесь, что плагин-мост загружен: `gz sim --list-plugins`
- Проверьте правила брандмауэра, блокирующие UDP: `sudo ufw status`
- Отслеживайте трафик: `sudo tcpdump -i lo udp port 9003`

### Симуляция работает слишком медленно {#simulation-runs-too-slowly}

- Уменьшите `real_time_update_rate` в файле мира (попробуйте 100)
- Упростите мир (удалите сложные визуальные сетки)
- Проверьте загрузку CPU — SITL и Gazebo интенсивно используют CPU
- Убедитесь, что `max_step_size` ≤ 0.0025

### GPS не получает фикс в SITL {#gps-not-acquiring-fix-in-sitl}

- Мост Gazebo должен отправлять корректные данные позиции в пакете FDM
- Формат позиции — [долгота, широта, высота] в градусах/метрах
- Betaflight нужно не менее нескольких секунд корректных данных GPS, прежде чем сообщить о фиксе
- Проверьте, что виртуальный GPS включён: `USE_VIRTUAL_GPS` (по умолчанию включён для SITL)

### Режим автопилота не включается {#autopilot-mode-wont-activate}

- Убедитесь, что GPS имеет фикс (stateFlags содержит `GPS_FIX`)
- Убедитесь, что аппарат армирован
- Убедитесь, что режим AUTOPILOT назначен на канал AUX и этот канал активен
- Убедитесь, что путевые точки загружены (проверьте командой `waypoint list`)

### Путевые точки отклонены (состояние остаётся IDLE) {#waypoints-rejected-state-stays-idle}

- Проверьте геозону: если `ap_max_distance_from_home > 0`, все путевые точки должны быть в пределах диапазона
- Проверьте, что число путевых точек не превышает MAX_WAYPOINTS (30)
- Убедитесь, что при вызове `waypointReset()` есть фикс GPS

### Не удаётся подключиться через Websockify {#websockify-connection-fails}

- Убедитесь, что SITL запущен (TCP-порт 5761 должен прослушиваться)
- Проверьте, что websockify запущен: `netstat -tlnp | grep 6761`
- Сначала попробуйте подключиться напрямую по TCP: `nc 127.0.0.1 5761`

## Справочник {#reference}

### Конечный автомат путевых точек {#waypoint-state-machine}

```
                    waypointReset()
                         │
                         ▼
    ┌──────────────► APPROACHING ◄──────────────────┐
    │                    │                           │
    │            arrival condition met               │
    │                    │                           │
    │                    ▼                           │
    │               ARRIVED                          │
    │              /    |     \                       │
    │             /     |      \                      │
    │            ▼      ▼       ▼                     │
    │        HOLDING  advance  LANDING                │
    │        /    \     to       │                    │
    │       ▼      ▼   next     ▼                    │
    │   ORBITING  FIGURE8  ─────┘              COMPLETE
    │       │        │                           ▲
    │       └────────┤  (duration expires)       │
    │                └──────────► advance ────────┘
    │                             to next
    │  (duration expires)            │
    └────────────────────────────────┘

    GPS loss at any point → IDLE
    Geofence violation → Emergency Land / RTH
```

### Репозитории {#repositories}

| Репозиторий                                                                 | Ветка    | Назначение                                   |
| --------------------------------------------------------------------------- | -------- | -------------------------------------------- |
| [betaflight/betaflight](https://github.com/betaflight/betaflight)           | `master` | Прошивка полётного контроллера (таргет SITL) |
| [betaflight/aeroloop_gazebo](https://github.com/betaflight/aeroloop_gazebo) | `gz`     | Модели, миры и плагин-мост Gazebo Harmonic   |
| [betaflight/betaloop](https://github.com/betaflight/betaloop)               | `gz`     | Лаунчер / оркестратор симуляции              |
