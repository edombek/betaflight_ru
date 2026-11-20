# Справочник по протоколу MSP для разработчиков {#msp-protocol-reference-for-developers}

На этой странице перечислены все команды MSP (MultiWii Serial Protocol), определённые в master-ветке прошивки Betaflight, в виде быстрого справочника для участников разработки прошивки и конфигуратора.

**Обозначения направлений:**

- `from FC` — FC отправляет это сообщение в ответ на запрос (исходящее от полётного контроллера)
- `to FC` — конфигуратор/GCS отправляет это сообщение в FC (входящее в полётный контроллер)
- `both` — команда работает в обоих направлениях
- `system` — внутреннее кадрирование или зарезервированный код
- `unknown` — направление не указано в исходном коде; выведено из соглашения об именовании для MSP v2

**Версии протокола:**

- Коды MSP v1 — десятичные (0–255); определены в `msp_protocol.h`
- Коды MSP v2 — шестнадцатеричные (`0x1000`+); определены в `msp_protocol_v2_common.h` и `msp_protocol_v2_betaflight.h`
- Кадрирование MSP v2 обозначается `MSP_V2_FRAME` (255) в потоке v1

:::info
Эта страница генерируется из исходного кода прошивки скриптом `scripts/extract-pg-msp.js`. Чтобы перегенерировать её после обновления прошивки:

```bash
node scripts/extract-pg-msp.js --firmware-path <path-to-betaflight-repo>
```

Сводная таблица ниже перечисляет все коды MSP. Раздел **Параметры команд** далее содержит сведения о полях полезной нагрузки для каждой команды (смещения в байтах, типы C, значения min/max), извлечённые из реализаций обработчиков в `msp.c`.
:::

## Все команды MSP {#all-msp-commands}

<!-- MSP_TABLE_START -->

_Сгенерировано из коммита прошивки: `897cf61e7bdf4278d03ced50b8cc8075d79c400a`_

| Команда                          | ID сообщения | Направление | Поля | Примечания                                                                                                                 |
| -------------------------------- | ------------ | ----------- | ---- | -------------------------------------------------------------------------------------------------------------------------- |
| MSP_PROTOCOL_VERSION             | 0            | система     | —    |                                                                                                                            |
| MSP_API_VERSION                  | 1            | от FC       | 3    | Получить версию API                                                                                                        |
| MSP_FC_VARIANT                   | 2            | от FC       | 1    | Получить вариант полётного контроллера                                                                                     |
| MSP_FC_VERSION                   | 3            | от FC       | 4    | Получить версию полётного контроллера                                                                                      |
| MSP_BOARD_INFO                   | 4            | от FC       | 14   | Получить информацию о плате                                                                                                |
| MSP_BUILD_INFO                   | 5            | от FC       | 3    | Получить информацию о сборке                                                                                               |
| MSP_NAME                         | 10           | от FC       | 1    | Возвращает заданное пользователем имя платы - betaflight                                                                   |
| MSP_SET_NAME                     | 11           | к FC        | —    | Задаёт имя платы - betaflight                                                                                              |
| MSP_BATTERY_CONFIG               | 32           | от FC       | 9    | Получить конфигурацию батареи                                                                                              |
| MSP_SET_BATTERY_CONFIG           | 33           | к FC        | 9    | Задать конфигурацию батареи                                                                                                |
| MSP_MODE_RANGES                  | 34           | от FC       | 4    | Возвращает все диапазоны режимов                                                                                           |
| MSP_SET_MODE_RANGE               | 35           | к FC        | 7    | Задаёт один диапазон режима                                                                                                |
| MSP_FEATURE_CONFIG               | 36           | от FC       | 1    | Получить конфигурацию функций                                                                                              |
| MSP_SET_FEATURE_CONFIG           | 37           | к FC        | 1    | Задать конфигурацию функций                                                                                                |
| MSP_BOARD_ALIGNMENT_CONFIG       | 38           | от FC       | 3    | Получить конфигурацию выравнивания платы                                                                                   |
| MSP_SET_BOARD_ALIGNMENT_CONFIG   | 39           | к FC        | 3    | Задать конфигурацию выравнивания платы                                                                                     |
| MSP_CURRENT_METER_CONFIG         | 40           | от FC       | 11   | Получить конфигурацию измерителя тока                                                                                      |
| MSP_SET_CURRENT_METER_CONFIG     | 41           | к FC        | 7    | Задать конфигурацию измерителя тока                                                                                        |
| MSP_MIXER_CONFIG                 | 42           | от FC       | 2    | Получить конфигурацию микшера                                                                                              |
| MSP_SET_MIXER_CONFIG             | 43           | к FC        | 2    | Задать конфигурацию микшера                                                                                                |
| MSP_RX_CONFIG                    | 44           | от FC       | 25   | Получить конфигурацию RX                                                                                                   |
| MSP_SET_RX_CONFIG                | 45           | к FC        | 24   | Задать конфигурацию RX                                                                                                     |
| MSP_LED_COLORS                   | 46           | от FC       | 3    | Получить цвета светодиодов                                                                                                 |
| MSP_SET_LED_COLORS               | 47           | к FC        | 3    | Задать цвета светодиодов                                                                                                   |
| MSP_LED_STRIP_CONFIG             | 48           | от FC       | 3    | Получить конфигурацию светодиодной ленты                                                                                   |
| MSP_SET_LED_STRIP_CONFIG         | 49           | к FC        | 3    | Задать конфигурацию светодиодной ленты                                                                                     |
| MSP_RSSI_CONFIG                  | 50           | от FC       | 1    | Получить конфигурацию RSSI                                                                                                 |
| MSP_SET_RSSI_CONFIG              | 51           | к FC        | 1    | Задать конфигурацию RSSI                                                                                                   |
| MSP_ADJUSTMENT_RANGES            | 52           | от FC       | 8    | Получить диапазоны регулировок                                                                                             |
| MSP_SET_ADJUSTMENT_RANGE         | 53           | к FC        | 9    | Задать диапазон регулировки                                                                                                |
| MSP_CF_SERIAL_CONFIG             | 54           | от FC       | 2    | Получить последовательную конфигурацию Cleanflight                                                                         |
| MSP_VOLTAGE_METER_CONFIG         | 56           | от FC       | 7    | Получить конфигурацию измерителя напряжения                                                                                |
| MSP_SET_VOLTAGE_METER_CONFIG     | 57           | к FC        | 7    | Задать конфигурацию измерителя напряжения                                                                                  |
| MSP_SONAR_ALTITUDE               | 58           | от FC       | 1    | Получить высоту по сонару [см]                                                                                             |
| MSP_PID_CONTROLLER               | 59           | от FC       | 1    | Получить PID-контроллер                                                                                                    |
| MSP_SET_PID_CONTROLLER           | 60           | к FC        | —    | Задать PID-контроллер                                                                                                      |
| MSP_ARMING_CONFIG                | 61           | от FC       | 4    | Получить конфигурацию армирования                                                                                          |
| MSP_SET_ARMING_CONFIG            | 62           | к FC        | 4    | Задать конфигурацию армирования                                                                                            |
| MSP_RX_MAP                       | 64           | от FC       | 1    | Получить карту RX (также возвращает общее число каналов)                                                                   |
| MSP_SET_RX_MAP                   | 65           | к FC        | 1    | Задать карту RX; число каналов берётся из MSP_RX_MAP                                                                       |
| MSP_REBOOT                       | 68           | к FC        | 3    | Настройки перезагрузки                                                                                                     |
| MSP_DATAFLASH_SUMMARY            | 70           | от FC       | —    | Получить описание чипа dataflash                                                                                           |
| MSP_DATAFLASH_READ               | 71           | от FC       | —    | Получить содержимое чипа dataflash                                                                                         |
| MSP_DATAFLASH_ERASE              | 72           | к FC        | —    | Стереть чип dataflash                                                                                                      |
| MSP_FAILSAFE_CONFIG              | 75           | от FC       | 6    | Получить настройки failsafe                                                                                                |
| MSP_SET_FAILSAFE_CONFIG          | 76           | к FC        | 6    | Задать настройки failsafe                                                                                                  |
| MSP_RXFAIL_CONFIG                | 77           | от FC       | 2    | Получить настройки failsafe RX                                                                                             |
| MSP_SET_RXFAIL_CONFIG            | 78           | к FC        | 3    | Задать настройки failsafe RX                                                                                               |
| MSP_SDCARD_SUMMARY               | 79           | от FC       | —    | Получить состояние SD-карты                                                                                                |
| MSP_BLACKBOX_CONFIG              | 80           | от FC       | 7    | Получить настройки blackbox                                                                                                |
| MSP_SET_BLACKBOX_CONFIG          | 81           | к FC        | 6    | Задать настройки blackbox                                                                                                  |
| MSP_TRANSPONDER_CONFIG           | 82           | от FC       | 5    | Получить настройки транспондера                                                                                            |
| MSP_SET_TRANSPONDER_CONFIG       | 83           | к FC        | 2    | Задать настройки транспондера                                                                                              |
| MSP_OSD_CONFIG                   | 84           | от FC       | 23   | Получить настройки OSD                                                                                                     |
| MSP_SET_OSD_CONFIG               | 85           | к FC        | 19   | Задать настройки OSD                                                                                                       |
| MSP_OSD_CHAR_READ                | 86           | от FC       | —    | Получить символы OSD                                                                                                       |
| MSP_OSD_CHAR_WRITE               | 87           | к FC        | 5    | Задать символы OSD                                                                                                         |
| MSP_VTX_CONFIG                   | 88           | от FC       | 13   | Получить настройки VTX                                                                                                     |
| MSP_SET_VTX_CONFIG               | 89           | к FC        | 12   | Задать настройки VTX                                                                                                       |
| MSP_ADVANCED_CONFIG              | 90           | от FC       | 16   | Получить расширенную конфигурацию                                                                                          |
| MSP_SET_ADVANCED_CONFIG          | 91           | к FC        | 15   | Задать расширенную конфигурацию                                                                                            |
| MSP_FILTER_CONFIG                | 92           | от FC       | 34   | Получить конфигурацию фильтров                                                                                             |
| MSP_SET_FILTER_CONFIG            | 93           | к FC        | 34   | Задать конфигурацию фильтров                                                                                               |
| MSP_PID_ADVANCED                 | 94           | от FC       | 49   | Получить расширенные настройки PID                                                                                         |
| MSP_SET_PID_ADVANCED             | 95           | к FC        | 49   | Задать расширенные настройки PID                                                                                           |
| MSP_SENSOR_CONFIG                | 96           | от FC       | 6    | Получить конфигурацию датчиков                                                                                             |
| MSP_SET_SENSOR_CONFIG            | 97           | к FC        | 6    | Задать конфигурацию датчиков                                                                                               |
| MSP_CAMERA_CONTROL               | 98           | оба         | 1    | Управление камерой                                                                                                         |
| MSP_SET_ARMING_DISABLED          | 99           | к FC        | 2    | Включение/отключение армирования                                                                                           |
| MSP_STATUS                       | 101          | от FC       | 18   | Время цикла, errors_count, наличие датчика, активация режима и номер текущей настройки                                     |
| MSP_RAW_IMU                      | 102          | от FC       | 3    | 9 степеней свободы                                                                                                         |
| MSP_SERVO                        | 103          | от FC       | 1    | Сервоприводы                                                                                                               |
| MSP_MOTOR                        | 104          | от FC       | 1    | Моторы                                                                                                                     |
| MSP_RC                           | 105          | от FC       | 1    | Каналы RC и другое                                                                                                         |
| MSP_RAW_GPS                      | 106          | от FC       | 11   | Фикс, число спутников, широта, долгота, высота, скорость, путевой угол                                                     |
| MSP_COMP_GPS                     | 107          | от FC       | 3    | Расстояние до дома, направление на дом                                                                                     |
| MSP_ATTITUDE                     | 108          | от FC       | 3    | 2 угла, 1 курс                                                                                                             |
| MSP_ALTITUDE                     | 109          | от FC       | 2    | Высота, вариометр                                                                                                          |
| MSP_ANALOG                       | 110          | от FC       | 5    | Vbat, powermetersum, rssi, если доступно на RX                                                                             |
| MSP_RC_TUNING                    | 111          | от FC       | 18   | Параметры: RC rate, rc expo, rollpitch rate, yaw rate, dyn throttle PID                                                    |
| MSP_PID                          | 112          | от FC       | 3    | Коэффициенты P I D (сейчас используются 9)                                                                                 |
| MSP_BOXNAMES                     | 116          | от FC       | —    | Имена переключателей AUX                                                                                                   |
| MSP_PIDNAMES                     | 117          | от FC       | 1    | Имена PID                                                                                                                  |
| MSP_WP                           | 118          | от FC       | —    | Получить путевую точку; WP# находится в полезной нагрузке, возвращает (WP#, lat, lon, alt, flags) WP#0-home, WP#16-poshold |
| MSP_BOXIDS                       | 119          | от FC       | —    | Получить постоянные ID, связанные с BOX                                                                                    |
| MSP_SERVO_CONFIGURATIONS         | 120          | от FC       | 6    | Все конфигурации сервоприводов                                                                                             |
| MSP_NAV_STATUS                   | 121          | от FC       | —    | Возвращает состояние навигации                                                                                             |
| MSP_NAV_CONFIG                   | 122          | от FC       | —    | Возвращает параметры навигации                                                                                             |
| MSP_MOTOR_3D_CONFIG              | 124          | от FC       | 3    | Настройки, необходимые для реверсивных ESC                                                                                 |
| MSP_RC_DEADBAND                  | 125          | от FC       | 4    | Мёртвые зоны для рыскания, высоты, тангажа и крена                                                                         |
| MSP_SENSOR_ALIGNMENT             | 126          | от FC       | 8    | Ориентация acc, gyro, mag                                                                                                  |
| MSP_LED_STRIP_MODECOLOR          | 127          | от FC       | 9    | Получить настройки mode_color светодиодной ленты                                                                           |
| MSP_VOLTAGE_METERS               | 128          | от FC       | 2    | Напряжение (на метр)                                                                                                       |
| MSP_CURRENT_METERS               | 129          | от FC       | 3    | Ток (на метр)                                                                                                              |
| MSP_BATTERY_STATE                | 130          | от FC       | 7    | Подключено/отключено, напряжение, потреблённый ток                                                                         |
| MSP_MOTOR_CONFIG                 | 131          | от FC       | 8    | Конфигурация моторов (min/max газа и т. д.)                                                                                |
| MSP_GPS_CONFIG                   | 132          | от FC       | 6    | Конфигурация GPS                                                                                                           |
| MSP_COMPASS_CONFIG               | 133          | от FC       | 1    | Конфигурация компаса                                                                                                       |
| MSP_ESC_SENSOR_DATA              | 134          | от FC       | 6    | Дополнительные данные ESC от 32-битных ESC (температура, RPM)                                                              |
| MSP_GPS_RESCUE                   | 135          | от FC       | 15   | Угол GPS Rescue, returnAltitude, descentDistance, groundSpeed, sanityChecks и minSats                                      |
| MSP_GPS_RESCUE_PIDS              | 136          | от FC       | 7    | throttleP GPS Rescue и PIDS скорости + P рыскания                                                                          |
| MSP_VTXTABLE_BAND                | 137          | от FC       | 7    | Данные диапазона/канала таблицы VTX                                                                                        |
| MSP_VTXTABLE_POWERLEVEL          | 138          | от FC       | 4    | Данные powerLevel таблицы VTX                                                                                              |
| MSP_MOTOR_TELEMETRY              | 139          | от FC       | 7    | Телеметрия по каждому мотору (RPM, статистика пакетов, температура ESC и т. д.)                                            |
| MSP_SIMPLIFIED_TUNING            | 140          | от FC       | —    | Получить значения упрощённой настройки и состояние включения                                                               |
| MSP_SET_SIMPLIFIED_TUNING        | 141          | к FC        | —    | Задать позиции упрощённой настройки и применить вычисленную настройку                                                      |
| MSP_CALCULATE_SIMPLIFIED_PID     | 142          | от FC       | —    | Вычислить значения PID по ползункам без сохранения                                                                         |
| MSP_CALCULATE_SIMPLIFIED_GYRO    | 143          | от FC       | —    | Вычислить значения фильтра гироскопа по ползункам без сохранения                                                           |
| MSP_CALCULATE_SIMPLIFIED_DTERM   | 144          | от FC       | —    | Вычислить значения фильтра D по ползункам без сохранения                                                                   |
| MSP_VALIDATE_SIMPLIFIED_TUNING   | 145          | от FC       | 3    | Возвращает массив true/false, показывающий, какие группы упрощённой настройки соответствуют значениям                      |
| MSP_STATUS_EX                    | 150          | от FC       | —    | Время цикла, errors_count, загрузка CPU, наличие датчика и т. д.                                                           |
| MSP_UID                          | 160          | от FC       | 3    | Уникальный ID устройства                                                                                                   |
| MSP_GPSSVINFO                    | 164          | от FC       | 5    | Получить уровень сигнала (только U-Blox)                                                                                   |
| MSP_GPSSTATISTICS                | 166          | от FC       | —    | Получить отладочные данные GPS                                                                                             |
| MSP_ATTITUDE_QUATERNION          | 167          | от FC       | 4    | Компоненты кватерниона ориентации (w, x, y, z)                                                                             |
| MSP_WING                         | 169          | от FC       | 24   | Настройки WING                                                                                                             |
| MSP_PITOT                        | 170          | от FC       | 2    | Данные трубки Пито                                                                                                         |
| MSP_OSD_VIDEO_CONFIG             | 180          | от FC       | —    | Получить настройки видео OSD                                                                                               |
| MSP_SET_OSD_VIDEO_CONFIG         | 181          | к FC        | —    | Задать настройки видео OSD                                                                                                 |
| MSP_DISPLAYPORT                  | 182          | от FC       | —    | Внешний режим displayport OSD                                                                                              |
| MSP_COPY_PROFILE                 | 183          | к FC        | 3    | Копирование настроек между профилями                                                                                       |
| MSP_BEEPER_CONFIG                | 184          | от FC       | 3    | Получить конфигурацию бипера                                                                                               |
| MSP_SET_BEEPER_CONFIG            | 185          | к FC        | 3    | Задать конфигурацию бипера                                                                                                 |
| MSP_SET_TX_INFO                  | 186          | к FC        | 1    | Задать информацию времени выполнения из lua-скриптов TX                                                                    |
| MSP_TX_INFO                      | 187          | от FC       | 2    | Получить информацию времени выполнения для lua-скриптов TX                                                                 |
| MSP_SET_OSD_CANVAS               | 188          | к FC        | 2    | Задать размер холста OSD COLSxROWS                                                                                         |
| MSP_OSD_CANVAS                   | 189          | от FC       | 2    | Получить размер холста OSD COLSxROWS                                                                                       |
| MSP_SET_RAW_RC                   | 200          | к FC        | 1    | 8 каналов RC                                                                                                               |
| MSP_SET_RAW_GPS                  | 201          | к FC        | 6    | Фикс, число спутников, широта, долгота, высота, скорость                                                                   |
| MSP_SET_PID                      | 202          | к FC        | 3    | Коэффициенты P I D (сейчас используются 9)                                                                                 |
| MSP_SET_WING                     | 203          | к FC        | 24   | Задать настройки WING                                                                                                      |
| MSP_SET_RC_TUNING                | 204          | к FC        | 18   | Параметры: RC rate, rc expo, rollpitch rate, yaw rate, dyn throttle PID, yaw expo                                          |
| MSP_ACC_CALIBRATION              | 205          | к FC        | —    | Без параметров — калибровка акселерометра                                                                                  |
| MSP_MAG_CALIBRATION              | 206          | к FC        | —    | Без параметров — калибровка магнитометра                                                                                   |
| MSP_RESET_CONF                   | 208          | к FC        | 1    | Без параметров — сброс настроек                                                                                            |
| MSP_SET_WP                       | 209          | к FC        | —    | Задаёт указанную WP (WP#, lat, lon, alt, flags)                                                                            |
| MSP_SELECT_SETTING               | 210          | к FC        | 1    | Выбор номера настройки (0-2)                                                                                               |
| MSP_SET_HEADING                  | 211          | к FC        | —    | Определить новое направление удержания курса                                                                               |
| MSP_SET_SERVO_CONFIGURATION      | 212          | к FC        | 7    | Настройки сервоприводов                                                                                                    |
| MSP_SET_MOTOR                    | 214          | к FC        | 1    | Функция PropBalance                                                                                                        |
| MSP_SET_NAV_CONFIG               | 215          | к FC        | —    | Задаёт параметры конфигурации навигации                                                                                    |
| MSP_SET_MOTOR_3D_CONFIG          | 217          | к FC        | 3    | Настройки, необходимые для реверсивных ESC                                                                                 |
| MSP_SET_RC_DEADBAND              | 218          | к FC        | 4    | Мёртвые зоны для рыскания, высоты, тангажа и крена                                                                         |
| MSP_SET_RESET_CURR_PID           | 219          | к FC        | —    | Сбросить текущий профиль PID к значениям по умолчанию                                                                      |
| MSP_SET_SENSOR_ALIGNMENT         | 220          | к FC        | 7    | Задать ориентацию acc, gyro, mag                                                                                           |
| MSP_SET_LED_STRIP_MODECOLOR      | 221          | к FC        | 3    | Задать настройки mode_color светодиодной ленты                                                                             |
| MSP_SET_MOTOR_CONFIG             | 222          | к FC        | 6    | Конфигурация моторов (min/max газа и т. д.)                                                                                |
| MSP_SET_GPS_CONFIG               | 223          | к FC        | 6    | Конфигурация GPS                                                                                                           |
| MSP_SET_COMPASS_CONFIG           | 224          | к FC        | 1    | Конфигурация компаса                                                                                                       |
| MSP_SET_GPS_RESCUE               | 225          | к FC        | 15   | Задать параметры GPS Rescue                                                                                                |
| MSP_SET_GPS_RESCUE_PIDS          | 226          | к FC        | 7    | Задать значения PID GPS Rescue                                                                                             |
| MSP_SET_VTXTABLE_BAND            | 227          | к FC        | 7    | Задать данные диапазона/канала vtxTable                                                                                    |
| MSP_SET_VTXTABLE_POWERLEVEL      | 228          | к FC        | 4    | Задать данные powerLevel vtxTable                                                                                          |
| MSP_MULTIPLE_MSP                 | 230          | от FC       | —    | Запросить несколько MSP в одном запросе                                                                                    |
| MSP_MODE_RANGES_EXTRA            | 238          | от FC       | 4    | Дополнительные данные диапазонов режимов                                                                                   |
| MSP_SET_ACC_TRIM                 | 239          | к FC        | 2    | Задать значения триммера угла акселерометра                                                                                |
| MSP_ACC_TRIM                     | 240          | от FC       | 2    | Получить значения триммера угла акселерометра                                                                              |
| MSP_SERVO_MIX_RULES              | 241          | от FC       | 7    | Получить конфигурацию сервомикшера                                                                                         |
| MSP_SET_SERVO_MIX_RULE           | 242          | к FC        | 8    | Задать конфигурацию сервомикшера                                                                                           |
| MSP_SET_PASSTHROUGH              | 245          | к FC        | —    | Задать сквозной доступ к периферии                                                                                         |
| MSP_SET_RTC                      | 246          | к FC        | 2    | Задать часы RTC                                                                                                            |
| MSP_RTC                          | 247          | от FC       | 7    | Получить часы RTC                                                                                                          |
| MSP_SET_BOARD_INFO               | 248          | к FC        | 2    | Задать информацию о плате                                                                                                  |
| MSP_SET_SIGNATURE                | 249          | к FC        | —    | Задать подпись платы и серийный номер                                                                                      |
| MSP_EEPROM_WRITE                 | 250          | к FC        | —    | Записать настройки в EEPROM                                                                                                |
| MSP_RESERVE_1                    | 251          | система     | —    | зарезервировано для системного использования                                                                               |
| MSP_RESERVE_2                    | 252          | система     | —    | зарезервировано для системного использования                                                                               |
| MSP_DEBUGMSG                     | 253          | от FC       | —    | буфер отладочной строки                                                                                                    |
| MSP_DEBUG                        | 254          | от FC       | 1    | debug1, debug2, debug3, debug4                                                                                             |
| MSP_V2_FRAME                     | 255          | система     | —    | Индикатор полезной нагрузки MSPv2                                                                                          |
| MSP2_COMMON_SERIAL_CONFIG        | 0x1009       | от FC       | 3    |                                                                                                                            |
| MSP2_SENSOR_GPS                  | 0x1f03       | к FC        | 23   |                                                                                                                            |
| MSP2_SENSOR_RANGEFINDER_LIDARMT  | 0x1f01       | к FC        | —    |                                                                                                                            |
| MSP2_SENSOR_OPTICALFLOW_MT       | 0x1f02       | к FC        | —    |                                                                                                                            |
| MSP2_BETAFLIGHT_BIND             | 0x3000       | к FC        | —    |                                                                                                                            |
| MSP2_MOTOR_OUTPUT_REORDERING     | 0x3001       | от FC       | 2    |                                                                                                                            |
| MSP2_SET_MOTOR_OUTPUT_REORDERING | 0x3002       | к FC        | 2    |                                                                                                                            |
| MSP2_SEND_DSHOT_COMMAND          | 0x3003       | к FC        | 4    |                                                                                                                            |
| MSP2_GET_VTX_DEVICE_STATUS       | 0x3004       | от FC       | —    |                                                                                                                            |
| MSP2_GET_OSD_WARNINGS            | 0x3005       | от FC       | 2    | возвращает текст активного предупреждающего сообщения OSD                                                                  |
| MSP2_GET_TEXT                    | 0x3006       | от FC       | 2    |                                                                                                                            |
| MSP2_SET_TEXT                    | 0x3007       | к FC        | 2    |                                                                                                                            |
| MSP2_GET_LED_STRIP_CONFIG_VALUES | 0x3008       | от FC       | 3    |                                                                                                                            |
| MSP2_SET_LED_STRIP_CONFIG_VALUES | 0x3009       | к FC        | 3    |                                                                                                                            |
| MSP2_SENSOR_CONFIG_ACTIVE        | 0x300a       | от FC       | 7    |                                                                                                                            |
| MSP2_SENSOR_OPTICALFLOW          | 0x300b       | неизвестно  | —    |                                                                                                                            |
| MSP2_MCU_INFO                    | 0x300c       | от FC       | 2    |                                                                                                                            |
| MSP2_GYRO_SENSOR_ACTIVE          | 0x300d       | от FC       | 2    |                                                                                                                            |
| MSP2_BATTERY_PROFILE             | 0x300e       | от FC       | 8    |                                                                                                                            |
| MSP2_SET_BATTERY_PROFILE         | 0x300f       | к FC        | 8    |                                                                                                                            |
| MSP2_CLI_SETTING                 | 0x3010       | от FC       | —    |                                                                                                                            |
| MSP2_CLI_SETTING_INFO            | 0x3011       | от FC       | 1    |                                                                                                                            |
| MSP2_CLI_COMMAND                 | 0x3012       | от FC       | 7    |                                                                                                                            |

<!-- MSP_TABLE_END -->

## Параметры команд {#command-parameters}

Таблицы полей полезной нагрузки для каждой команды: смещение в байтах, имя поля, тип C, размер и min/max, где известно. Поля извлечены из реализаций обработчиков в `msp.c`; здесь присутствуют только команды с разбираемыми обработчиками.

<!-- MSP_DETAIL_START -->

### MSP_API_VERSION — 1 — от FC {#msp_api_version--1--from-fc}

_Получить версию API_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ---------- |
| 0        | (value) | U8  | 1     |              |     |      |            |
| 1        | (value) | U8  | 1     |              |     |      |            |
| 2        | (value) | U8  | 1     |              |     |      |            |

### MSP_FC_VARIANT — 2 — от FC {#msp_fc_variant--2--from-fc}

_Получить вариант полётного контроллера_

| Смещение | Поле            | Тип   | Байты | По умолчанию | Мин | Макс | Примечания              |
| -------- | --------------- | ----- | ----- | ------------ | --- | ---- | ----------------------- |
| 0        | (variable data) | bytes | ?     |              |     |      | данные переменной длины |

### MSP_FC_VERSION — 3 — от FC {#msp_fc_version--3--from-fc}

_Получить версию полётного контроллера_

| Смещение | Поле     | Тип | Байты | По умолчанию | Мин | Макс | Примечания         |
| -------- | -------- | --- | ----- | ------------ | --- | ---- | ------------------ |
| 0        | (value)  | U8  | 1     |              |     |      | год начиная с 2000 |
| 1        | (value)  | U8  | 1     |              |     |      |                    |
| 2        | (value)  | U8  | 1     |              |     |      |                    |
| 3        | (string) | str | ?     |              |     |      | строковые данные   |

### MSP_BOARD_INFO — 4 — от FC {#msp_board_info--4--from-fc}

_Получить информацию о плате_

| Смещение | Поле               | Тип   | Байты | По умолчанию                     | Мин | Макс | Примечания                                                                                     |
| -------- | ------------------ | ----- | ----- | -------------------------------- | --- | ---- | ---------------------------------------------------------------------------------------------- |
| 0        | (variable data)    | bytes | ?     |                                  |     |      | данные переменной длины                                                                        |
| ?        | (value)            | U16   | 2     |                                  |     |      |                                                                                                |
| ?        | (value)            | U8    | 1     |                                  |     |      | 2 == FC с MAX7456                                                                              |
| ?        | (value)            | U8    | 1     |                                  |     |      |                                                                                                |
| ?        | (string)           | str   | ?     |                                  |     |      | строковые данные                                                                               |
| ?        | (string)           | str   | ?     |                                  |     |      | строковые данные                                                                               |
| ?        | (string)           | str   | ?     |                                  |     |      | строковые данные                                                                               |
| ?        | (variable data)    | bytes | ?     |                                  |     |      | данные переменной длины                                                                        |
| ?        | (value)            | U8    | 1     |                                  |     |      |                                                                                                |
| ?        | configurationState | U8    | 1     | CONFIGURATION_STATE_UNCONFIGURED |     |      |                                                                                                |
| ?        | sampleRateHz       | U16   | 2     |                                  |     |      | информационно, чтобы конфигуратор мог показать правильные частоты gyro/pid в выпадающем списке |
| ?        | (value)            | U32   | 4     |                                  |     |      |                                                                                                |
| ?        | (value)            | U8    | 1     |                                  |     |      |                                                                                                |
| ?        | (value)            | U8    | 1     |                                  |     |      |                                                                                                |

### MSP_BUILD_INFO — 5 — от FC {#msp_build_info--5--from-fc}

_Получить информацию о сборке_

| Смещение | Поле            | Тип   | Байты | По умолчанию | Мин | Макс | Примечания              |
| -------- | --------------- | ----- | ----- | ------------ | --- | ---- | ----------------------- |
| 0        | (variable data) | bytes | ?     |              |     |      | данные переменной длины |
| ?        | (variable data) | bytes | ?     |              |     |      | данные переменной длины |
| ?        | (variable data) | bytes | ?     |              |     |      | данные переменной длины |

### MSP_NAME — 10 — от FC {#msp_name--10--from-fc}

_Возвращает заданное пользователем имя платы - betaflight_

| Смещение | Поле     | Тип | Байты | По умолчанию | Мин | Макс | Примечания       |
| -------- | -------- | --- | ----- | ------------ | --- | ---- | ---------------- |
| 0        | (string) | str | ?     |              |     |      | строковые данные |

### MSP_BATTERY_CONFIG — 32 — от FC {#msp_battery_config--32--from-fc}

_Получить конфигурацию батареи_

| Смещение | Поле                   | Тип | Байты | По умолчанию                 | Мин                        | Макс                       | Примечания                      |
| -------- | ---------------------- | --- | ----- | ---------------------------- | -------------------------- | -------------------------- | ------------------------------- |
| 0        | (value)                | U8  | 1     |                              |                            |                            |                                 |
| 1        | (value)                | U8  | 1     |                              |                            |                            |                                 |
| 2        | (value)                | U8  | 1     |                              |                            |                            |                                 |
| 3        | batteryCapacity        | U16 | 2     |                              | 0                          | 20000                      |                                 |
| 5        | voltageMeterSource     | U8  | 1     | DEFAULT_VOLTAGE_METER_SOURCE |                            |                            | справочник: TABLE_VOLTAGE_METER |
| 6        | currentMeterSource     | U8  | 1     | DEFAULT_CURRENT_METER_SOURCE |                            |                            | справочник: TABLE_CURRENT_METER |
| 7        | vbatmincellvoltage     | U16 | 2     |                              | VBAT_CELL_VOTAGE_RANGE_MIN | VBAT_CELL_VOTAGE_RANGE_MAX |                                 |
| 9        | vbatmaxcellvoltage     | U16 | 2     |                              | VBAT_CELL_VOTAGE_RANGE_MIN | VBAT_CELL_VOTAGE_RANGE_MAX |                                 |
| 11       | vbatwarningcellvoltage | U16 | 2     |                              | VBAT_CELL_VOTAGE_RANGE_MIN | VBAT_CELL_VOTAGE_RANGE_MAX |                                 |

### MSP_SET_BATTERY_CONFIG — 33 — к FC {#msp_set_battery_config--33--to-fc}

_Задать конфигурацию батареи_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                 |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | ------------------------------------------ |
| 0        | (read) | U8  | 1     |              |     |      | vbatlevel_warn1 в GUI MWC2.3               |
| 1        | (read) | U8  | 1     |              |     |      | vbatlevel_warn2 в GUI MWC2.3               |
| 2        | (read) | U8  | 1     |              |     |      | vbatlevel при начале предупреждения бипера |
| 3        | (read) | U16 | 2     |              |     |      |                                            |
| 5        | (read) | U8  | 1     |              |     |      |                                            |
| 6        | (read) | U8  | 1     |              |     |      |                                            |
| 7        | (read) | U16 | 2     |              |     |      |                                            |
| 9        | (read) | U16 | 2     |              |     |      |                                            |
| 11       | (read) | U16 | 2     |              |     |      |                                            |

### MSP_MODE_RANGES — 34 — от FC {#msp_mode_ranges--34--from-fc}

_Возвращает все диапазоны режимов_

| Смещение | Поле            | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                   |
| -------- | --------------- | --- | ----- | ------------ | --- | ---- | ------------------------------------------------------------ |
| 0        | permanentId     | U8  | 1     |              |     |      | повторяется ×20 (MAX_MODE_ACTIVATION_CONDITION_COUNT), шаг 4 |
| 1        | auxChannelIndex | U8  | 1     |              |     |      | повторяется ×20 (MAX_MODE_ACTIVATION_CONDITION_COUNT), шаг 4 |
| 2        | startStep       | U8  | 1     |              |     |      | повторяется ×20 (MAX_MODE_ACTIVATION_CONDITION_COUNT), шаг 4 |
| 3        | endStep         | U8  | 1     |              |     |      | повторяется ×20 (MAX_MODE_ACTIVATION_CONDITION_COUNT), шаг 4 |

### MSP_SET_MODE_RANGE — 35 — к FC {#msp_set_mode_range--35--to-fc}

_Задаёт один диапазон режима_

| Смещение | Поле      | Тип | Байты | По умолчанию | Мин | Макс | Примечания            |
| -------- | --------- | --- | ----- | ------------ | --- | ---- | --------------------- |
| 0        | (read)    | U8  | 1     |              |     |      | устарело/игнорируется |
| 1        | (read)    | U8  | 1     |              |     |      | устарело/игнорируется |
| 2        | (read)    | U8  | 1     |              |     |      | устарело/игнорируется |
| 3        | (read)    | U8  | 1     |              |     |      |                       |
| 4        | (read)    | U8  | 1     |              |     |      |                       |
| 5        | modeLogic | U8  | 1     |              |     |      |                       |
| 6        | (read)    | U8  | 1     |              |     |      | устарело/игнорируется |

### MSP_FEATURE_CONFIG — 36 — от FC {#msp_feature_config--36--from-fc}

_Получить конфигурацию функций_

| Смещение | Поле            | Тип | Байты | По умолчанию                                                                      | Мин | Макс | Примечания |
| -------- | --------------- | --- | ----- | --------------------------------------------------------------------------------- | --- | ---- | ---------- |
| 0        | enabledFeatures | U32 | 4     | DEFAULT_FEATURES \| DEFAULT_RX_FEATURE \| FEATURE_ANTI_GRAVITY \| FEATURE_AIRMODE |     |      |            |

### MSP_SET_FEATURE_CONFIG — 37 — к FC {#msp_set_feature_config--37--to-fc}

_Задать конфигурацию функций_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | ---------- |
| 0        | (read) | U32 | 4     |              |     |      |            |

### MSP_BOARD_ALIGNMENT_CONFIG — 38 — от FC {#msp_board_alignment_config--38--from-fc}

_Получить конфигурацию выравнивания платы_

| Смещение | Поле         | Тип | Байты | По умолчанию              | Мин                 | Макс                | Примечания |
| -------- | ------------ | --- | ----- | ------------------------- | ------------------- | ------------------- | ---------- |
| 0        | rollDegrees  | U16 | 2     | DEFAULT_ALIGN_BOARD_ROLL  | BOARD_ALIGNMENT_MIN | BOARD_ALIGNMENT_MAX |            |
| 2        | pitchDegrees | U16 | 2     | DEFAULT_ALIGN_BOARD_PITCH | BOARD_ALIGNMENT_MIN | BOARD_ALIGNMENT_MAX |            |
| 4        | yawDegrees   | U16 | 2     | DEFAULT_ALIGN_BOARD_YAW   | BOARD_ALIGNMENT_MIN | BOARD_ALIGNMENT_MAX |            |

### MSP_SET_BOARD_ALIGNMENT_CONFIG — 39 — к FC {#msp_set_board_alignment_config--39--to-fc}

_Задать конфигурацию выравнивания платы_

| Смещение | Поле         | Тип | Байты | По умолчанию              | Мин                 | Макс                | Примечания |
| -------- | ------------ | --- | ----- | ------------------------- | ------------------- | ------------------- | ---------- |
| 0        | rollDegrees  | S16 | 2     | DEFAULT_ALIGN_BOARD_ROLL  | BOARD_ALIGNMENT_MIN | BOARD_ALIGNMENT_MAX |            |
| 2        | pitchDegrees | S16 | 2     | DEFAULT_ALIGN_BOARD_PITCH | BOARD_ALIGNMENT_MIN | BOARD_ALIGNMENT_MAX |            |
| 4        | yawDegrees   | S16 | 2     | DEFAULT_ALIGN_BOARD_YAW   | BOARD_ALIGNMENT_MIN | BOARD_ALIGNMENT_MAX |            |

### MSP_CURRENT_METER_CONFIG — 40 — от FC {#msp_current_meter_config--40--from-fc}

_Получить конфигурацию измерителя тока_

| Смещение | Поле    | Тип | Байты | По умолчанию                 | Мин                           | Макс                             | Примечания                                                                          |
| -------- | ------- | --- | ----- | ---------------------------- | ----------------------------- | -------------------------------- | ----------------------------------------------------------------------------------- |
| 0        | (value) | U8  | 1     |                              |                               |                                  |                                                                                     |
| 1        | (value) | U8  | 1     |                              |                               |                                  |                                                                                     |
| 2        | (value) | U8  | 1     |                              |                               |                                  | ID измерителя                                                                       |
| 3        | (value) | U8  | 1     |                              |                               |                                  | указывает тип датчика, для которого предназначена следующая часть полезной нагрузки |
| 4        | scale   | U16 | 2     | DEFAULT_CURRENT_METER_SCALE  | -CURRENT_METER_SCALE_MAX      | CURRENT_METER_SCALE_MAX          |                                                                                     |
| 6        | offset  | U16 | 2     | DEFAULT_CURRENT_METER_OFFSET | -CURRENT_METER_ADC_OFFSET_MAX | CURRENT_METER_ADC_OFFSET_MAX     |                                                                                     |
| 8        | (value) | U8  | 1     |                              |                               |                                  |                                                                                     |
| 9        | (value) | U8  | 1     |                              |                               |                                  | ID измерителя                                                                       |
| 10       | (value) | U8  | 1     |                              |                               |                                  | указывает тип датчика, для которого предназначена следующая часть полезной нагрузки |
| 11       | scale   | U16 | 2     |                              | -CURRENT_METER_SCALE_MAX      | CURRENT_METER_SCALE_MAX          |                                                                                     |
| 13       | offset  | U16 | 2     |                              | 0                             | CURRENT_METER_VIRTUAL_OFFSET_MAX |                                                                                     |

### MSP_SET_CURRENT_METER_CONFIG — 41 — к FC {#msp_set_current_meter_config--41--to-fc}

_Задать конфигурацию измерителя тока_

| Смещение | Поле   | Тип | Байты | По умолчанию                 | Мин                           | Макс                             | Примечания            |
| -------- | ------ | --- | ----- | ---------------------------- | ----------------------------- | -------------------------------- | --------------------- |
| 0        | (read) | U8  | 1     |                              |                               |                                  | устарело/игнорируется |
| 1        | scale  | S16 | 2     | DEFAULT_CURRENT_METER_SCALE  | -CURRENT_METER_SCALE_MAX      | CURRENT_METER_SCALE_MAX          |                       |
| 3        | offset | S16 | 2     | DEFAULT_CURRENT_METER_OFFSET | -CURRENT_METER_ADC_OFFSET_MAX | CURRENT_METER_ADC_OFFSET_MAX     |                       |
| 5        | scale  | S16 | 2     |                              | -CURRENT_METER_SCALE_MAX      | CURRENT_METER_SCALE_MAX          |                       |
| 7        | offset | U16 | 2     |                              | 0                             | CURRENT_METER_VIRTUAL_OFFSET_MAX |                       |
| 9        | (read) | U16 | 2     |                              |                               |                                  |                       |
| 11       | (read) | U16 | 2     |                              |                               |                                  |                       |

### MSP_MIXER_CONFIG — 42 — от FC {#msp_mixer_config--42--from-fc}

_Получить конфигурацию микшера_

| Смещение | Поле                | Тип | Байты | По умолчанию        | Мин | Макс | Примечания               |
| -------- | ------------------- | --- | ----- | ------------------- | --- | ---- | ------------------------ |
| 0        | mixerMode           | U8  | 1     | DEFAULT_MIXER       |     |      |                          |
| 1        | yaw_motors_reversed | U8  | 1     | YAW_MOTORS_REVERSED |     |      | справочник: TABLE_OFF_ON |

### MSP_SET_MIXER_CONFIG — 43 — к FC {#msp_set_mixer_config--43--to-fc}

_Задать конфигурацию микшера_

| Смещение | Поле                | Тип | Байты | По умолчанию        | Мин | Макс | Примечания               |
| -------- | ------------------- | --- | ----- | ------------------- | --- | ---- | ------------------------ |
| 0        | (read)              | U8  | 1     |                     |     |      | устарело/игнорируется    |
| 1        | yaw_motors_reversed | U8  | 1     | YAW_MOTORS_REVERSED |     |      | справочник: TABLE_OFF_ON |

### MSP_RX_CONFIG — 44 — от FC {#msp_rx_config--44--from-fc}

_Получить конфигурацию RX_

| Смещение | Поле                              | Тип   | Байты | По умолчанию | Мин                          | Макс                         | Примечания                                                             |
| -------- | --------------------------------- | ----- | ----- | ------------ | ---------------------------- | ---------------------------- | ---------------------------------------------------------------------- |
| 0        | serialrx_provider                 | U8    | 1     |              |                              |                              | справочник: TABLE_SERIAL_RX                                            |
| 1        | maxcheck                          | U16   | 2     |              | PWM_PULSE_MIN                | PWM_PULSE_MAX                |                                                                        |
| 3        | midrc                             | U16   | 2     |              | RX_MIDRC_MIN                 | RX_MIDRC_MAX                 |                                                                        |
| 5        | mincheck                          | U16   | 2     |              | PWM_PULSE_MIN                | RX_MIN_CHECK_MAX             |                                                                        |
| 7        | spektrum_sat_bind                 | U8    | 1     |              | SPEKTRUM_SAT_BIND_DISABLED   | SPEKTRUM_SAT_BIND_MAX        |                                                                        |
| 8        | rx_min_usec                       | U16   | 2     |              | PWM_PULSE_MIN                | PWM_PULSE_MAX                |                                                                        |
| 10       | rx_max_usec                       | U16   | 2     |              | PWM_PULSE_MIN                | PWM_PULSE_MAX                |                                                                        |
| 12       | (value)                           | U8    | 1     |              |                              |                              | не требуется в API 1.44, было rxConfig()->rcInterpolation              |
| 13       | (value)                           | U8    | 1     |              |                              |                              | не требуется в API 1.44, было rxConfig()->rcInterpolationInterval      |
| 14       | (value)                           | U16   | 2     |              |                              |                              |                                                                        |
| 16       | rx_spi_protocol                   | U8    | 1     | 0            |                              |                              | справочник: TABLE_RX_SPI                                               |
| 17       | rx_spi_id                         | U32   | 4     |              |                              |                              |                                                                        |
| 21       | rx_spi_rf_channel_count           | U8    | 1     |              |                              |                              |                                                                        |
| 22       | fpvCamAngleDegrees                | U8    | 1     |              | 0                            | RX_FPV_CAM_ANGLE_MAX         |                                                                        |
| 23       | (value)                           | U8    | 1     |              |                              |                              | не требуется в API 1.44, было rxConfig()->rcSmoothingChannels          |
| 24       | (value)                           | U8    | 1     |              |                              |                              | не требуется в API 1.44, было rxConfig()->rc_smoothing_type            |
| 25       | rc_smoothing_setpoint_cutoff      | U8    | 1     |              | 0                            | UINT8_MAX                    |                                                                        |
| 26       | rc_smoothing_throttle_cutoff      | U8    | 1     |              | 0                            | UINT8_MAX                    | было rc_smoothing_feedforward_cutoff                                   |
| 27       | rc_smoothing_auto_factor_throttle | U8    | 1     |              | RC_SMOOTHING_AUTO_FACTOR_MIN | RC_SMOOTHING_AUTO_FACTOR_MAX | , было rxConfig()->rc_smoothing_input_type                             |
| 28       | (value)                           | U8    | 1     |              |                              |                              | не требуется в API 1.44, было rxConfig()->rc_smoothing_derivative_type |
| 29       | type                              | U8    | 1     | DEFAULT      |                              |                              | справочник: TABLE_OFF_ON                                               |
| 30       | rc_smoothing_auto_factor_rpy      | U8    | 1     |              | RC_SMOOTHING_AUTO_FACTOR_MIN | RC_SMOOTHING_AUTO_FACTOR_MAX |                                                                        |
| 31       | rc_smoothing                      | U8    | 1     |              |                              |                              | справочник: TABLE_OFF_ON                                               |
| 32       | (variable data)                   | bytes | ?     |              |                              |                              | данные переменной длины                                                |
| ?        | modelId                           | U8    | 1     | 0xFF         | 0                            | UINT8_MAX                    |                                                                        |

### MSP_SET_RX_CONFIG — 45 — к FC {#msp_set_rx_config--45--to-fc}

_Задать конфигурацию RX_

| Смещение | Поле                    | Тип | Байты | По умолчанию | Мин | Макс                 | Примечания                                                               |
| -------- | ----------------------- | --- | ----- | ------------ | --- | -------------------- | ------------------------------------------------------------------------ |
| 0        | (read)                  | U8  | 1     |              |     |                      |                                                                          |
| 1        | (read)                  | U16 | 2     |              |     |                      |                                                                          |
| 3        | (read)                  | U16 | 2     |              |     |                      |                                                                          |
| 5        | (read)                  | U16 | 2     |              |     |                      |                                                                          |
| 7        | (read)                  | U8  | 1     |              |     |                      |                                                                          |
| 8        | (read)                  | U16 | 2     |              |     |                      |                                                                          |
| 10       | (read)                  | U16 | 2     |              |     |                      |                                                                          |
| 12       | (read)                  | U8  | 1     |              |     |                      | не требуется в API 1.44, было rxConfigMutable()->rcInterpolation         |
| 13       | (read)                  | U8  | 1     |              |     |                      | не требуется в API 1.44, было rxConfigMutable()->rcInterpolationInterval |
| 14       | (read)                  | U16 | 2     |              |     |                      |                                                                          |
| 16       | rx_spi_protocol         | U8  | 1     | 0            |     |                      | справочник: TABLE_RX_SPI                                                 |
| 17       | rx_spi_id               | U32 | 4     |              |     |                      |                                                                          |
| 21       | rx_spi_rf_channel_count | U8  | 1     |              |     |                      |                                                                          |
| 22       | fpvCamAngleDegrees      | U8  | 1     |              | 0   | RX_FPV_CAM_ANGLE_MAX |                                                                          |
| 23       | (read)                  | U8  | 1     |              |     |                      | не требуется в API 1.44, было rxConfigMutable()->rcSmoothingChannels     |
| 24       | (read)                  | U8  | 1     |              |     |                      | не требуется в API 1.44, было rc_smoothing_type                          |
| 25       | (read)                  | U8  | 1     |              |     |                      | устарело/игнорируется                                                    |
| 26       | (read)                  | U8  | 1     |              |     |                      | было rc_smoothing_feedforward_cutoff                                     |
| 27       | (read)                  | U8  | 1     |              |     |                      | было rc_smoothing_input_type                                             |
| 28       | (read)                  | U8  | 1     |              |     |                      | не требуется в API 1.44, было rc_smoothing_derivative_type               |
| 29       | (read)                  | U8  | 1     |              |     |                      | устарело/игнорируется                                                    |
| 30       | (read)                  | U8  | 1     |              |     |                      |                                                                          |
| 31       | (read)                  | U8  | 1     |              |     |                      | устарело/игнорируется                                                    |
| 32       | modelId                 | U8  | 1     | 0xFF         | 0   | UINT8_MAX            |                                                                          |

### MSP_LED_COLORS — 46 — от FC {#msp_led_colors--46--from-fc}

_Получить цвета светодиодов_

| Смещение | Поле | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                            |
| -------- | ---- | --- | ----- | ------------ | --- | ---- | ----------------------------------------------------- |
| 0        | h    | U16 | 2     |              |     |      | повторяется ×16 (LED_CONFIGURABLE_COLOR_COUNT), шаг 4 |
| 2        | s    | U8  | 1     |              |     |      | повторяется ×16 (LED_CONFIGURABLE_COLOR_COUNT), шаг 4 |
| 3        | v    | U8  | 1     |              |     |      | повторяется ×16 (LED_CONFIGURABLE_COLOR_COUNT), шаг 4 |

### MSP_SET_LED_COLORS — 47 — к FC {#msp_set_led_colors--47--to-fc}

_Задать цвета светодиодов_

| Смещение | Поле | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                            |
| -------- | ---- | --- | ----- | ------------ | --- | ---- | ----------------------------------------------------- |
| 0        | h    | U16 | 2     |              |     |      | повторяется ×16 (LED_CONFIGURABLE_COLOR_COUNT), шаг 4 |
| 2        | s    | U8  | 1     |              |     |      | повторяется ×16 (LED_CONFIGURABLE_COLOR_COUNT), шаг 4 |
| 3        | v    | U8  | 1     |              |     |      | повторяется ×16 (LED_CONFIGURABLE_COLOR_COUNT), шаг 4 |

### MSP_LED_STRIP_CONFIG — 48 — от FC {#msp_led_strip_config--48--from-fc}

_Получить конфигурацию светодиодной ленты_

| Смещение | Поле             | Тип | Байты | По умолчанию       | Мин | Макс | Примечания                                                          |
| -------- | ---------------- | --- | ----- | ------------------ | --- | ---- | ------------------------------------------------------------------- |
| 0        | (value)          | U32 | 4     |                    |     |      | повторяется × LED_STRIP_MAX_LENGTH (количество во время выполнения) |
| ?        | (value)          | U8  | 1     |                    |     |      | расширенная ledstrip доступна                                       |
| ?        | ledstrip_profile | U8  | 1     | LED_PROFILE_STATUS |     |      | справочник: TABLE_LED_PROFILE                                       |

### MSP_SET_LED_STRIP_CONFIG — 49 — к FC {#msp_set_led_strip_config--49--to-fc}

_Задать конфигурацию светодиодной ленты_

| Смещение | Поле             | Тип | Байты | По умолчанию       | Мин | Макс | Примечания                    |
| -------- | ---------------- | --- | ----- | ------------------ | --- | ---- | ----------------------------- |
| 0        | (read)           | U8  | 1     |                    |     |      | устарело/игнорируется         |
| 1        | (read)           | U32 | 4     |                    |     |      |                               |
| 5        | ledstrip_profile | U8  | 1     | LED_PROFILE_STATUS |     |      | справочник: TABLE_LED_PROFILE |

### MSP_RSSI_CONFIG — 50 — от FC {#msp_rssi_config--50--from-fc}

_Получить конфигурацию RSSI_

| Смещение | Поле         | Тип | Байты | По умолчанию | Мин | Макс                           | Примечания |
| -------- | ------------ | --- | ----- | ------------ | --- | ------------------------------ | ---------- |
| 0        | rssi_channel | U8  | 1     |              | 0   | MAX_SUPPORTED_RC_CHANNEL_COUNT |            |

### MSP_SET_RSSI_CONFIG — 51 — к FC {#msp_set_rssi_config--51--to-fc}

_Задать конфигурацию RSSI_

| Смещение | Поле         | Тип | Байты | По умолчанию | Мин | Макс                           | Примечания |
| -------- | ------------ | --- | ----- | ------------ | --- | ------------------------------ | ---------- |
| 0        | rssi_channel | U8  | 1     |              | 0   | MAX_SUPPORTED_RC_CHANNEL_COUNT |            |

### MSP_ADJUSTMENT_RANGES — 52 — от FC {#msp_adjustment_ranges--52--from-fc}

_Получить диапазоны регулировок_

| Смещение | Поле                  | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                                          |
| -------- | --------------------- | --- | ----- | ------------ | --- | ---- | ----------------------------------------------------------------------------------- |
| 0        | (value)               | U8  | 1     |              |     |      | повторяется ×30 (MAX_ADJUSTMENT_RANGE_COUNT), шаг 10; was adjRange->adjustmentIndex |
| 1        | auxChannelIndex       | U8  | 1     |              |     |      | повторяется ×30 (MAX_ADJUSTMENT_RANGE_COUNT), шаг 10                                |
| 2        | startStep             | U8  | 1     |              |     |      | повторяется ×30 (MAX_ADJUSTMENT_RANGE_COUNT), шаг 10                                |
| 3        | endStep               | U8  | 1     |              |     |      | повторяется ×30 (MAX_ADJUSTMENT_RANGE_COUNT), шаг 10                                |
| 4        | adjustmentConfig      | U8  | 1     |              |     |      | повторяется ×30 (MAX_ADJUSTMENT_RANGE_COUNT), шаг 10                                |
| 5        | auxSwitchChannelIndex | U8  | 1     |              |     |      | повторяется ×30 (MAX_ADJUSTMENT_RANGE_COUNT), шаг 10                                |
| 6        | adjustmentCenter      | U16 | 2     |              |     |      | повторяется ×30 (MAX_ADJUSTMENT_RANGE_COUNT), шаг 10                                |
| 8        | adjustmentScale       | U16 | 2     |              |     |      | повторяется ×30 (MAX_ADJUSTMENT_RANGE_COUNT), шаг 10                                |

### MSP_SET_ADJUSTMENT_RANGE — 53 — к FC {#msp_set_adjustment_range--53--to-fc}

_Задать диапазон регулировки_

| Смещение | Поле             | Тип | Байты | По умолчанию | Мин | Макс | Примечания                     |
| -------- | ---------------- | --- | ----- | ------------ | --- | ---- | ------------------------------ |
| 0        | (read)           | U8  | 1     |              |     |      | устарело/игнорируется          |
| 1        | (read)           | U8  | 1     |              |     |      | было adjRange->adjustmentIndex |
| 2        | (read)           | U8  | 1     |              |     |      | устарело/игнорируется          |
| 3        | (read)           | U8  | 1     |              |     |      |                                |
| 4        | (read)           | U8  | 1     |              |     |      |                                |
| 5        | (read)           | U8  | 1     |              |     |      | устарело/игнорируется          |
| 6        | (read)           | U8  | 1     |              |     |      | устарело/игнорируется          |
| 7        | adjustmentCenter | U16 | 2     |              |     |      |                                |
| 9        | adjustmentScale  | U16 | 2     |              |     |      |                                |

### MSP_CF_SERIAL_CONFIG — 54 — от FC {#msp_cf_serial_config--54--from-fc}

_Получить последовательную конфигурацию Cleanflight_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                                            |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ------------------------------------------------------------------------------------- |
| 0        | (value) | U8  | 1     |              |     |      | повторяется × SERIAL_PORT_COUNT (количество во время выполнения)                      |
| 1        | (value) | U16 | 2     |              |     |      | повторяется × SERIAL_PORT_COUNT (количество во время выполнения); устарело/заполнение |

### MSP_VOLTAGE_METER_CONFIG — 56 — от FC {#msp_voltage_meter_config--56--from-fc}

_Получить конфигурацию измерителя напряжения_

| Смещение | Поле                 | Тип | Байты | По умолчанию | Мин                 | Макс                | Примечания                                                                                                             |
| -------- | -------------------- | --- | ----- | ------------ | ------------------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 0        | (value)              | U8  | 1     |              |                     |                     | измерители напряжения в полезной нагрузке                                                                              |
| 1        | (value)              | U8  | 1     |              |                     |                     | повторяется × n (количество во время выполнения); ADC sensor sub-frame length                                          |
| 2        | (value)              | U8  | 1     |              |                     |                     | повторяется × n (количество во время выполнения); id of the sensor                                                     |
| 3        | (value)              | U8  | 1     |              |                     |                     | повторяется × n (количество во время выполнения); indicate the type of sensor that the next part of the payload is for |
| 4        | vbatscale            | U8  | 1     |              | VBAT_SCALE_MIN      | VBAT_SCALE_MAX      | повторяется × n (количество во время выполнения)                                                                       |
| 5        | vbatresdivval        | U8  | 1     |              | VBAT_DIVIDER_MIN    | VBAT_DIVIDER_MAX    | повторяется × n (количество во время выполнения)                                                                       |
| 6        | vbatresdivmultiplier | U8  | 1     |              | VBAT_MULTIPLIER_MIN | VBAT_MULTIPLIER_MAX | повторяется × n (количество во время выполнения)                                                                       |

### MSP_SET_VOLTAGE_METER_CONFIG — 57 — к FC {#msp_set_voltage_meter_config--57--to-fc}

_Задать конфигурацию измерителя напряжения_

| Смещение | Поле                 | Тип | Байты | По умолчанию | Мин                 | Макс                | Примечания            |
| -------- | -------------------- | --- | ----- | ------------ | ------------------- | ------------------- | --------------------- |
| 0        | (read)               | U8  | 1     |              |                     |                     | устарело/игнорируется |
| 1        | vbatscale            | U8  | 1     |              | VBAT_SCALE_MIN      | VBAT_SCALE_MAX      |                       |
| 2        | vbatresdivval        | U8  | 1     |              | VBAT_DIVIDER_MIN    | VBAT_DIVIDER_MAX    |                       |
| 3        | vbatresdivmultiplier | U8  | 1     |              | VBAT_MULTIPLIER_MIN | VBAT_MULTIPLIER_MAX |                       |
| 4        | (read)               | U8  | 1     |              |                     |                     | устарело/игнорируется |
| 5        | (read)               | U8  | 1     |              |                     |                     | устарело/игнорируется |
| 6        | (read)               | U8  | 1     |              |                     |                     | устарело/игнорируется |

### MSP_SONAR_ALTITUDE — 58 — от FC {#msp_sonar_altitude--58--from-fc}

_Получить высоту по сонару [см]_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ---------- |
| 0        | (value) | U32 | 4     |              |     |      |            |

### MSP_PID_CONTROLLER — 59 — от FC {#msp_pid_controller--59--from-fc}

_Получить PID-контроллер_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ---------- |
| 0        | (value) | U8  | 1     |              |     |      |            |

### MSP_ARMING_CONFIG — 61 — от FC {#msp_arming_config--61--from-fc}

_Получить конфигурацию армирования_

| Смещение | Поле                  | Тип | Байты | По умолчанию        | Мин | Макс                  | Примечания               |
| -------- | --------------------- | --- | ----- | ------------------- | --- | --------------------- | ------------------------ |
| 0        | auto_disarm_delay     | U8  | 1     | 5                   | 0   | AUTO_DISARM_DELAY_MAX |                          |
| 1        | (value)               | U8  | 1     |                     |     |                       | устарело/заполнение      |
| 2        | small_angle           | U8  | 1     | DEFAULT_SMALL_ANGLE | 0   | IMU_SMALL_ANGLE_MAX   |                          |
| 3        | gyro_cal_on_first_arm | U8  | 1     | 0                   |     |                       | справочник: TABLE_OFF_ON |

### MSP_SET_ARMING_CONFIG — 62 — к FC {#msp_set_arming_config--62--to-fc}

_Задать конфигурацию армирования_

| Смещение | Поле              | Тип | Байты | По умолчанию        | Мин | Макс                  | Примечания                                               |
| -------- | ----------------- | --- | ----- | ------------------- | --- | --------------------- | -------------------------------------------------------- |
| 0        | auto_disarm_delay | U8  | 1     | 5                   | 0   | AUTO_DISARM_DELAY_MAX |                                                          |
| 1        | (read)            | U8  | 1     |                     |     |                       | зарезервировано. disarm_kill_switch was removed in #5073 |
| 2        | small_angle       | U8  | 1     | DEFAULT_SMALL_ANGLE | 0   | IMU_SMALL_ANGLE_MAX   |                                                          |
| 3        | (read)            | U8  | 1     |                     |     |                       | устарело/игнорируется                                    |

### MSP_RX_MAP — 64 — от FC {#msp_rx_map--64--from-fc}

_Получить карту RX (также возвращает общее число каналов)_

| Смещение | Поле            | Тип   | Байты | По умолчанию | Мин | Макс | Примечания              |
| -------- | --------------- | ----- | ----- | ------------ | --- | ---- | ----------------------- |
| 0        | (variable data) | bytes | ?     |              |     |      | данные переменной длины |

### MSP_SET_RX_MAP — 65 — к FC {#msp_set_rx_map--65--to-fc}

_Задать карту RX; число каналов берётся из MSP_RX_MAP_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                        |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | ----------------------------------------------------------------- |
| 0        | (read) | U8  | 1     |              |     |      | повторяется ×8 (RX_MAPPABLE_CHANNEL_COUNT); устарело/игнорируется |

### MSP_REBOOT — 68 — к FC {#msp_reboot--68--to-fc}

_Настройки перезагрузки_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания          |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ------------------- |
| 0        | (value) | U8  | 1     |              |     |      |                     |
| 1        | (value) | U8  | 1     |              |     |      |                     |
| 2        | (value) | U8  | 1     |              |     |      | устарело/заполнение |

### MSP_FAILSAFE_CONFIG — 75 — от FC {#msp_failsafe_config--75--from-fc}

_Получить настройки failsafe_

| Смещение | Поле                        | Тип | Байты | По умолчанию                | Мин                | Макс                            | Примечания                             |
| -------- | --------------------------- | --- | ----- | --------------------------- | ------------------ | ------------------------------- | -------------------------------------- |
| 0        | failsafe_delay              | U8  | 1     | 15                          | FAILSAFE_DELAY_MIN | FAILSAFE_DELAY_MAX              |                                        |
| 1        | failsafe_landing_time       | U8  | 1     | 60                          | 0                  | FAILSAFE_LANDING_TIME_MAX       |                                        |
| 2        | failsafe_throttle           | U16 | 2     | 1000                        | PWM_PULSE_MIN      | PWM_PULSE_MAX                   |                                        |
| 4        | failsafe_switch_mode        | U8  | 1     | FAILSAFE_SWITCH_MODE_STAGE1 |                    |                                 | справочник: TABLE_FAILSAFE_SWITCH_MODE |
| 5        | failsafe_throttle_low_delay | U16 | 2     | 100                         | 0                  | FAILSAFE_THROTTLE_LOW_DELAY_MAX |                                        |
| 7        | failsafe_procedure          | U8  | 1     | FAILSAFE_PROCEDURE_DROP_IT  |                    |                                 | справочник: TABLE_FAILSAFE             |

### MSP_SET_FAILSAFE_CONFIG — 76 — к FC {#msp_set_failsafe_config--76--to-fc}

_Задать настройки failsafe_

| Смещение | Поле                        | Тип | Байты | По умолчанию                | Мин                | Макс                            | Примечания                             |
| -------- | --------------------------- | --- | ----- | --------------------------- | ------------------ | ------------------------------- | -------------------------------------- |
| 0        | failsafe_delay              | U8  | 1     | 15                          | FAILSAFE_DELAY_MIN | FAILSAFE_DELAY_MAX              |                                        |
| 1        | failsafe_landing_time       | U8  | 1     | 60                          | 0                  | FAILSAFE_LANDING_TIME_MAX       |                                        |
| 2        | failsafe_throttle           | U16 | 2     | 1000                        | PWM_PULSE_MIN      | PWM_PULSE_MAX                   |                                        |
| 4        | failsafe_switch_mode        | U8  | 1     | FAILSAFE_SWITCH_MODE_STAGE1 |                    |                                 | справочник: TABLE_FAILSAFE_SWITCH_MODE |
| 5        | failsafe_throttle_low_delay | U16 | 2     | 100                         | 0                  | FAILSAFE_THROTTLE_LOW_DELAY_MAX |                                        |
| 7        | failsafe_procedure          | U8  | 1     | FAILSAFE_PROCEDURE_DROP_IT  |                    |                                 | справочник: TABLE_FAILSAFE             |

### MSP_RXFAIL_CONFIG — 77 — от FC {#msp_rxfail_config--77--from-fc}

_Получить настройки failsafe RX_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                                 |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | -------------------------------------------------------------------------- |
| 0        | mode    | U8  | 1     |              |     |      | повторяется × rxRuntimeState.channelCount (количество во время выполнения) |
| 1        | (value) | U16 | 2     |              |     |      | повторяется × rxRuntimeState.channelCount (количество во время выполнения) |

### MSP_SET_RXFAIL_CONFIG — 78 — к FC {#msp_set_rxfail_config--78--to-fc}

_Задать настройки failsafe RX_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания            |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | --------------------- |
| 0        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |
| 1        | mode   | U8  | 1     |              |     |      |                       |
| 2        | (read) | U16 | 2     |              |     |      |                       |

### MSP_BLACKBOX_CONFIG — 80 — от FC {#msp_blackbox_config--80--from-fc}

_Получить настройки blackbox_

| Смещение | Поле                 | Тип | Байты | По умолчанию            | Мин | Макс | Примечания                             |
| -------- | -------------------- | --- | ----- | ----------------------- | --- | ---- | -------------------------------------- |
| 0        | (value)              | U8  | 1     |                         |     |      | Blackbox поддерживается                |
| 1        | device               | U8  | 1     | DEFAULT_BLACKBOX_DEVICE |     |      | справочник: TABLE_BLACKBOX_DEVICE      |
| 2        | (value)              | U8  | 1     |                         |     |      | Числитель rate, больше не используется |
| 3        | (value)              | U8  | 1     |                         |     |      |                                        |
| 4        | (value)              | U16 | 2     |                         |     |      |                                        |
| 6        | sample_rate          | U8  | 1     | BLACKBOX_RATE_QUARTER   |     |      | справочник: TABLE_BLACKBOX_SAMPLE_RATE |
| 7        | fields_disabled_mask | U32 | 4     | 0                       |     |      |                                        |

### MSP_SET_BLACKBOX_CONFIG — 81 — к FC {#msp_set_blackbox_config--81--to-fc}

_Задать настройки blackbox_

| Смещение | Поле                 | Тип | Байты | По умолчанию            | Мин | Макс | Примечания                        |
| -------- | -------------------- | --- | ----- | ----------------------- | --- | ---- | --------------------------------- |
| 0        | device               | U8  | 1     | DEFAULT_BLACKBOX_DEVICE |     |      | справочник: TABLE_BLACKBOX_DEVICE |
| 1        | (read)               | U8  | 1     |                         |     |      | было rate_num                     |
| 2        | (read)               | U8  | 1     |                         |     |      | было rate_denom                   |
| 3        | (read)               | U16 | 2     |                         |     |      |                                   |
| 5        | (read)               | U8  | 1     |                         |     |      | устарело/игнорируется             |
| 6        | fields_disabled_mask | U32 | 4     | 0                       |     |      |                                   |

### MSP_TRANSPONDER_CONFIG — 82 — от FC {#msp_transponder_config--82--from-fc}

_Получить настройки транспондера_

| Смещение | Поле       | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                        |
| -------- | ---------- | --- | ----- | ------------ | --- | ---- | ----------------------------------------------------------------- |
| 0        | (value)    | U8  | 1     |              |     |      |                                                                   |
| 1        | provider   | U8  | 1     |              |     |      | повторяется ×3 (TRANSPONDER_PROVIDER_COUNT), шаг 2                |
| 2        | dataLength | U8  | 1     |              |     |      | повторяется ×3 (TRANSPONDER_PROVIDER_COUNT), шаг 2                |
| 7        | (value)    | U8  | 1     |              |     |      |                                                                   |
| 8        | data[]     | U8  | 1     |              |     |      | повторяется × providerDataLength (количество во время выполнения) |

### MSP_SET_TRANSPONDER_CONFIG — 83 — к FC {#msp_set_transponder_config--83--to-fc}

_Задать настройки транспондера_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                         |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | ------------------------------------------------------------------ |
| 0        | (read) | U8  | 1     |              |     |      | устарело/игнорируется                                              |
| 1        | data[] | U8  | 1     |              |     |      | повторяется × transponderDataSize (количество во время выполнения) |

### MSP_OSD_CONFIG — 84 — от FC {#msp_osd_config--84--from-fc}

_Получить настройки OSD_

| Смещение | Поле                | Тип | Байты | По умолчанию                             | Мин                              | Макс                             | Примечания                                                     |
| -------- | ------------------- | --- | ----- | ---------------------------------------- | -------------------------------- | -------------------------------- | -------------------------------------------------------------- |
| 0        | (value)             | U8  | 1     |                                          |                                  |                                  |                                                                |
| 1        | video_system        | U8  | 1     | DEFAULT_VIDEO_SYSTEM                     |                                  |                                  | справочник: TABLE_VIDEO_SYSTEM                                 |
| 2        | units               | U8  | 1     | UNIT_METRIC                              |                                  |                                  | справочник: TABLE_UNIT                                         |
| 3        | rssi_alarm          | U8  | 1     | 20                                       | 0                                | OSD_RSSI_ALARM_MAX               |                                                                |
| 4        | cap_alarm           | U16 | 2     | 2200                                     | 0                                | OSD_CAP_ALARM_MAX                |                                                                |
| 6        | (value)             | U8  | 1     |                                          |                                  |                                  | устарело/заполнение                                            |
| 7        | (value)             | U8  | 1     |                                          |                                  |                                  |                                                                |
| 8        | alt_alarm           | U16 | 2     | 100                                      | 0                                | OSD_ALT_ALARM_MAX                |                                                                |
| 10       | item_pos[]          | U16 | 2     |                                          |                                  |                                  | повторяется × itemCount (количество во время выполнения)       |
| ?        | (value)             | U8  | 1     |                                          |                                  |                                  |                                                                |
| ?        | (value)             | U8  | 1     |                                          |                                  |                                  | повторяется × OSD_STAT_COUNT (количество во время выполнения)  |
| ?        | (value)             | U8  | 1     |                                          |                                  |                                  |                                                                |
| ?        | timers[]            | U16 | 2     |                                          |                                  |                                  | повторяется × OSD_TIMER_COUNT (количество во время выполнения) |
| ?        | (value)             | U16 | 2     |                                          |                                  |                                  |                                                                |
| ?        | (value)             | U8  | 1     |                                          |                                  |                                  |                                                                |
| ?        | enabledWarnings     | U32 | 4     |                                          |                                  |                                  |                                                                |
| ?        | (value)             | U8  | 1     |                                          |                                  |                                  | доступные профили                                              |
| ?        | osdProfileIndex     | U8  | 1     | 1                                        | 1                                | OSD_PROFILE_COUNT                | выбранный профиль                                              |
| ?        | overlay_radio_mode  | U8  | 1     | 2                                        | OSD_STICK_OVERLAY_RADIO_MODE_MIN | OSD_STICK_OVERLAY_RADIO_MODE_MAX |                                                                |
| ?        | camera_frame_width  | U8  | 1     | (OSD_CAMERA_FRAME_MAX_WIDTH \* 4) / 5    | OSD_CAMERA_FRAME_MIN_WIDTH       | OSD_CAMERA_FRAME_MAX_WIDTH       |                                                                |
| ?        | camera_frame_height | U8  | 1     | (OSD_CAMERA_FRAME_MAX_HEIGHT \* 11) / 16 | OSD_CAMERA_FRAME_MIN_HEIGHT      | OSD_CAMERA_FRAME_MAX_HEIGHT      |                                                                |
| ?        | link_quality_alarm  | U16 | 2     | 80                                       | 0                                | OSD_LINK_QUALITY_ALARM_MAX       |                                                                |
| ?        | rssi_dbm_alarm      | U16 | 2     | -60                                      | CRSF_RSSI_MIN                    | CRSF_RSSI_MAX                    |                                                                |

### MSP_SET_OSD_CONFIG — 85 — к FC {#msp_set_osd_config--85--to-fc}

_Задать настройки OSD_

| Смещение | Поле                | Тип | Байты | По умолчанию                             | Мин                              | Макс                             | Примечания                                  |
| -------- | ------------------- | --- | ----- | ---------------------------------------- | -------------------------------- | -------------------------------- | ------------------------------------------- |
| 0        | (read)              | U8  | 1     |                                          |                                  |                                  | устарело/игнорируется                       |
| 1        | (read)              | U8  | 1     |                                          |                                  |                                  |                                             |
| 2        | units               | U8  | 1     | UNIT_METRIC                              |                                  |                                  | справочник: TABLE_UNIT                      |
| 3        | rssi_alarm          | U8  | 1     | 20                                       | 0                                | OSD_RSSI_ALARM_MAX               |                                             |
| 4        | cap_alarm           | U16 | 2     | 2200                                     | 0                                | OSD_CAP_ALARM_MAX                |                                             |
| 6        | (read)              | U16 | 2     |                                          |                                  |                                  | Пропустить неиспользуемое (ранее fly timer) |
| 8        | alt_alarm           | U16 | 2     | 100                                      | 0                                | OSD_ALT_ALARM_MAX                |                                             |
| 10       | enabledWarnings     | U16 | 2     |                                          |                                  |                                  |                                             |
| 12       | enabledWarnings     | U32 | 4     |                                          |                                  |                                  |                                             |
| 16       | (read)              | U8  | 1     |                                          |                                  |                                  | устарело/игнорируется                       |
| 17       | overlay_radio_mode  | U8  | 1     | 2                                        | OSD_STICK_OVERLAY_RADIO_MODE_MIN | OSD_STICK_OVERLAY_RADIO_MODE_MAX |                                             |
| 18       | camera_frame_width  | U8  | 1     | (OSD_CAMERA_FRAME_MAX_WIDTH \* 4) / 5    | OSD_CAMERA_FRAME_MIN_WIDTH       | OSD_CAMERA_FRAME_MAX_WIDTH       |                                             |
| 19       | camera_frame_height | U8  | 1     | (OSD_CAMERA_FRAME_MAX_HEIGHT \* 11) / 16 | OSD_CAMERA_FRAME_MIN_HEIGHT      | OSD_CAMERA_FRAME_MAX_HEIGHT      |                                             |
| 20       | link_quality_alarm  | U16 | 2     | 80                                       | 0                                | OSD_LINK_QUALITY_ALARM_MAX       |                                             |
| 22       | rssi_dbm_alarm      | S16 | 2     | -60                                      | CRSF_RSSI_MIN                    | CRSF_RSSI_MAX                    |                                             |
| 24       | (read)              | U8  | 1     |                                          |                                  |                                  | устарело/игнорируется                       |
| 25       | timers[]            | U16 | 2     |                                          |                                  |                                  |                                             |
| 27       | (read)              | U16 | 2     |                                          |                                  |                                  |                                             |
| 29       | (read)              | U8  | 1     |                                          |                                  |                                  | устарело/игнорируется                       |

### MSP_OSD_CHAR_WRITE — 87 — к FC {#msp_osd_char_write--87--to-fc}

_Задать символы OSD_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                                                                     |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | -------------------------------------------------------------------------------------------------------------- |
| 0        | (read) | U16 | 2     |              |     |      |                                                                                                                |
| 2        | (read) | U8  | 1     |              |     |      | устарело/игнорируется                                                                                          |
| 3        | (read) | U16 | 2     |              |     |      |                                                                                                                |
| 5        | (read) | U8  | 1     |              |     |      | устарело/игнорируется                                                                                          |
| 6        | (read) | U8  | 1     |              |     |      | повторяется × MIN(osdCharacterBytes, sizeof(chr.data)) (количество во время выполнения); устарело/игнорируется |

### MSP_VTX_CONFIG — 88 — от FC {#msp_vtx_config--88--from-fc}

_Получить настройки VTX_

| Смещение | Поле           | Тип | Байты | По умолчанию             | Мин | Макс                           | Примечания                             |
| -------- | -------------- | --- | ----- | ------------------------ | --- | ------------------------------ | -------------------------------------- |
| 0        | (value)        | U8  | 1     |                          |     |                                |                                        |
| 1        | band           | U8  | 1     | 0                        | 0   | VTX_TABLE_MAX_BANDS            |                                        |
| 2        | channel        | U8  | 1     | 0                        | 0   | VTX_TABLE_MAX_CHANNELS         |                                        |
| 3        | power          | U8  | 1     | 0                        | 0   | VTX_TABLE_MAX_POWER_LEVELS     |                                        |
| 4        | (value)        | U8  | 1     |                          |     |                                |                                        |
| 5        | freq           | U16 | 2     | 0                        | 0   | VTX_SETTINGS_MAX_FREQUENCY_MHZ |                                        |
| 7        | (value)        | U8  | 1     |                          |     |                                |                                        |
| 8        | lowPowerDisarm | U8  | 1     | VTX_LOW_POWER_DISARM_OFF |     |                                | справочник: TABLE_VTX_LOW_POWER_DISARM |
| 9        | pitModeFreq    | U16 | 2     | 0                        | 0   | VTX_SETTINGS_MAX_FREQUENCY_MHZ |                                        |
| 11       | (value)        | U8  | 1     |                          |     |                                | vtxtable доступна                      |
| 12       | bands          | U8  | 1     | 0                        |     |                                |                                        |
| 13       | channels       | U8  | 1     | 0                        |     |                                |                                        |
| 14       | powerLevels    | U8  | 1     | 0                        |     |                                |                                        |

### MSP_SET_VTX_CONFIG — 89 — к FC {#msp_set_vtx_config--89--to-fc}

_Задать настройки VTX_

| Смещение | Поле           | Тип | Байты | По умолчанию             | Мин | Макс                           | Примечания                             |
| -------- | -------------- | --- | ----- | ------------------------ | --- | ------------------------------ | -------------------------------------- |
| 0        | (read)         | U16 | 2     |                          |     |                                |                                        |
| 2        | power          | U8  | 1     | 0                        | 0   | VTX_TABLE_MAX_POWER_LEVELS     |                                        |
| 3        | (read)         | U8  | 1     |                          |     |                                | устарело/игнорируется                  |
| 4        | lowPowerDisarm | U8  | 1     | VTX_LOW_POWER_DISARM_OFF |     |                                | справочник: TABLE_VTX_LOW_POWER_DISARM |
| 5        | pitModeFreq    | U16 | 2     | 0                        | 0   | VTX_SETTINGS_MAX_FREQUENCY_MHZ |                                        |
| 7        | (read)         | U8  | 1     |                          |     |                                |                                        |
| 8        | (read)         | U8  | 1     |                          |     |                                |                                        |
| 9        | (read)         | U16 | 2     |                          |     |                                |                                        |
| 11       | (read)         | U8  | 1     |                          |     |                                | устарело/игнорируется                  |
| 12       | (read)         | U8  | 1     |                          |     |                                | устарело/игнорируется                  |
| 13       | (read)         | U8  | 1     |                          |     |                                | устарело/игнорируется                  |
| 14       | (read)         | U8  | 1     |                          |     |                                | устарело/игнорируется                  |

### MSP_ADVANCED_CONFIG — 90 — от FC {#msp_advanced_config--90--from-fc}

_Получить расширенную конфигурацию_

| Смещение | Поле                             | Тип | Байты | По умолчанию                 | Мин                     | Макс                       | Примечания                                              |
| -------- | -------------------------------- | --- | ----- | ---------------------------- | ----------------------- | -------------------------- | ------------------------------------------------------- |
| 0        | (value)                          | U8  | 1     |                              |                         |                            | было gyroConfig()->gyro_sync_denom — удалено в API 1.43 |
| 1        | pid_process_denom                | U8  | 1     | DEFAULT_PID_PROCESS_DENOM    | 1                       | MAX_PID_PROCESS_DENOM      |                                                         |
| 2        | useContinuousUpdate              | U8  | 1     |                              |                         |                            |                                                         |
| 3        | motorProtocol                    | U8  | 1     |                              |                         |                            |                                                         |
| 4        | motorPwmRate                     | U16 | 2     |                              |                         |                            |                                                         |
| 6        | motorIdle                        | U16 | 2     | 700                          | 0                       | MOTOR_IDLE_MAX             |                                                         |
| 8        | (value)                          | U8  | 1     |                              |                         |                            | УСТАРЕЛО: gyro_use_32kHz                                |
| 9        | motorInversion                   | U8  | 1     |                              |                         |                            |                                                         |
| 10       | (value)                          | U8  | 1     |                              |                         |                            | устаревшее gyro_to_use                                  |
| 11       | gyro_high_fsr                    | U8  | 1     | 0                            |                         |                            | справочник: TABLE_OFF_ON                                |
| 12       | gyroMovementCalibrationThreshold | U8  | 1     | 48                           | 0                       | GYRO_CALIB_NOISE_LIMIT_MAX |                                                         |
| 13       | gyroCalibrationDuration          | U16 | 2     | 125                          | GYRO_CALIB_DURATION_MIN | GYRO_CALIB_DURATION_MAX    |                                                         |
| 15       | gyro_offset_yaw                  | U16 | 2     | 0                            | -GYRO_OFFSET_YAW_MAX    | GYRO_OFFSET_YAW_MAX        |                                                         |
| 17       | checkOverflow                    | U8  | 1     | GYRO_OVERFLOW_CHECK_ALL_AXES |                         |                            | справочник: TABLE_GYRO_OVERFLOW_CHECK                   |
| 18       | debug_mode                       | U8  | 1     | DEBUG_MODE                   |                         |                            | справочник: TABLE_DEBUG                                 |
| 19       | (value)                          | U8  | 1     |                              |                         |                            |                                                         |

### MSP_SET_ADVANCED_CONFIG — 91 — к FC {#msp_set_advanced_config--91--to-fc}

_Задать расширенную конфигурацию_

| Смещение | Поле                             | Тип | Байты | По умолчанию                 | Мин                     | Макс                       | Примечания                                                     |
| -------- | -------------------------------- | --- | ----- | ---------------------------- | ----------------------- | -------------------------- | -------------------------------------------------------------- |
| 0        | (read)                           | U8  | 1     |                              |                         |                            | было gyroConfigMutable()->gyro_sync_denom — удалено в API 1.43 |
| 1        | pid_process_denom                | U8  | 1     | DEFAULT_PID_PROCESS_DENOM    | 1                       | MAX_PID_PROCESS_DENOM      |                                                                |
| 2        | (read)                           | U8  | 1     |                              |                         |                            | устарело/игнорируется                                          |
| 3        | (read)                           | U8  | 1     |                              |                         |                            |                                                                |
| 4        | (read)                           | U16 | 2     |                              |                         |                            |                                                                |
| 6        | motorIdle                        | U16 | 2     | 700                          | 0                       | MOTOR_IDLE_MAX             |                                                                |
| 8        | (read)                           | U8  | 1     |                              |                         |                            | УСТАРЕЛО: gyro_use_32khz                                       |
| 9        | (read)                           | U8  | 1     |                              |                         |                            | устарело/игнорируется                                          |
| 10       | (read)                           | U8  | 1     |                              |                         |                            | устаревшее gyro_to_use                                         |
| 11       | gyro_high_fsr                    | U8  | 1     | 0                            |                         |                            | справочник: TABLE_OFF_ON                                       |
| 12       | gyroMovementCalibrationThreshold | U8  | 1     | 48                           | 0                       | GYRO_CALIB_NOISE_LIMIT_MAX |                                                                |
| 13       | gyroCalibrationDuration          | U16 | 2     | 125                          | GYRO_CALIB_DURATION_MIN | GYRO_CALIB_DURATION_MAX    |                                                                |
| 15       | gyro_offset_yaw                  | S16 | 2     | 0                            | -GYRO_OFFSET_YAW_MAX    | GYRO_OFFSET_YAW_MAX        |                                                                |
| 17       | checkOverflow                    | U8  | 1     | GYRO_OVERFLOW_CHECK_ALL_AXES |                         |                            | справочник: TABLE_GYRO_OVERFLOW_CHECK                          |
| 18       | debug_mode                       | U8  | 1     | DEBUG_MODE                   |                         |                            | справочник: TABLE_DEBUG                                        |

### MSP_FILTER_CONFIG — 92 — от FC {#msp_filter_config--92--from-fc}

_Получить конфигурацию фильтров_

| Смещение | Поле                     | Тип | Байты | По умолчанию             | Мин                   | Макс                         | Примечания                                |
| -------- | ------------------------ | --- | ----- | ------------------------ | --------------------- | ---------------------------- | ----------------------------------------- |
| 0        | gyro_lpf1_static_hz      | U8  | 1     | 250                      | 0                     | LPF_MAX_HZ                   |                                           |
| 1        | dterm_lpf1_static_hz     | U16 | 2     |                          | 0                     | LPF_MAX_HZ                   |                                           |
| 3        | yaw_lowpass_hz           | U16 | 2     |                          | 0                     | YAW_LOWPASS_HZ_MAX           |                                           |
| 5        | gyro_soft_notch_hz_1     | U16 | 2     | 0                        | 0                     | LPF_MAX_HZ                   |                                           |
| 7        | gyro_soft_notch_cutoff_1 | U16 | 2     | 0                        | 0                     | LPF_MAX_HZ                   |                                           |
| 9        | dterm_notch_hz           | U16 | 2     |                          | 0                     | LPF_MAX_HZ                   |                                           |
| 11       | dterm_notch_cutoff       | U16 | 2     |                          | 0                     | LPF_MAX_HZ                   |                                           |
| 13       | gyro_soft_notch_hz_2     | U16 | 2     | 0                        | 0                     | LPF_MAX_HZ                   |                                           |
| 15       | gyro_soft_notch_cutoff_2 | U16 | 2     | 0                        | 0                     | LPF_MAX_HZ                   |                                           |
| 17       | dterm_lpf1_type          | U8  | 1     |                          |                       |                              | справочник: TABLE_DTERM_LPF_TYPE          |
| 18       | gyro_hardware_lpf        | U8  | 1     | GYRO_HARDWARE_LPF_NORMAL |                       |                              | справочник: TABLE_GYRO_HARDWARE_LPF       |
| 19       | (value)                  | U8  | 1     |                          |                       |                              | УСТАРЕЛО: gyro_32khz_hardware_lpf         |
| 20       | gyro_lpf1_static_hz      | U16 | 2     | 250                      | 0                     | LPF_MAX_HZ                   |                                           |
| 22       | gyro_lpf2_static_hz      | U16 | 2     | 500                      | 0                     | LPF_MAX_HZ                   |                                           |
| 24       | gyro_lpf1_type           | U8  | 1     | FILTER_PT1               |                       |                              | справочник: TABLE_GYRO_LPF_TYPE           |
| 25       | gyro_lpf2_type           | U8  | 1     | FILTER_PT1               |                       |                              | справочник: TABLE_GYRO_LPF_TYPE           |
| 26       | dterm_lpf2_static_hz     | U16 | 2     |                          | 0                     | LPF_MAX_HZ                   |                                           |
| 28       | dterm_lpf2_type          | U8  | 1     |                          |                       |                              | справочник: TABLE_DTERM_LPF_TYPE          |
| 29       | gyro_lpf1_dyn_min_hz     | U16 | 2     | 250                      | 0                     | DYN_LPF_MAX_HZ               |                                           |
| 31       | gyro_lpf1_dyn_max_hz     | U16 | 2     | 500                      | 0                     | DYN_LPF_MAX_HZ               |                                           |
| 33       | dterm_lpf1_dyn_min_hz    | U16 | 2     |                          | 0                     | DYN_LPF_MAX_HZ               |                                           |
| 35       | dterm_lpf1_dyn_max_hz    | U16 | 2     |                          | 0                     | DYN_LPF_MAX_HZ               |                                           |
| 37       | (value)                  | U8  | 1     |                          |                       |                              | УСТАРЕЛО 1.43: dyn_notch_range            |
| 38       | (value)                  | U8  | 1     |                          |                       |                              | УСТАРЕЛО 1.44: dyn_notch_width_percent    |
| 39       | dyn_notch_q              | U16 | 2     | 300                      | DYN_NOTCH_Q_MIN       | DYN_NOTCH_Q_MAX              |                                           |
| 41       | dyn_notch_min_hz         | U16 | 2     | 100                      | DYN_NOTCH_MIN_HZ_MIN  | DYN_NOTCH_MIN_HZ_MAX         |                                           |
| 43       | rpm_filter_harmonics     | U8  | 1     | 3                        | 0                     | RPM_FILTER_HARMONICS_MAX     |                                           |
| 44       | rpm_filter_min_hz        | U8  | 1     | 100                      | RPM_FILTER_MIN_HZ_MIN | RPM_FILTER_MIN_HZ_MAX        |                                           |
| 45       | dyn_notch_max_hz         | U16 | 2     | 600                      | DYN_NOTCH_MAX_HZ_MIN  | DYN_NOTCH_MAX_HZ_MAX         |                                           |
| 47       | dterm_lpf1_dyn_expo      | U8  | 1     |                          | 0                     | DTERM_LPF1_DYN_EXPO_MAX      |                                           |
| 48       | dyn_notch_count          | U8  | 1     | 3                        | 0                     | DYN_NOTCH_COUNT_MAX          |                                           |
| 49       | rpm_filter_fade_range_hz | U16 | 2     | 50                       | 0                     | RPM_FILTER_FADE_RANGE_HZ_MAX |                                           |
| 51       | rpm_filter_q             | U16 | 2     | 500                      | RPM_FILTER_Q_MIN      | RPM_FILTER_Q_MAX             |                                           |
| 53       | rpm_filter_weights[]     | U8  | 1     |                          |                       |                              | повторяется ×3 (RPM_FILTER_HARMONICS_MAX) |

### MSP_SET_FILTER_CONFIG — 93 — к FC {#msp_set_filter_config--93--to-fc}

_Задать конфигурацию фильтров_

| Смещение | Поле                     | Тип | Байты | По умолчанию             | Мин                   | Макс                     | Примечания                                                       |
| -------- | ------------------------ | --- | ----- | ------------------------ | --------------------- | ------------------------ | ---------------------------------------------------------------- |
| 0        | gyro_lpf1_static_hz      | U8  | 1     | 250                      | 0                     | LPF_MAX_HZ               |                                                                  |
| 1        | dterm_lpf1_static_hz     | U16 | 2     |                          | 0                     | LPF_MAX_HZ               |                                                                  |
| 3        | yaw_lowpass_hz           | U16 | 2     |                          | 0                     | YAW_LOWPASS_HZ_MAX       |                                                                  |
| 5        | gyro_soft_notch_hz_1     | U16 | 2     | 0                        | 0                     | LPF_MAX_HZ               |                                                                  |
| 7        | gyro_soft_notch_cutoff_1 | U16 | 2     | 0                        | 0                     | LPF_MAX_HZ               |                                                                  |
| 9        | dterm_notch_hz           | U16 | 2     |                          | 0                     | LPF_MAX_HZ               |                                                                  |
| 11       | dterm_notch_cutoff       | U16 | 2     |                          | 0                     | LPF_MAX_HZ               |                                                                  |
| 13       | gyro_soft_notch_hz_2     | U16 | 2     | 0                        | 0                     | LPF_MAX_HZ               |                                                                  |
| 15       | gyro_soft_notch_cutoff_2 | U16 | 2     | 0                        | 0                     | LPF_MAX_HZ               |                                                                  |
| 17       | dterm_lpf1_type          | U8  | 1     |                          |                       |                          | справочник: TABLE_DTERM_LPF_TYPE                                 |
| 18       | gyro_hardware_lpf        | U8  | 1     | GYRO_HARDWARE_LPF_NORMAL |                       |                          | справочник: TABLE_GYRO_HARDWARE_LPF                              |
| 19       | (read)                   | U8  | 1     |                          |                       |                          | УСТАРЕЛО: gyro_32khz_hardware_lpf                                |
| 20       | gyro_lpf1_static_hz      | U16 | 2     | 250                      | 0                     | LPF_MAX_HZ               |                                                                  |
| 22       | gyro_lpf2_static_hz      | U16 | 2     | 500                      | 0                     | LPF_MAX_HZ               |                                                                  |
| 24       | gyro_lpf1_type           | U8  | 1     | FILTER_PT1               |                       |                          | справочник: TABLE_GYRO_LPF_TYPE                                  |
| 25       | gyro_lpf2_type           | U8  | 1     | FILTER_PT1               |                       |                          | справочник: TABLE_GYRO_LPF_TYPE                                  |
| 26       | dterm_lpf2_static_hz     | U16 | 2     |                          | 0                     | LPF_MAX_HZ               |                                                                  |
| 28       | dterm_lpf2_type          | U8  | 1     |                          |                       |                          | справочник: TABLE_DTERM_LPF_TYPE                                 |
| 29       | gyro_lpf1_dyn_min_hz     | U16 | 2     | 250                      | 0                     | DYN_LPF_MAX_HZ           |                                                                  |
| 31       | gyro_lpf1_dyn_max_hz     | U16 | 2     | 500                      | 0                     | DYN_LPF_MAX_HZ           |                                                                  |
| 33       | dterm_lpf1_dyn_min_hz    | U16 | 2     |                          | 0                     | DYN_LPF_MAX_HZ           |                                                                  |
| 35       | dterm_lpf1_dyn_max_hz    | U16 | 2     |                          | 0                     | DYN_LPF_MAX_HZ           |                                                                  |
| 37       | (read)                   | U8  | 1     |                          |                       |                          | УСТАРЕЛО 1.43: dyn_notch_range                                   |
| 38       | (read)                   | U8  | 1     |                          |                       |                          | УСТАРЕЛО 1.44: dyn_notch_width_percent                           |
| 39       | dyn_notch_q              | U16 | 2     | 300                      | DYN_NOTCH_Q_MIN       | DYN_NOTCH_Q_MAX          |                                                                  |
| 41       | dyn_notch_min_hz         | U16 | 2     | 100                      | DYN_NOTCH_MIN_HZ_MIN  | DYN_NOTCH_MIN_HZ_MAX     |                                                                  |
| 43       | rpm_filter_harmonics     | U8  | 1     | 3                        | 0                     | RPM_FILTER_HARMONICS_MAX |                                                                  |
| 44       | rpm_filter_min_hz        | U8  | 1     | 100                      | RPM_FILTER_MIN_HZ_MIN | RPM_FILTER_MIN_HZ_MAX    |                                                                  |
| 45       | dyn_notch_max_hz         | U16 | 2     | 600                      | DYN_NOTCH_MAX_HZ_MIN  | DYN_NOTCH_MAX_HZ_MAX     |                                                                  |
| 47       | dterm_lpf1_dyn_expo      | U8  | 1     |                          | 0                     | DTERM_LPF1_DYN_EXPO_MAX  |                                                                  |
| 48       | (read)                   | U8  | 1     |                          |                       |                          | устарело/игнорируется                                            |
| 49       | (read)                   | U16 | 2     |                          |                       |                          |                                                                  |
| 51       | (read)                   | U16 | 2     |                          |                       |                          |                                                                  |
| 53       | (read)                   | U8  | 1     |                          |                       |                          | повторяется ×3 (RPM_FILTER_HARMONICS_MAX); устарело/игнорируется |

### MSP_PID_ADVANCED — 94 — от FC {#msp_pid_advanced--94--from-fc}

_Получить расширенные настройки PID_

| Смещение | Поле                       | Тип | Байты | По умолчанию | Мин                            | Макс                           | Примечания                                              |
| -------- | -------------------------- | --- | ----- | ------------ | ------------------------------ | ------------------------------ | ------------------------------------------------------- |
| 0        | (value)                    | U16 | 2     |              |                                |                                | устарело/заполнение                                     |
| 2        | (value)                    | U16 | 2     |              |                                |                                | устарело/заполнение                                     |
| 4        | (value)                    | U16 | 2     |              |                                |                                | было pidProfile.yaw_p_limit                             |
| 6        | (value)                    | U8  | 1     |              |                                |                                | зарезервировано                                         |
| 7        | (value)                    | U8  | 1     |              |                                |                                | было vbatPidCompensation                                |
| 8        | feedforward_transition     | U8  | 1     |              | 0                              | FEEDFORWARD_TRANSITION_MAX     |                                                         |
| 9        | (value)                    | U8  | 1     |              |                                |                                | было low byte of currentPidProfile->dtermSetpointWeight |
| 10       | (value)                    | U8  | 1     |              |                                |                                | зарезервировано                                         |
| 11       | (value)                    | U8  | 1     |              |                                |                                | зарезервировано                                         |
| 12       | (value)                    | U8  | 1     |              |                                |                                | зарезервировано                                         |
| 13       | rateAccelLimit             | U16 | 2     |              | 0                              | RATE_ACCEL_LIMIT_MAX           |                                                         |
| 15       | yawRateAccelLimit          | U16 | 2     |              | 0                              | RATE_ACCEL_LIMIT_MAX           |                                                         |
| 17       | angle_limit                | U8  | 1     |              | ANGLE_LIMIT_MIN                | ANGLE_LIMIT_MAX                |                                                         |
| 18       | (value)                    | U8  | 1     |              |                                |                                | было pidProfile.levelSensitivity                        |
| 19       | (value)                    | U16 | 2     |              |                                |                                | было currentPidProfile->itermThrottleThreshold          |
| 21       | anti_gravity_gain          | U16 | 2     |              | ANTI_GRAVITY_GAIN_OFF          | ANTI_GRAVITY_GAIN_MAX          |                                                         |
| 23       | (value)                    | U16 | 2     |              |                                |                                | было currentPidProfile->dtermSetpointWeight             |
| 25       | iterm_rotation             | U8  | 1     |              |                                |                                | справочник: TABLE_OFF_ON                                |
| 26       | (value)                    | U8  | 1     |              |                                |                                | было currentPidProfile->smart_feedforward               |
| 27       | iterm_relax                | U8  | 1     |              |                                |                                | справочник: TABLE_ITERM_RELAX                           |
| 28       | iterm_relax_type           | U8  | 1     |              |                                |                                | справочник: TABLE_ITERM_RELAX_TYPE                      |
| 29       | (value)                    | U8  | 1     |              |                                |                                | было abs_control_gain                                   |
| 30       | throttle_boost             | U8  | 1     |              | 0                              | THROTTLE_BOOST_MAX             |                                                         |
| 31       | acro_trainer_angle_limit   | U8  | 1     |              | ACRO_TRAINER_ANGLE_LIMIT_MIN   | ACRO_TRAINER_ANGLE_LIMIT_MAX   |                                                         |
| 32       | F                          | U16 | 2     |              |                                |                                |                                                         |
| 34       | F                          | U16 | 2     |              |                                |                                |                                                         |
| 36       | F                          | U16 | 2     |              |                                |                                |                                                         |
| 38       | (value)                    | U8  | 1     |              |                                |                                | было currentPidProfile->antiGravityMode                 |
| 39       | d_max[]                    | U8  | 1     |              |                                |                                |                                                         |
| 40       | d_max[]                    | U8  | 1     |              |                                |                                |                                                         |
| 41       | d_max[]                    | U8  | 1     |              |                                |                                |                                                         |
| 42       | d_max_gain                 | U8  | 1     |              | 0                              | D_MAX_GAIN_MAX                 |                                                         |
| 43       | d_max_advance              | U8  | 1     |              | 0                              | D_MAX_ADVANCE_MAX              |                                                         |
| 44       | (value)                    | U8  | 1     |              |                                |                                | было use_integrated_yaw                                 |
| 45       | (value)                    | U8  | 1     |              |                                |                                | было integrated_yaw_relax                               |
| 46       | iterm_relax_cutoff         | U8  | 1     |              | ITERM_RELAX_CUTOFF_MIN         | ITERM_RELAX_CUTOFF_MAX         |                                                         |
| 47       | motor_output_limit         | U8  | 1     |              | MOTOR_OUTPUT_LIMIT_PERCENT_MIN | MOTOR_OUTPUT_LIMIT_PERCENT_MAX |                                                         |
| 48       | auto_profile_cell_count    | U8  | 1     |              | AUTO_PROFILE_CELL_COUNT_CHANGE | MAX_AUTO_DETECT_CELL_COUNT     |                                                         |
| 49       | dyn_idle_min_rpm           | U8  | 1     |              | 0                              | DYN_IDLE_MIN_RPM_MAX           |                                                         |
| 50       | feedforward_averaging      | U8  | 1     |              |                                |                                | справочник: TABLE_FEEDFORWARD_AVERAGING                 |
| 51       | feedforward_smooth_factor  | U8  | 1     |              | 0                              | FEEDFORWARD_SMOOTH_FACTOR_MAX  |                                                         |
| 52       | feedforward_boost          | U8  | 1     |              | 0                              | FEEDFORWARD_BOOST_MAX          |                                                         |
| 53       | feedforward_max_rate_limit | U8  | 1     |              | 0                              | FEEDFORWARD_MAX_RATE_LIMIT_MAX |                                                         |
| 54       | feedforward_jitter_factor  | U8  | 1     |              | 0                              | FEEDFORWARD_JITTER_FACTOR_MAX  |                                                         |
| 55       | vbat_sag_compensation      | U8  | 1     |              | 0                              | VBAT_SAG_COMPENSATION_MAX      |                                                         |
| 56       | thrustLinearization        | U8  | 1     |              | 0                              | THRUST_LINEARIZATION_MAX       |                                                         |
| 57       | tpa_mode                   | U8  | 1     |              |                                |                                | справочник: TABLE_TPA_MODE                              |
| 58       | tpa_rate                   | U8  | 1     |              | 0                              | TPA_MAX                        |                                                         |
| 59       | tpa_breakpoint             | U16 | 2     |              | PWM_RANGE_MIN                  | PWM_RANGE_MAX                  | было currentControlRateProfile->tpa_breakpoint          |

### MSP_SET_PID_ADVANCED — 95 — к FC {#msp_set_pid_advanced--95--to-fc}

_Задать расширенные настройки PID_

| Смещение | Поле                       | Тип | Байты | По умолчанию | Мин                            | Макс                           | Примечания                                              |
| -------- | -------------------------- | --- | ----- | ------------ | ------------------------------ | ------------------------------ | ------------------------------------------------------- |
| 0        | (read)                     | U16 | 2     |              |                                |                                |                                                         |
| 2        | (read)                     | U16 | 2     |              |                                |                                |                                                         |
| 4        | (read)                     | U16 | 2     |              |                                |                                | было pidProfile.yaw_p_limit                             |
| 6        | (read)                     | U8  | 1     |              |                                |                                | зарезервировано                                         |
| 7        | (read)                     | U8  | 1     |              |                                |                                | было vbatPidCompensation                                |
| 8        | feedforward_transition     | U8  | 1     |              | 0                              | FEEDFORWARD_TRANSITION_MAX     |                                                         |
| 9        | (read)                     | U8  | 1     |              |                                |                                | было low byte of currentPidProfile->dtermSetpointWeight |
| 10       | (read)                     | U8  | 1     |              |                                |                                | зарезервировано                                         |
| 11       | (read)                     | U8  | 1     |              |                                |                                | зарезервировано                                         |
| 12       | (read)                     | U8  | 1     |              |                                |                                | зарезервировано                                         |
| 13       | rateAccelLimit             | U16 | 2     |              | 0                              | RATE_ACCEL_LIMIT_MAX           |                                                         |
| 15       | yawRateAccelLimit          | U16 | 2     |              | 0                              | RATE_ACCEL_LIMIT_MAX           |                                                         |
| 17       | angle_limit                | U8  | 1     |              | ANGLE_LIMIT_MIN                | ANGLE_LIMIT_MAX                |                                                         |
| 18       | (read)                     | U8  | 1     |              |                                |                                | было pidProfile.levelSensitivity                        |
| 19       | (read)                     | U16 | 2     |              |                                |                                | было currentPidProfile->itermThrottleThreshold          |
| 21       | anti_gravity_gain          | U16 | 2     |              | ANTI_GRAVITY_GAIN_OFF          | ANTI_GRAVITY_GAIN_MAX          |                                                         |
| 23       | (read)                     | U16 | 2     |              |                                |                                | было currentPidProfile->dtermSetpointWeight             |
| 25       | (read)                     | U8  | 1     |              |                                |                                | устарело/игнорируется                                   |
| 26       | (read)                     | U8  | 1     |              |                                |                                | было currentPidProfile->smart_feedforward               |
| 27       | iterm_relax                | U8  | 1     |              |                                |                                | справочник: TABLE_ITERM_RELAX                           |
| 28       | iterm_relax_type           | U8  | 1     |              |                                |                                | справочник: TABLE_ITERM_RELAX_TYPE                      |
| 29       | (read)                     | U8  | 1     |              |                                |                                | было abs_control_gain                                   |
| 30       | throttle_boost             | U8  | 1     |              | 0                              | THROTTLE_BOOST_MAX             |                                                         |
| 31       | acro_trainer_angle_limit   | U8  | 1     |              | ACRO_TRAINER_ANGLE_LIMIT_MIN   | ACRO_TRAINER_ANGLE_LIMIT_MAX   |                                                         |
| 32       | (read)                     | U16 | 2     |              |                                |                                |                                                         |
| 34       | (read)                     | U16 | 2     |              |                                |                                |                                                         |
| 36       | (read)                     | U16 | 2     |              |                                |                                |                                                         |
| 38       | (read)                     | U8  | 1     |              |                                |                                | было currentPidProfile->antiGravityMode                 |
| 39       | d_max[]                    | U8  | 1     |              |                                |                                |                                                         |
| 40       | d_max[]                    | U8  | 1     |              |                                |                                |                                                         |
| 41       | d_max[]                    | U8  | 1     |              |                                |                                |                                                         |
| 42       | d_max_gain                 | U8  | 1     |              | 0                              | D_MAX_GAIN_MAX                 |                                                         |
| 43       | d_max_advance              | U8  | 1     |              | 0                              | D_MAX_ADVANCE_MAX              |                                                         |
| 44       | (read)                     | U8  | 1     |              |                                |                                | было use_integrated_yaw                                 |
| 45       | (read)                     | U8  | 1     |              |                                |                                | было integrated_yaw_relax                               |
| 46       | iterm_relax_cutoff         | U8  | 1     |              | ITERM_RELAX_CUTOFF_MIN         | ITERM_RELAX_CUTOFF_MAX         |                                                         |
| 47       | motor_output_limit         | U8  | 1     |              | MOTOR_OUTPUT_LIMIT_PERCENT_MIN | MOTOR_OUTPUT_LIMIT_PERCENT_MAX |                                                         |
| 48       | auto_profile_cell_count    | S8  | 1     |              | AUTO_PROFILE_CELL_COUNT_CHANGE | MAX_AUTO_DETECT_CELL_COUNT     |                                                         |
| 49       | dyn_idle_min_rpm           | U8  | 1     |              | 0                              | DYN_IDLE_MIN_RPM_MAX           |                                                         |
| 50       | (read)                     | U8  | 1     |              |                                |                                | устарело/игнорируется                                   |
| 51       | feedforward_smooth_factor  | U8  | 1     |              | 0                              | FEEDFORWARD_SMOOTH_FACTOR_MAX  |                                                         |
| 52       | feedforward_boost          | U8  | 1     |              | 0                              | FEEDFORWARD_BOOST_MAX          |                                                         |
| 53       | feedforward_max_rate_limit | U8  | 1     |              | 0                              | FEEDFORWARD_MAX_RATE_LIMIT_MAX |                                                         |
| 54       | feedforward_jitter_factor  | U8  | 1     |              | 0                              | FEEDFORWARD_JITTER_FACTOR_MAX  |                                                         |
| 55       | vbat_sag_compensation      | U8  | 1     |              | 0                              | VBAT_SAG_COMPENSATION_MAX      |                                                         |
| 56       | thrustLinearization        | U8  | 1     |              | 0                              | THRUST_LINEARIZATION_MAX       |                                                         |
| 57       | tpa_mode                   | U8  | 1     |              |                                |                                | справочник: TABLE_TPA_MODE                              |
| 58       | tpa_rate                   | U8  | 1     |              | 0                              | TPA_MAX                        |                                                         |
| 59       | tpa_breakpoint             | U16 | 2     |              | PWM_RANGE_MIN                  | PWM_RANGE_MAX                  |                                                         |

### MSP_SENSOR_CONFIG — 96 — от FC {#msp_sensor_config--96--from-fc}

_Получить конфигурацию датчиков_

| Смещение | Поле                 | Тип | Байты | По умолчанию        | Мин | Макс | Примечания                                                           |
| -------- | -------------------- | --- | ----- | ------------------- | --- | ---- | -------------------------------------------------------------------- |
| 0        | acc_hardware         | U8  | 1     |                     |     |      | справочник: TABLE_ACC_HARDWARE                                       |
| 1        | baro_hardware        | U8  | 1     | DEFAULT_BARO_DEVICE |     |      | справочник: TABLE_BARO_HARDWARE                                      |
| 2        | mag_hardware         | U8  | 1     | MAG_DEFAULT         |     |      | справочник: TABLE_MAG_HARDWARE                                       |
| 3        | rangefinder_hardware | U8  | 1     | RANGEFINDER_NONE    |     |      | справочник: TABLE_RANGEFINDER_HARDWARE; no RANGEFINDER_DEFAULT value |
| 4        | opticalflow_hardware | U8  | 1     | OPTICALFLOW_NONE    |     |      | справочник: TABLE_OPTICALFLOW_HARDWARE                               |
| 5        | pitot_hardware       | U8  | 1     | PITOT_NONE          |     |      | справочник: TABLE_PITOT_HARDWARE                                     |

### MSP_SET_SENSOR_CONFIG — 97 — к FC {#msp_set_sensor_config--97--to-fc}

_Задать конфигурацию датчиков_

| Смещение | Поле                 | Тип | Байты | По умолчанию        | Мин | Макс | Примечания                             |
| -------- | -------------------- | --- | ----- | ------------------- | --- | ---- | -------------------------------------- |
| 0        | acc_hardware         | U8  | 1     |                     |     |      | справочник: TABLE_ACC_HARDWARE         |
| 1        | baro_hardware        | U8  | 1     | DEFAULT_BARO_DEVICE |     |      | справочник: TABLE_BARO_HARDWARE        |
| 2        | mag_hardware         | U8  | 1     | MAG_DEFAULT         |     |      | справочник: TABLE_MAG_HARDWARE         |
| 3        | rangefinder_hardware | U8  | 1     | RANGEFINDER_NONE    |     |      | справочник: TABLE_RANGEFINDER_HARDWARE |
| 4        | opticalflow_hardware | U8  | 1     | OPTICALFLOW_NONE    |     |      | справочник: TABLE_OPTICALFLOW_HARDWARE |
| 5        | pitot_hardware       | U8  | 1     | PITOT_NONE          |     |      | справочник: TABLE_PITOT_HARDWARE       |

### MSP_CAMERA_CONTROL — 98 — оба {#msp_camera_control--98--both}

_Управление камерой_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания            |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | --------------------- |
| 0        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |

### MSP_SET_ARMING_DISABLED — 99 — к FC {#msp_set_arming_disabled--99--to-fc}

_Включение/отключение армирования_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания            |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | --------------------- |
| 0        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |
| 1        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |

### MSP_STATUS — 101 — от FC {#msp_status--101--from-fc}

_Время цикла, errors_count, наличие датчика, активация режима и номер текущей настройки_

| Смещение | Поле            | Тип   | Байты | По умолчанию | Мин | Макс | Примечания                               |
| -------- | --------------- | ----- | ----- | ------------ | --- | ---- | ---------------------------------------- |
| 0        | (value)         | U16   | 2     |              |     |      |                                          |
| 2        | (value)         | U16   | 2     |              |     |      |                                          |
| 4        | (value)         | U16   | 2     |              |     |      |                                          |
| 6        | (variable data) | bytes | ?     |              |     |      | безусловная часть флагов, первые 32 бита |
| ?        | (value)         | U8    | 1     |              |     |      |                                          |
| ?        | (value)         | U16   | 2     |              |     |      |                                          |
| ?        | (value)         | U8    | 1     |              |     |      |                                          |
| ?        | (value)         | U8    | 1     |              |     |      |                                          |
| ?        | (value)         | U16   | 2     |              |     |      | время цикла гироскопа                    |
| ?        | (value)         | U8    | 1     |              |     |      |                                          |
| ?        | (variable data) | bytes | ?     |              |     |      | данные переменной длины                  |
| ?        | (value)         | U8    | 1     |              |     |      |                                          |
| ?        | (value)         | U32   | 4     |              |     |      |                                          |
| ?        | (value)         | U8    | 1     |              |     |      |                                          |
| ?        | (value)         | U16   | 2     |              |     |      |                                          |
| ?        | (value)         | U8    | 1     |              |     |      |                                          |
| ?        | (value)         | U8    | 1     |              |     |      |                                          |
| ?        | (value)         | U8    | 1     |              |     |      |                                          |

### MSP_RAW_IMU — 102 — от FC {#msp_raw_imu--102--from-fc}

_9 степеней свободы_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания     |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | -------------- |
| 0        | (value) | U16 | 2     |              |     |      | повторяется ×3 |
| 6        | (value) | U16 | 2     |              |     |      | повторяется ×3 |
| 12       | (value) | U16 | 2     |              |     |      | повторяется ×3 |

### MSP_SERVO — 103 — от FC {#msp_servo--103--from-fc}

_Сервоприводы_

| Смещение | Поле            | Тип   | Байты | По умолчанию | Мин | Макс | Примечания              |
| -------- | --------------- | ----- | ----- | ------------ | --- | ---- | ----------------------- |
| 0        | (variable data) | bytes | ?     |              |     |      | данные переменной длины |

### MSP_MOTOR — 104 — от FC {#msp_motor--104--from-fc}

_Моторы_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания     |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | -------------- |
| 0        | (value) | U16 | 2     |              |     |      | повторяется ×8 |

### MSP_RC — 105 — от FC {#msp_rc--105--from-fc}

_Каналы RC и другое_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                                 |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | -------------------------------------------------------------------------- |
| 0        | (value) | U16 | 2     |              |     |      | повторяется × rxRuntimeState.channelCount (количество во время выполнения) |

### MSP_RAW_GPS — 106 — от FC {#msp_raw_gps--106--from-fc}

_Фикс, число спутников, широта, долгота, высота, скорость, путевой угол_

| Смещение | Поле         | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                                                                                     |
| -------- | ------------ | --- | ----- | ------------ | --- | ---- | ------------------------------------------------------------------------------------------------------------------------------ |
| 0        | (value)      | U8  | 1     |              |     |      |                                                                                                                                |
| 1        | numSat       | U8  | 1     |              |     |      |                                                                                                                                |
| 2        | lat          | U32 | 4     |              |     |      |                                                                                                                                |
| 6        | lon          | U32 | 4     |              |     |      |                                                                                                                                |
| 10       | (value)      | U16 | 2     |              |     |      | alt изменено с 1 м на 0,01 м на LSB с MSP API 1.39 (RTH). Для обратной совместимости в MSP снова компенсируется до 1 м на LSB. |
| 12       | groundSpeed  | U16 | 2     |              |     |      |                                                                                                                                |
| 14       | groundCourse | U16 | 2     |              |     |      |                                                                                                                                |
| 16       | pdop         | U16 | 2     |              |     |      |                                                                                                                                |
| 18       | hdop         | U16 | 2     |              |     |      |                                                                                                                                |
| 20       | vdop         | U16 | 2     |              |     |      |                                                                                                                                |
| 22       | numSatInView | U8  | 1     |              |     |      |                                                                                                                                |

### MSP_COMP_GPS — 107 — от FC {#msp_comp_gps--107--from-fc}

_Расстояние до дома, направление на дом_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                                                       |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ------------------------------------------------------------------------------------------------ |
| 0        | (value) | U16 | 2     |              |     |      |                                                                                                  |
| 2        | (value) | U16 | 2     |              |     |      | разрешение увеличено в Betaflight 4.4 в 10 раз; это сохраняет обратную совместимость для DJI OSD |
| 4        | (value) | U8  | 1     |              |     |      |                                                                                                  |

### MSP_ATTITUDE — 108 — от FC {#msp_attitude--108--from-fc}

_2 угла, 1 курс_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ---------- |
| 0        | roll    | U16 | 2     |              |     |      |            |
| 2        | pitch   | U16 | 2     |              |     |      |            |
| 4        | (value) | U16 | 2     |              |     |      |            |

### MSP_ALTITUDE — 109 — от FC {#msp_altitude--109--from-fc}

_Высота, вариометр_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ---------- |
| 0        | (value) | U32 | 4     |              |     |      |            |
| 4        | (value) | U16 | 2     |              |     |      |            |

### MSP_ANALOG — 110 — от FC {#msp_analog--110--from-fc}

_Vbat, powermetersum, rssi, если доступно на RX_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                 |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ---------------------------------------------------------- |
| 0        | (value) | U8  | 1     |              |     |      |                                                            |
| 1        | (value) | U16 | 2     |              |     |      | миллиампер-часы, потреблённые от батареи                   |
| 3        | (value) | U16 | 2     |              |     |      |                                                            |
| 5        | (value) | U16 | 2     |              |     |      | передавать ток с шагом 0,01 А, диапазон от -320 А до 320 А |
| 7        | (value) | U16 | 2     |              |     |      |                                                            |

### MSP_RC_TUNING — 111 — от FC {#msp_rc_tuning--111--from-fc}

_Параметры: RC rate, rc expo, rollpitch rate, yaw rate, dyn throttle PID_

| Смещение | Поле                   | Тип | Байты | По умолчанию | Мин                                            | Макс                                           | Примечания                                        |
| -------- | ---------------------- | --- | ----- | ------------ | ---------------------------------------------- | ---------------------------------------------- | ------------------------------------------------- |
| 0        | rcRates[]              | U8  | 1     |              |                                                |                                                |                                                   |
| 1        | rcExpo[]               | U8  | 1     |              |                                                |                                                |                                                   |
| 2        | rates[]                | U8  | 1     |              |                                                |                                                | повторяется ×3; R,P,Y see flight_dynamics_index_t |
| 5        | (value)                | U8  | 1     |              |                                                |                                                | было currentControlRateProfile->tpa_rate          |
| 6        | thrMid8                | U8  | 1     |              | 0                                              | CONTROL_RATE_CONFIG_THR_MID_MAX                |                                                   |
| 7        | thrExpo8               | U8  | 1     |              | 0                                              | CONTROL_RATE_CONFIG_THR_EXPO_MAX               |                                                   |
| 8        | (value)                | U16 | 2     |              |                                                |                                                | было currentControlRateProfile->tpa_breakpoint    |
| 10       | rcExpo[]               | U8  | 1     |              |                                                |                                                |                                                   |
| 11       | rcRates[]              | U8  | 1     |              |                                                |                                                |                                                   |
| 12       | rcRates[]              | U8  | 1     |              |                                                |                                                |                                                   |
| 13       | rcExpo[]               | U8  | 1     |              |                                                |                                                |                                                   |
| 14       | throttle_limit_type    | U8  | 1     |              |                                                |                                                | справочник: TABLE_THROTTLE_LIMIT_TYPE             |
| 15       | throttle_limit_percent | U8  | 1     |              | CONTROL_RATE_CONFIG_THROTTLE_LIMIT_PERCENT_MIN | CONTROL_RATE_CONFIG_THROTTLE_LIMIT_PERCENT_MAX |                                                   |
| 16       | rate_limit[]           | U16 | 2     |              |                                                |                                                |                                                   |
| 18       | rate_limit[]           | U16 | 2     |              |                                                |                                                |                                                   |
| 20       | rate_limit[]           | U16 | 2     |              |                                                |                                                |                                                   |
| 22       | rates_type             | U8  | 1     |              |                                                |                                                | справочник: TABLE_RATES_TYPE                      |
| 23       | thrHover8              | U8  | 1     |              | 0                                              | CONTROL_RATE_CONFIG_THR_HOVER_MAX              |                                                   |

### MSP_PID — 112 — от FC {#msp_pid--112--from-fc}

_Коэффициенты P I D (сейчас используются 9)_

| Смещение | Поле | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                    |
| -------- | ---- | --- | ----- | ------------ | --- | ---- | ------------------------------------------------------------- |
| 0        | P    | U8  | 1     |              |     |      | повторяется × PID_ITEM_COUNT (количество во время выполнения) |
| 1        | I    | U8  | 1     |              |     |      | повторяется × PID_ITEM_COUNT (количество во время выполнения) |
| 2        | D    | U8  | 1     |              |     |      | повторяется × PID_ITEM_COUNT (количество во время выполнения) |

### MSP_PIDNAMES — 117 — от FC {#msp_pidnames--117--from-fc}

_Имена PID_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                       |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ------------------------------------------------ |
| 0        | (value) | U8  | 1     |              |     |      | повторяется × n (количество во время выполнения) |

### MSP_SERVO_CONFIGURATIONS — 120 — от FC {#msp_servo_configurations--120--from-fc}

_Все конфигурации сервоприводов_

| Смещение | Поле               | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                          |
| -------- | ------------------ | --- | ----- | ------------ | --- | ---- | ------------------------------------------------------------------- |
| 0        | min                | U16 | 2     |              |     |      | повторяется × MAX_SUPPORTED_SERVOS (количество во время выполнения) |
| 2        | max                | U16 | 2     |              |     |      | повторяется × MAX_SUPPORTED_SERVOS (количество во время выполнения) |
| 4        | middle             | U16 | 2     |              |     |      | повторяется × MAX_SUPPORTED_SERVOS (количество во время выполнения) |
| 6        | rate               | U8  | 1     |              |     |      | повторяется × MAX_SUPPORTED_SERVOS (количество во время выполнения) |
| 7        | forwardFromChannel | U8  | 1     |              |     |      | повторяется × MAX_SUPPORTED_SERVOS (количество во время выполнения) |
| 8        | reversedSources    | U32 | 4     |              |     |      | повторяется × MAX_SUPPORTED_SERVOS (количество во время выполнения) |

### MSP_MOTOR_3D_CONFIG — 124 — от FC {#msp_motor_3d_config--124--from-fc}

_Настройки, необходимые для реверсивных ESC_

| Смещение | Поле            | Тип | Байты | По умолчанию | Мин              | Макс             | Примечания |
| -------- | --------------- | --- | ----- | ------------ | ---------------- | ---------------- | ---------- |
| 0        | deadband3d_low  | U16 | 2     | 1406         | PWM_PULSE_MIN    | PWM_RANGE_MIDDLE |            |
| 2        | deadband3d_high | U16 | 2     | 1514         | PWM_RANGE_MIDDLE | PWM_PULSE_MAX    |            |
| 4        | neutral3d       | U16 | 2     | 1460         | PWM_PULSE_MIN    | PWM_PULSE_MAX    |            |

### MSP_RC_DEADBAND — 125 — от FC {#msp_rc_deadband--125--from-fc}

_Мёртвые зоны для рыскания, высоты, тангажа и крена_

| Смещение | Поле                | Тип | Байты | По умолчанию | Мин                     | Макс                    | Примечания |
| -------- | ------------------- | --- | ----- | ------------ | ----------------------- | ----------------------- | ---------- |
| 0        | deadband            | U8  | 1     | 0            | 0                       | RC_DEADBAND_MAX         |            |
| 1        | yaw_deadband        | U8  | 1     | 0            | 0                       | RC_YAW_DEADBAND_MAX     |            |
| 2        | deadband            | U8  | 1     | 5            | 0                       | POSHOLD_DEADBAND_MAX    |            |
| 3        | deadband3d_throttle | U16 | 2     | 50           | DEADBAND3D_THROTTLE_MIN | DEADBAND3D_THROTTLE_MAX |            |

### MSP_SENSOR_ALIGNMENT — 126 — от FC {#msp_sensor_alignment--126--from-fc}

_Ориентация acc, gyro, mag_

| Смещение | Поле                 | Тип | Байты | По умолчанию         | Мин | Макс | Примечания                                      |
| -------- | -------------------- | --- | ----- | -------------------- | --- | ---- | ----------------------------------------------- |
| 0        | (value)              | U8  | 1     |                      |     |      |                                                 |
| 1        | (value)              | U8  | 1     |                      |     |      | Начиная с 4.0 выравнивание gyro и acc одинаково |
| 2        | mag_alignment        | U8  | 1     | MAG_ALIGN            |     |      | справочник: TABLE_ALIGNMENT                     |
| 3        | (value)              | U8  | 1     |                      |     |      |                                                 |
| 4        | gyro_enabled_bitmask | U8  | 1     | DEFAULT_GYRO_ENABLED |     |      | заменяет gyro_to_use                            |
| 5        | roll                 | U16 | 2     |                      |     |      |                                                 |
| 7        | pitch                | U16 | 2     |                      |     |      |                                                 |
| 9        | yaw                  | U16 | 2     |                      |     |      |                                                 |

### MSP_LED_STRIP_MODECOLOR — 127 — от FC {#msp_led_strip_modecolor--127--from-fc}

_Получить настройки mode_color светодиодной ленты_

| Смещение | Поле                 | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                                           |
| -------- | -------------------- | --- | ----- | ------------ | --- | ---- | ------------------------------------------------------------------------------------ |
| 0        | (value)              | U8  | 1     |              |     |      | повторяется ×6 (LED_MODE_COUNT), шаг 18; повторяется ×6 (LED_DIRECTION_COUNT), шаг 3 |
| 1        | (value)              | U8  | 1     |              |     |      | повторяется ×6 (LED_MODE_COUNT), шаг 18; повторяется ×6 (LED_DIRECTION_COUNT), шаг 3 |
| 2        | color[]              | U8  | 1     |              |     |      | повторяется ×6 (LED_MODE_COUNT), шаг 18; повторяется ×6 (LED_DIRECTION_COUNT), шаг 3 |
| 108      | (value)              | U8  | 1     |              |     |      | повторяется ×11 (LED_SPECIAL_COLOR_COUNT), шаг 3                                     |
| 109      | (value)              | U8  | 1     |              |     |      | повторяется ×11 (LED_SPECIAL_COLOR_COUNT), шаг 3                                     |
| 110      | color[]              | U8  | 1     |              |     |      | повторяется ×11 (LED_SPECIAL_COLOR_COUNT), шаг 3                                     |
| 141      | (value)              | U8  | 1     |              |     |      |                                                                                      |
| 142      | (value)              | U8  | 1     |              |     |      | устарело/заполнение                                                                  |
| 143      | ledstrip_aux_channel | U8  | 1     | THROTTLE     |     |      |                                                                                      |

### MSP_VOLTAGE_METERS — 128 — от FC {#msp_voltage_meters--128--from-fc}

_Напряжение (на метр)_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                           |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ---------------------------------------------------- |
| 0        | (value) | U8  | 1     |              |     |      | повторяется × count (количество во время выполнения) |
| 1        | (value) | U8  | 1     |              |     |      | повторяется × count (количество во время выполнения) |

### MSP_CURRENT_METERS — 129 — от FC {#msp_current_meters--129--from-fc}

_Ток (на метр)_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                                                                                     |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ------------------------------------------------------------------------------------------------------------------------------ |
| 0        | (value) | U8  | 1     |              |     |      | повторяется × count (количество во время выполнения)                                                                           |
| 1        | (value) | U16 | 2     |              |     |      | повторяется × count (количество во время выполнения); milliamp hours drawn from battery                                        |
| 3        | (value) | U16 | 2     |              |     |      | повторяется × count (количество во время выполнения); send amperage in 0.001 A steps (mA). Negative range is truncated to zero |

### MSP_BATTERY_STATE — 130 — от FC {#msp_battery_state--130--from-fc}

_Подключено/отключено, напряжение, потреблённый ток_

| Смещение | Поле            | Тип | Байты | По умолчанию | Мин | Макс  | Примечания                                                 |
| -------- | --------------- | --- | ----- | ------------ | --- | ----- | ---------------------------------------------------------- |
| 0        | (value)         | U8  | 1     |              |     |       | 0 означает, что батарея не обнаружена.                     |
| 1        | batteryCapacity | U16 | 2     |              | 0   | 20000 | в мА·ч                                                     |
| 3        | (value)         | U8  | 1     |              |     |       | с шагом 0,1 В                                              |
| 4        | (value)         | U16 | 2     |              |     |       | миллиампер-часы, потреблённые от батареи                   |
| 6        | (value)         | U16 | 2     |              |     |       | передавать ток с шагом 0,01 А, диапазон от -320 А до 320 А |
| 8        | (value)         | U8  | 1     |              |     |       |                                                            |
| 9        | (value)         | U16 | 2     |              |     |       | с шагом 0,01 В                                             |

### MSP_MOTOR_CONFIG — 131 — от FC {#msp_motor_config--131--from-fc}

_Конфигурация моторов (min/max газа и т. д.)_

| Смещение | Поле           | Тип | Байты | По умолчанию | Мин                  | Макс          | Примечания                       |
| -------- | -------------- | --- | ----- | ------------ | -------------------- | ------------- | -------------------------------- |
| 0        | (value)        | U16 | 2     |              |                      |               | было minthrottle until after 4.5 |
| 2        | maxthrottle    | U16 | 2     | 2000         | PWM_PULSE_MIN        | PWM_PULSE_MAX |                                  |
| 4        | mincommand     | U16 | 2     | 1000         | PWM_PULSE_MIN        | PWM_PULSE_MAX |                                  |
| 6        | (value)        | U8  | 1     |              |                      |               |                                  |
| 7        | motorPoleCount | U8  | 1     | 14           | MOTOR_POLE_COUNT_MIN | UINT8_MAX     |                                  |
| 8        | (value)        | U8  | 1     |              |                      |               |                                  |
| 9        | (value)        | U8  | 1     |              |                      |               | Датчик ESC доступен              |
| 10       | kv             | U16 | 2     | 1960         | 1                    | 40000         |                                  |

### MSP_GPS_CONFIG — 132 — от FC {#msp_gps_config--132--from-fc}

_Конфигурация GPS_

| Смещение | Поле                    | Тип | Байты | По умолчанию      | Мин | Макс | Примечания                      |
| -------- | ----------------------- | --- | ----- | ----------------- | --- | ---- | ------------------------------- |
| 0        | provider                | U8  | 1     | GPS_VIRTUAL       |     |      | справочник: TABLE_GPS_PROVIDER  |
| 1        | sbasMode                | U8  | 1     | SBAS_NONE         |     |      | справочник: TABLE_GPS_SBAS_MODE |
| 2        | autoConfig              | U8  | 1     | GPS_AUTOCONFIG_ON |     |      | справочник: TABLE_OFF_ON        |
| 3        | autoBaud                | U8  | 1     | GPS_AUTOBAUD_OFF  |     |      | справочник: TABLE_OFF_ON        |
| 4        | gps_set_home_point_once | U8  | 1     | 0                 |     |      | справочник: TABLE_OFF_ON        |
| 5        | gps_ublox_use_galileo   | U8  | 1     | 0                 |     |      | справочник: TABLE_OFF_ON        |

### MSP_COMPASS_CONFIG — 133 — от FC {#msp_compass_config--133--from-fc}

_Конфигурация компаса_

| Смещение | Поле            | Тип | Байты | По умолчанию | Мин                      | Макс                    | Примечания |
| -------- | --------------- | --- | ----- | ------------ | ------------------------ | ----------------------- | ---------- |
| 0        | mag_declination | U16 | 2     | 0            | -IMU_MAG_DECLINATION_MAX | IMU_MAG_DECLINATION_MAX |            |

### MSP_ESC_SENSOR_DATA — 134 — от FC {#msp_esc_sensor_data--134--from-fc}

_Дополнительные данные ESC от 32-битных ESC (температура, RPM)_

| Смещение | Поле            | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                     |
| -------- | --------------- | --- | ----- | ------------ | --- | ---- | -------------------------------------------------------------- |
| 0        | (value)         | U8  | 1     |              |     |      |                                                                |
| 1        | temperature     | U8  | 1     |              |     |      | повторяется × getMotorCount() (количество во время выполнения) |
| 2        | rpm             | U16 | 2     |              |     |      | повторяется × getMotorCount() (количество во время выполнения) |
| ?        | (value)         | U8  | 1     |              |     |      |                                                                |
| ?        | telemetryData[] | U8  | 1     |              |     |      | повторяется × getMotorCount() (количество во время выполнения) |
| ?        | (value)         | U16 | 2     |              |     |      | повторяется × getMotorCount() (количество во время выполнения) |

### MSP_GPS_RESCUE — 135 — от FC {#msp_gps_rescue--135--from-fc}

_Угол GPS Rescue, returnAltitude, descentDistance, groundSpeed, sanityChecks и minSats_

| Смещение | Поле                  | Тип | Байты | По умолчанию            | Мин                             | Макс                            | Примечания                                |
| -------- | --------------------- | --- | ----- | ----------------------- | ------------------------------- | ------------------------------- | ----------------------------------------- |
| 0        | maxAngle              | U16 | 2     | 50                      | AUTOPILOT_MAX_ANGLE_MIN         | AUTOPILOT_MAX_ANGLE_MAX         |                                           |
| 2        | returnAltitudeM       | U16 | 2     | 30                      | GPS_RESCUE_RETURN_ALT_MIN_M     | GPS_RESCUE_RETURN_ALT_MAX_M     |                                           |
| 4        | descentDistanceM      | U16 | 2     | 20                      | GPS_RESCUE_DESCENT_DIST_MIN_M   | GPS_RESCUE_DESCENT_DIST_MAX_M   |                                           |
| 6        | groundSpeedCmS        | U16 | 2     | 750                     | 0                               | GPS_RESCUE_GROUND_SPEED_MAX     |                                           |
| 8        | throttleMin           | U16 | 2     | 1100                    | AUTOPILOT_THROTTLE_MIN_MIN      | AUTOPILOT_THROTTLE_MIN_MAX      |                                           |
| 10       | throttleMax           | U16 | 2     | 1900                    | AUTOPILOT_THROTTLE_MAX_MIN      | AUTOPILOT_THROTTLE_MAX_MAX      |                                           |
| 12       | hoverThrottle         | U16 | 2     | 1275                    | 0                               | AUTOPILOT_HOVER_THROTTLE_MAX    |                                           |
| 14       | sanityChecks          | U8  | 1     | RESCUE_SANITY_FS_ONLY   |                                 |                                 | справочник: TABLE_GPS_RESCUE_SANITY_CHECK |
| 15       | minSats               | U8  | 1     | 8                       | GPS_RESCUE_MIN_SATS_MIN         | GPS_RESCUE_MIN_SATS_MAX         |                                           |
| 16       | ascendRate            | U16 | 2     | 750                     | GPS_RESCUE_ASCEND_RATE_MIN      | GPS_RESCUE_ASCEND_RATE_MAX      |                                           |
| 18       | descendRate           | U16 | 2     | 150                     | GPS_RESCUE_DESCEND_RATE_MIN     | GPS_RESCUE_DESCEND_RATE_MAX     |                                           |
| 20       | allowArmingWithoutFix | U8  | 1     | 0                       |                                 |                                 | справочник: TABLE_OFF_ON                  |
| 21       | altitudeMode          | U8  | 1     | GPS_RESCUE_ALT_MODE_MAX |                                 |                                 | справочник: TABLE_GPS_RESCUE_ALT_MODE     |
| 22       | minStartDistM         | U16 | 2     | 15                      | GPS_RESCUE_MIN_START_DIST_MIN_M | GPS_RESCUE_MIN_START_DIST_MAX_M |                                           |
| 24       | initialClimbM         | U16 | 2     | 10                      | 0                               | GPS_RESCUE_INITIAL_CLIMB_MAX_M  |                                           |

### MSP_GPS_RESCUE_PIDS — 136 — от FC {#msp_gps_rescue_pids--136--from-fc}

_throttleP GPS Rescue и PIDS скорости + P рыскания_

| Смещение | Поле      | Тип | Байты | По умолчанию | Мин | Макс                   | Примечания            |
| -------- | --------- | --- | ----- | ------------ | --- | ---------------------- | --------------------- |
| 0        | altitudeP | U16 | 2     | 30           | 0   | AUTOPILOT_PID_GAIN_MAX |                       |
| 2        | altitudeI | U16 | 2     | 30           | 0   | AUTOPILOT_PID_GAIN_MAX |                       |
| 4        | altitudeD | U16 | 2     | 30           | 0   | AUTOPILOT_PID_GAIN_MAX |                       |
| 6        | positionP | U16 | 2     | 30           | 0   | AUTOPILOT_PID_GAIN_MAX |                       |
| 8        | positionI | U16 | 2     | 30           | 0   | AUTOPILOT_PID_GAIN_MAX |                       |
| 10       | positionD | U16 | 2     | 30           | 0   | AUTOPILOT_PID_GAIN_MAX |                       |
| 12       | (value)   | U16 | 2     |              |     |                        | было gps_rescue_yaw_p |

### MSP_VTXTABLE_BAND — 137 — от FC {#msp_vtxtable_band--137--from-fc}

_Данные диапазона/канала таблицы VTX_

| Смещение | Поле     | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                                |
| -------- | -------- | --- | ----- | ------------ | --- | ---- | ------------------------------------------------------------------------- |
| 0        | (value)  | U8  | 1     |              |     |      | номер диапазона (как в запросе)                                           |
| 1        | (value)  | U8  | 1     |              |     |      | длина имени диапазона                                                     |
| 2        | (value)  | U8  | 1     |              |     |      | повторяется × VTX_TABLE_BAND_NAME_LENGTH (количество во время выполнения) |
| ?        | (value)  | U8  | 1     |              |     |      | буква диапазона                                                           |
| ?        | (value)  | U8  | 1     |              |     |      | CUSTOM = 0; FACTORY = 1                                                   |
| ?        | channels | U8  | 1     | 0            |     |      | число следующих частот каналов                                            |
| ?        | (value)  | U16 | 2     |              |     |      | повторяется × vtxTableConfig()->channels (количество во время выполнения) |

### MSP_VTXTABLE_POWERLEVEL — 138 — от FC {#msp_vtxtable_powerlevel--138--from-fc}

_Данные powerLevel таблицы VTX_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                                  |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | --------------------------------------------------------------------------- |
| 0        | (value) | U8  | 1     |              |     |      | номер powerLevel (как в запросе)                                            |
| 1        | (value) | U16 | 2     |              |     |      |                                                                             |
| 3        | (value) | U8  | 1     |              |     |      | длина метки powerLevel                                                      |
| 4        | (value) | U8  | 1     |              |     |      | повторяется × VTX_TABLE_POWER_LABEL_LENGTH (количество во время выполнения) |

### MSP_MOTOR_TELEMETRY — 139 — от FC {#msp_motor_telemetry--139--from-fc}

_Телеметрия по каждому мотору (RPM, статистика пакетов, температура ESC и т. д.)_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                     |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | -------------------------------------------------------------- |
| 0        | (value) | U8  | 1     |              |     |      |                                                                |
| 1        | (value) | U32 | 4     |              |     |      | повторяется × getMotorCount() (количество во время выполнения) |
| 5        | (value) | U16 | 2     |              |     |      | повторяется × getMotorCount() (количество во время выполнения) |
| 7        | (value) | U8  | 1     |              |     |      | повторяется × getMotorCount() (количество во время выполнения) |
| 8        | (value) | U16 | 2     |              |     |      | повторяется × getMotorCount() (количество во время выполнения) |
| 10       | (value) | U16 | 2     |              |     |      | повторяется × getMotorCount() (количество во время выполнения) |
| 12       | (value) | U16 | 2     |              |     |      | повторяется × getMotorCount() (количество во время выполнения) |

### MSP_VALIDATE_SIMPLIFIED_TUNING — 145 — от FC {#msp_validate_simplified_tuning--145--from-fc}

_Возвращает массив true/false, показывающий, какие группы упрощённой настройки соответствуют значениям_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ---------- |
| 0        | (value) | U8  | 1     |              |     |      |            |
| 1        | (value) | U8  | 1     |              |     |      |            |
| 2        | (value) | U8  | 1     |              |     |      |            |

### MSP_UID — 160 — от FC {#msp_uid--160--from-fc}

_Уникальный ID устройства_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ---------- |
| 0        | (value) | U32 | 4     |              |     |      |            |
| 4        | (value) | U32 | 4     |              |     |      |            |
| 8        | (value) | U32 | 4     |              |     |      |            |

### MSP_GPSSVINFO — 164 — от FC {#msp_gpssvinfo--164--from-fc}

_Получить уровень сигнала (только U-Blox)_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                               |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | -------------------------------------------------------- |
| 0        | (value) | U8  | 1     |              |     |      |                                                          |
| 1        | chn     | U8  | 1     |              |     |      | повторяется × GPS_numCh (количество во время выполнения) |
| 2        | svid    | U8  | 1     |              |     |      | повторяется × GPS_numCh (количество во время выполнения) |
| 3        | quality | U8  | 1     |              |     |      | повторяется × GPS_numCh (количество во время выполнения) |
| 4        | cno     | U8  | 1     |              |     |      | повторяется × GPS_numCh (количество во время выполнения) |

### MSP_ATTITUDE_QUATERNION — 167 — от FC {#msp_attitude_quaternion--167--from-fc}

_Компоненты кватерниона ориентации (w, x, y, z)_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ---------- |
| 0        | (value) | U16 | 2     |              |     |      |            |
| 2        | (value) | U16 | 2     |              |     |      |            |
| 4        | (value) | U16 | 2     |              |     |      |            |
| 6        | (value) | U16 | 2     |              |     |      |            |

### MSP_WING — 169 — от FC {#msp_wing--169--from-fc}

_Настройки WING_

| Смещение | Поле                     | Тип | Байты | По умолчанию | Мин                     | Макс                         | Примечания                       |
| -------- | ------------------------ | --- | ----- | ------------ | ----------------------- | ---------------------------- | -------------------------------- |
| 0        | S                        | U8  | 1     |              |                         |                              | повторяется ×3 (XYZ_AXIS_COUNT)  |
| 3        | spa_center[]             | U16 | 2     |              |                         |                              | повторяется ×3 (XYZ_AXIS_COUNT)  |
| 9        | spa_width[]              | U16 | 2     |              |                         |                              | повторяется ×3 (XYZ_AXIS_COUNT)  |
| 15       | spa_mode[]               | U8  | 1     |              |                         |                              | повторяется ×3 (XYZ_AXIS_COUNT)  |
| 18       | tpa_curve_type           | U8  | 1     |              |                         |                              | справочник: TABLE_TPA_CURVE_TYPE |
| 19       | tpa_curve_stall_throttle | U8  | 1     |              | 0                       | TPA_CURVE_STALL_THROTTLE_MAX |                                  |
| 20       | tpa_curve_pid_thr0       | U16 | 2     |              | 0                       | TPA_CURVE_PID_MAX            |                                  |
| 22       | tpa_curve_pid_thr100     | U16 | 2     |              | 0                       | TPA_CURVE_PID_MAX            |                                  |
| 24       | tpa_curve_expo           | U8  | 1     |              | TPA_CURVE_EXPO_MIN      | TPA_CURVE_EXPO_MAX           |                                  |
| 25       | tpa_speed_type           | U8  | 1     |              |                         |                              | справочник: TABLE_TPA_SPEED_TYPE |
| 26       | tpa_speed_basic_delay    | U16 | 2     |              | TPA_SPEED_PARAM_MIN     | UINT16_MAX                   |                                  |
| 28       | tpa_speed_basic_gravity  | U16 | 2     |              | TPA_SPEED_PARAM_MIN     | UINT16_MAX                   |                                  |
| 30       | tpa_speed_adv_prop_pitch | U16 | 2     |              | 0                       | UINT16_MAX                   |                                  |
| 32       | tpa_speed_adv_mass       | U16 | 2     |              | TPA_SPEED_PARAM_MIN     | UINT16_MAX                   |                                  |
| 34       | tpa_speed_adv_drag_k     | U16 | 2     |              | TPA_SPEED_PARAM_MIN     | UINT16_MAX                   |                                  |
| 36       | tpa_speed_adv_thrust     | U16 | 2     |              | TPA_SPEED_PARAM_MIN     | UINT16_MAX                   |                                  |
| 38       | tpa_speed_max_voltage    | U16 | 2     |              | 0                       | UINT16_MAX                   |                                  |
| 40       | tpa_speed_pitch_offset   | U16 | 2     |              | INT16_MIN               | INT16_MAX                    |                                  |
| 42       | yaw_type                 | U8  | 1     |              |                         |                              | справочник: TABLE_YAW_TYPE       |
| 43       | angle_pitch_offset       | U16 | 2     |              | -ANGLE_PITCH_OFFSET_MAX | ANGLE_PITCH_OFFSET_MAX       |                                  |
| 45       | speed_curve_vref         | U8  | 1     |              | 1                       | 85                           |                                  |
| 46       | speed_curve_power        | U8  | 1     |              | 5                       | 30                           |                                  |
| 47       | speed_curve_min          | U16 | 2     |              | 5                       | 99                           |                                  |
| 49       | speed_curve_max          | U16 | 2     |              | 100                     | 1000                         |                                  |

### MSP_PITOT — 170 — от FC {#msp_pitot--170--from-fc}

_Данные трубки Пито_

| Смещение | Поле         | Тип | Байты | По умолчанию | Мин | Макс | Примечания |
| -------- | ------------ | --- | ----- | ------------ | --- | ---- | ---------- |
| 0        | airspeed     | U32 | 4     |              |     |      |            |
| 4        | diffPressure | U32 | 4     |              |     |      |            |

### MSP_COPY_PROFILE — 183 — к FC {#msp_copy_profile--183--to-fc}

_Копирование настроек между профилями_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | ----------------------------------------- |
| 0        | (read) | U8  | 1     |              |     |      | 0 = профиль PID, 1 = профиль control rate |
| 1        | (read) | U8  | 1     |              |     |      | устарело/игнорируется                     |
| 2        | (read) | U8  | 1     |              |     |      | устарело/игнорируется                     |

### MSP_BEEPER_CONFIG — 184 — от FC {#msp_beeper_config--184--from-fc}

_Получить конфигурацию бипера_

| Смещение | Поле                | Тип | Байты | По умолчанию                   | Мин               | Макс              | Примечания |
| -------- | ------------------- | --- | ----- | ------------------------------ | ----------------- | ----------------- | ---------- |
| 0        | beeper_off_flags    | U32 | 4     | DEFAULT_BEEPER_OFF_FLAGS       |                   |                   |            |
| 4        | dshotBeaconTone     | U8  | 1     | 1                              | DSHOT_CMD_BEACON1 | DSHOT_CMD_BEACON5 |            |
| 5        | dshotBeaconOffFlags | U32 | 4     | DEFAULT_DSHOT_BEACON_OFF_FLAGS |                   |                   |            |

### MSP_SET_BEEPER_CONFIG — 185 — к FC {#msp_set_beeper_config--185--to-fc}

_Задать конфигурацию бипера_

| Смещение | Поле                | Тип | Байты | По умолчанию                   | Мин               | Макс              | Примечания |
| -------- | ------------------- | --- | ----- | ------------------------------ | ----------------- | ----------------- | ---------- |
| 0        | beeper_off_flags    | U32 | 4     | DEFAULT_BEEPER_OFF_FLAGS       |                   |                   |            |
| 4        | dshotBeaconTone     | U8  | 1     | 1                              | DSHOT_CMD_BEACON1 | DSHOT_CMD_BEACON5 |            |
| 5        | dshotBeaconOffFlags | U32 | 4     | DEFAULT_DSHOT_BEACON_OFF_FLAGS |                   |                   |            |

### MSP_SET_TX_INFO — 186 — к FC {#msp_set_tx_info--186--to-fc}

_Задать информацию времени выполнения из lua-скриптов TX_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания            |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | --------------------- |
| 0        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |

### MSP_TX_INFO — 187 — от FC {#msp_tx_info--187--from-fc}

_Получить информацию времени выполнения для lua-скриптов TX_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ---------- |
| 0        | (value) | U8  | 1     |              |     |      |            |
| 1        | (value) | U8  | 1     |              |     |      |            |

### MSP_SET_OSD_CANVAS — 188 — к FC {#msp_set_osd_canvas--188--to-fc}

_Задать размер холста OSD COLSxROWS_

| Смещение | Поле        | Тип | Байты | По умолчанию | Мин | Макс                | Примечания |
| -------- | ----------- | --- | ----- | ------------ | --- | ------------------- | ---------- |
| 0        | canvas_cols | U8  | 1     | 53           | 0   | OSD_CANVAS_COLS_MAX |            |
| 1        | canvas_rows | U8  | 1     | 20           | 0   | OSD_CANVAS_ROWS_MAX |            |

### MSP_OSD_CANVAS — 189 — от FC {#msp_osd_canvas--189--from-fc}

_Получить размер холста OSD COLSxROWS_

| Смещение | Поле        | Тип | Байты | По умолчанию | Мин | Макс                | Примечания |
| -------- | ----------- | --- | ----- | ------------ | --- | ------------------- | ---------- |
| 0        | canvas_cols | U8  | 1     | 53           | 0   | OSD_CANVAS_COLS_MAX |            |
| 1        | canvas_rows | U8  | 1     | 20           | 0   | OSD_CANVAS_ROWS_MAX |            |

### MSP_SET_RAW_RC — 200 — к FC {#msp_set_raw_rc--200--to-fc}

_8 каналов RC_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                  |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | ----------------------------------------------------------- |
| 0        | (read) | U16 | 2     |              |     |      | повторяется × channelCount (количество во время выполнения) |

### MSP_SET_RAW_GPS — 201 — к FC {#msp_set_raw_gps--201--to-fc}

_Фикс, число спутников, широта, долгота, высота, скорость_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                                                                               |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | ------------------------------------------------------------------------------------------------------------------------ |
| 0        | (read) | U8  | 1     |              |     |      | устарело/игнорируется                                                                                                    |
| 1        | (read) | U8  | 1     |              |     |      | устарело/игнорируется                                                                                                    |
| 2        | (read) | U32 | 4     |              |     |      |                                                                                                                          |
| 6        | (read) | U32 | 4     |              |     |      |                                                                                                                          |
| 10       | (read) | U16 | 2     |              |     |      | alt изменено с 1 м на 0,01 м на LSB с MSP API 1.39 (RTH). Полученные высоты MSP в 1 м на LSB нужно масштабировать вверх. |
| 12       | (read) | U16 | 2     |              |     |      |                                                                                                                          |

### MSP_SET_PID — 202 — к FC {#msp_set_pid--202--to-fc}

_Коэффициенты P I D (сейчас используются 9)_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                                           |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | ------------------------------------------------------------------------------------ |
| 0        | (read) | U8  | 1     |              |     |      | повторяется × PID_ITEM_COUNT (количество во время выполнения); устарело/игнорируется |
| 1        | (read) | U8  | 1     |              |     |      | повторяется × PID_ITEM_COUNT (количество во время выполнения); устарело/игнорируется |
| 2        | (read) | U8  | 1     |              |     |      | повторяется × PID_ITEM_COUNT (количество во время выполнения); устарело/игнорируется |

### MSP_SET_WING — 203 — к FC {#msp_set_wing--203--to-fc}

_Задать настройки WING_

| Смещение | Поле                     | Тип | Байты | По умолчанию | Мин                     | Макс                         | Примечания                       |
| -------- | ------------------------ | --- | ----- | ------------ | ----------------------- | ---------------------------- | -------------------------------- |
| 0        | (read)                   | U8  | 1     |              |                         |                              | повторяется ×3 (XYZ_AXIS_COUNT)  |
| 3        | spa_center[]             | U16 | 2     |              |                         |                              | повторяется ×3 (XYZ_AXIS_COUNT)  |
| 9        | spa_width[]              | U16 | 2     |              |                         |                              | повторяется ×3 (XYZ_AXIS_COUNT)  |
| 15       | spa_mode[]               | U8  | 1     |              |                         |                              | повторяется ×3 (XYZ_AXIS_COUNT)  |
| 18       | tpa_curve_type           | U8  | 1     |              |                         |                              | справочник: TABLE_TPA_CURVE_TYPE |
| 19       | tpa_curve_stall_throttle | U8  | 1     |              | 0                       | TPA_CURVE_STALL_THROTTLE_MAX |                                  |
| 20       | tpa_curve_pid_thr0       | U16 | 2     |              | 0                       | TPA_CURVE_PID_MAX            |                                  |
| 22       | tpa_curve_pid_thr100     | U16 | 2     |              | 0                       | TPA_CURVE_PID_MAX            |                                  |
| 24       | tpa_curve_expo           | S8  | 1     |              | TPA_CURVE_EXPO_MIN      | TPA_CURVE_EXPO_MAX           |                                  |
| 25       | tpa_speed_type           | U8  | 1     |              |                         |                              | справочник: TABLE_TPA_SPEED_TYPE |
| 26       | tpa_speed_basic_delay    | U16 | 2     |              | TPA_SPEED_PARAM_MIN     | UINT16_MAX                   |                                  |
| 28       | tpa_speed_basic_gravity  | U16 | 2     |              | TPA_SPEED_PARAM_MIN     | UINT16_MAX                   |                                  |
| 30       | tpa_speed_adv_prop_pitch | U16 | 2     |              | 0                       | UINT16_MAX                   |                                  |
| 32       | tpa_speed_adv_mass       | U16 | 2     |              | TPA_SPEED_PARAM_MIN     | UINT16_MAX                   |                                  |
| 34       | tpa_speed_adv_drag_k     | U16 | 2     |              | TPA_SPEED_PARAM_MIN     | UINT16_MAX                   |                                  |
| 36       | tpa_speed_adv_thrust     | U16 | 2     |              | TPA_SPEED_PARAM_MIN     | UINT16_MAX                   |                                  |
| 38       | tpa_speed_max_voltage    | U16 | 2     |              | 0                       | UINT16_MAX                   |                                  |
| 40       | (read)                   | U16 | 2     |              |                         |                              |                                  |
| 42       | yaw_type                 | U8  | 1     |              |                         |                              | справочник: TABLE_YAW_TYPE       |
| 43       | angle_pitch_offset       | S16 | 2     |              | -ANGLE_PITCH_OFFSET_MAX | ANGLE_PITCH_OFFSET_MAX       |                                  |
| 45       | speed_curve_vref         | U8  | 1     |              | 1                       | 85                           |                                  |
| 46       | speed_curve_power        | U8  | 1     |              | 5                       | 30                           |                                  |
| 47       | speed_curve_min          | U16 | 2     |              | 5                       | 99                           |                                  |
| 49       | speed_curve_max          | U16 | 2     |              | 100                     | 1000                         |                                  |

### MSP_SET_RC_TUNING — 204 — к FC {#msp_set_rc_tuning--204--to-fc}

_Параметры: RC rate, rc expo, rollpitch rate, yaw rate, dyn throttle PID, yaw expo_

| Смещение | Поле                   | Тип | Байты | По умолчанию | Мин                                            | Макс                                           | Примечания                             |
| -------- | ---------------------- | --- | ----- | ------------ | ---------------------------------------------- | ---------------------------------------------- | -------------------------------------- |
| 0        | (read)                 | U8  | 1     |              |                                                |                                                |                                        |
| 1        | (read)                 | U8  | 1     |              |                                                |                                                |                                        |
| 2        | rates[]                | U8  | 1     |              |                                                |                                                | повторяется ×3                         |
| 5        | (read)                 | U8  | 1     |              |                                                |                                                | tpa_rate перенесён в профиль PID       |
| 6        | thrMid8                | U8  | 1     |              | 0                                              | CONTROL_RATE_CONFIG_THR_MID_MAX                |                                        |
| 7        | thrExpo8               | U8  | 1     |              | 0                                              | CONTROL_RATE_CONFIG_THR_EXPO_MAX               |                                        |
| 8        | (read)                 | U16 | 2     |              |                                                |                                                | tpa_breakpoint перенесён в профиль PID |
| 10       | rcExpo[]               | U8  | 1     |              |                                                |                                                |                                        |
| 11       | rcRates[]              | U8  | 1     |              |                                                |                                                |                                        |
| 12       | rcRates[]              | U8  | 1     |              |                                                |                                                |                                        |
| 13       | rcExpo[]               | U8  | 1     |              |                                                |                                                |                                        |
| 14       | throttle_limit_type    | U8  | 1     |              |                                                |                                                | справочник: TABLE_THROTTLE_LIMIT_TYPE  |
| 15       | throttle_limit_percent | U8  | 1     |              | CONTROL_RATE_CONFIG_THROTTLE_LIMIT_PERCENT_MIN | CONTROL_RATE_CONFIG_THROTTLE_LIMIT_PERCENT_MAX |                                        |
| 16       | rate_limit[]           | U16 | 2     |              |                                                |                                                |                                        |
| 18       | rate_limit[]           | U16 | 2     |              |                                                |                                                |                                        |
| 20       | rate_limit[]           | U16 | 2     |              |                                                |                                                |                                        |
| 22       | rates_type             | U8  | 1     |              |                                                |                                                | справочник: TABLE_RATES_TYPE           |
| 23       | thrHover8              | U8  | 1     |              | 0                                              | CONTROL_RATE_CONFIG_THR_HOVER_MAX              |                                        |

### MSP_RESET_CONF — 208 — к FC {#msp_reset_conf--208--to-fc}

_Без параметров — сброс настроек_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ---------- |
| 0        | (value) | U8  | 1     |              |     |      |            |

### MSP_SELECT_SETTING — 210 — к FC {#msp_select_setting--210--to-fc}

_Выбор номера настройки (0-2)_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания            |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | --------------------- |
| 0        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |

### MSP_SET_SERVO_CONFIGURATION — 212 — к FC {#msp_set_servo_configuration--212--to-fc}

_Настройки сервоприводов_

| Смещение | Поле               | Тип | Байты | По умолчанию | Мин | Макс | Примечания            |
| -------- | ------------------ | --- | ----- | ------------ | --- | ---- | --------------------- |
| 0        | (read)             | U8  | 1     |              |     |      | устарело/игнорируется |
| 1        | (read)             | U16 | 2     |              |     |      |                       |
| 3        | (read)             | U16 | 2     |              |     |      |                       |
| 5        | (read)             | U16 | 2     |              |     |      |                       |
| 7        | (read)             | U8  | 1     |              |     |      | устарело/игнорируется |
| 8        | forwardFromChannel | U8  | 1     |              |     |      |                       |
| 9        | reversedSources    | U32 | 4     |              |     |      |                       |

### MSP_SET_MOTOR — 214 — к FC {#msp_set_motor--214--to-fc}

_Функция PropBalance_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                     |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | -------------------------------------------------------------- |
| 0        | (read) | U16 | 2     |              |     |      | повторяется × getMotorCount() (количество во время выполнения) |

### MSP_SET_MOTOR_3D_CONFIG — 217 — к FC {#msp_set_motor_3d_config--217--to-fc}

_Настройки, необходимые для реверсивных ESC_

| Смещение | Поле            | Тип | Байты | По умолчанию | Мин              | Макс             | Примечания |
| -------- | --------------- | --- | ----- | ------------ | ---------------- | ---------------- | ---------- |
| 0        | deadband3d_low  | U16 | 2     | 1406         | PWM_PULSE_MIN    | PWM_RANGE_MIDDLE |            |
| 2        | deadband3d_high | U16 | 2     | 1514         | PWM_RANGE_MIDDLE | PWM_PULSE_MAX    |            |
| 4        | neutral3d       | U16 | 2     | 1460         | PWM_PULSE_MIN    | PWM_PULSE_MAX    |            |

### MSP_SET_RC_DEADBAND — 218 — к FC {#msp_set_rc_deadband--218--to-fc}

_Мёртвые зоны для рыскания, высоты, тангажа и крена_

| Смещение | Поле                | Тип | Байты | По умолчанию | Мин                     | Макс                    | Примечания |
| -------- | ------------------- | --- | ----- | ------------ | ----------------------- | ----------------------- | ---------- |
| 0        | deadband            | U8  | 1     | 0            | 0                       | RC_DEADBAND_MAX         |            |
| 1        | yaw_deadband        | U8  | 1     | 0            | 0                       | RC_YAW_DEADBAND_MAX     |            |
| 2        | deadband            | U8  | 1     | 5            | 0                       | POSHOLD_DEADBAND_MAX    |            |
| 3        | deadband3d_throttle | U16 | 2     | 50           | DEADBAND3D_THROTTLE_MIN | DEADBAND3D_THROTTLE_MAX |            |

### MSP_SET_SENSOR_ALIGNMENT — 220 — к FC {#msp_set_sensor_alignment--220--to-fc}

_Задать ориентацию acc, gyro, mag_

| Смещение | Поле                 | Тип | Байты | По умолчанию         | Мин | Макс | Примечания                       |
| -------- | -------------------- | --- | ----- | -------------------- | --- | ---- | -------------------------------- |
| 0        | (read)               | U8  | 1     |                      |     |      | устарело/игнорируется            |
| 1        | (read)               | U8  | 1     |                      |     |      | отбрасывает устаревшее acc_align |
| 2        | mag_alignment        | U8  | 1     | MAG_ALIGN            |     |      | справочник: TABLE_ALIGNMENT      |
| 3        | gyro_enabled_bitmask | U8  | 1     | DEFAULT_GYRO_ENABLED |     |      |                                  |
| 4        | (read)               | S16 | 2     |                      |     |      |                                  |
| 6        | (read)               | S16 | 2     |                      |     |      |                                  |
| 8        | (read)               | S16 | 2     |                      |     |      |                                  |

### MSP_SET_LED_STRIP_MODECOLOR — 221 — к FC {#msp_set_led_strip_modecolor--221--to-fc}

_Задать настройки mode_color светодиодной ленты_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания            |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | --------------------- |
| 0        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |
| 1        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |
| 2        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |

### MSP_SET_MOTOR_CONFIG — 222 — к FC {#msp_set_motor_config--222--to-fc}

_Конфигурация моторов (min/max газа и т. д.)_

| Смещение | Поле           | Тип | Байты | По умолчанию | Мин                  | Макс          | Примечания                 |
| -------- | -------------- | --- | ----- | ------------ | -------------------- | ------------- | -------------------------- |
| 0        | (read)         | U16 | 2     |              |                      |               | minthrottle устарело в 4.6 |
| 2        | maxthrottle    | U16 | 2     | 2000         | PWM_PULSE_MIN        | PWM_PULSE_MAX |                            |
| 4        | mincommand     | U16 | 2     | 1000         | PWM_PULSE_MIN        | PWM_PULSE_MAX |                            |
| 6        | motorPoleCount | U8  | 1     | 14           | MOTOR_POLE_COUNT_MIN | UINT8_MAX     |                            |
| 7        | (read)         | U8  | 1     |              |                      |               | устарело/игнорируется      |
| 8        | kv             | U16 | 2     | 1960         | 1                    | 40000         |                            |

### MSP_SET_GPS_CONFIG — 223 — к FC {#msp_set_gps_config--223--to-fc}

_Конфигурация GPS_

| Смещение | Поле     | Тип | Байты | По умолчанию | Мин | Макс | Примечания                      |
| -------- | -------- | --- | ----- | ------------ | --- | ---- | ------------------------------- |
| 0        | provider | U8  | 1     | GPS_VIRTUAL  |     |      | справочник: TABLE_GPS_PROVIDER  |
| 1        | sbasMode | U8  | 1     | SBAS_NONE    |     |      | справочник: TABLE_GPS_SBAS_MODE |
| 2        | (read)   | U8  | 1     |              |     |      | устарело/игнорируется           |
| 3        | (read)   | U8  | 1     |              |     |      | устарело/игнорируется           |
| 4        | (read)   | U8  | 1     |              |     |      | устарело/игнорируется           |
| 5        | (read)   | U8  | 1     |              |     |      | устарело/игнорируется           |

### MSP_SET_COMPASS_CONFIG — 224 — к FC {#msp_set_compass_config--224--to-fc}

_Конфигурация компаса_

| Смещение | Поле            | Тип | Байты | По умолчанию | Мин                      | Макс                    | Примечания |
| -------- | --------------- | --- | ----- | ------------ | ------------------------ | ----------------------- | ---------- |
| 0        | mag_declination | S16 | 2     | 0            | -IMU_MAG_DECLINATION_MAX | IMU_MAG_DECLINATION_MAX |            |

### MSP_SET_GPS_RESCUE — 225 — к FC {#msp_set_gps_rescue--225--to-fc}

_Задать параметры GPS Rescue_

| Смещение | Поле             | Тип | Байты | По умолчанию            | Мин                             | Макс                            | Примечания                                |
| -------- | ---------------- | --- | ----- | ----------------------- | ------------------------------- | ------------------------------- | ----------------------------------------- |
| 0        | maxAngle         | U16 | 2     | 50                      | AUTOPILOT_MAX_ANGLE_MIN         | AUTOPILOT_MAX_ANGLE_MAX         |                                           |
| 2        | returnAltitudeM  | U16 | 2     | 30                      | GPS_RESCUE_RETURN_ALT_MIN_M     | GPS_RESCUE_RETURN_ALT_MAX_M     |                                           |
| 4        | descentDistanceM | U16 | 2     | 20                      | GPS_RESCUE_DESCENT_DIST_MIN_M   | GPS_RESCUE_DESCENT_DIST_MAX_M   | 0 делает RESCUE_DESCENT недостижимым      |
| 6        | groundSpeedCmS   | U16 | 2     | 750                     | 0                               | GPS_RESCUE_GROUND_SPEED_MAX     |                                           |
| 8        | throttleMin      | U16 | 2     | 1100                    | AUTOPILOT_THROTTLE_MIN_MIN      | AUTOPILOT_THROTTLE_MIN_MAX      |                                           |
| 10       | throttleMax      | U16 | 2     | 1900                    | AUTOPILOT_THROTTLE_MAX_MIN      | AUTOPILOT_THROTTLE_MAX_MAX      |                                           |
| 12       | hoverThrottle    | U16 | 2     | 1275                    | 0                               | AUTOPILOT_HOVER_THROTTLE_MAX    |                                           |
| 14       | sanityChecks     | U8  | 1     | RESCUE_SANITY_FS_ONLY   |                                 |                                 | справочник: TABLE_GPS_RESCUE_SANITY_CHECK |
| 15       | minSats          | U8  | 1     | 8                       | GPS_RESCUE_MIN_SATS_MIN         | GPS_RESCUE_MIN_SATS_MAX         |                                           |
| 16       | ascendRate       | U16 | 2     | 750                     | GPS_RESCUE_ASCEND_RATE_MIN      | GPS_RESCUE_ASCEND_RATE_MAX      |                                           |
| 18       | descendRate      | U16 | 2     | 150                     | GPS_RESCUE_DESCEND_RATE_MIN     | GPS_RESCUE_DESCEND_RATE_MAX     |                                           |
| 20       | (read)           | U8  | 1     |                         |                                 |                                 | устарело/игнорируется                     |
| 21       | altitudeMode     | U8  | 1     | GPS_RESCUE_ALT_MODE_MAX |                                 |                                 | справочник: TABLE_GPS_RESCUE_ALT_MODE     |
| 22       | minStartDistM    | U16 | 2     | 15                      | GPS_RESCUE_MIN_START_DIST_MIN_M | GPS_RESCUE_MIN_START_DIST_MAX_M |                                           |
| 24       | initialClimbM    | U16 | 2     | 10                      | 0                               | GPS_RESCUE_INITIAL_CLIMB_MAX_M  |                                           |

### MSP_SET_GPS_RESCUE_PIDS — 226 — к FC {#msp_set_gps_rescue_pids--226--to-fc}

_Задать значения PID GPS Rescue_

| Смещение | Поле      | Тип | Байты | По умолчанию | Мин | Макс                   | Примечания            |
| -------- | --------- | --- | ----- | ------------ | --- | ---------------------- | --------------------- |
| 0        | altitudeP | U16 | 2     | 30           | 0   | AUTOPILOT_PID_GAIN_MAX |                       |
| 2        | altitudeI | U16 | 2     | 30           | 0   | AUTOPILOT_PID_GAIN_MAX |                       |
| 4        | altitudeD | U16 | 2     | 30           | 0   | AUTOPILOT_PID_GAIN_MAX |                       |
| 6        | positionP | U16 | 2     | 30           | 0   | AUTOPILOT_PID_GAIN_MAX |                       |
| 8        | positionI | U16 | 2     | 30           | 0   | AUTOPILOT_PID_GAIN_MAX |                       |
| 10       | positionD | U16 | 2     | 30           | 0   | AUTOPILOT_PID_GAIN_MAX |                       |
| 12       | (read)    | U16 | 2     |              |     |                        | было gps_rescue_yaw_p |

### MSP_SET_VTXTABLE_BAND — 227 — к FC {#msp_set_vtxtable_band--227--to-fc}

_Задать данные диапазона/канала vtxTable_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                                           |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | ------------------------------------------------------------------------------------ |
| 0        | (read) | U8  | 1     |              |     |      | устарело/игнорируется                                                                |
| 1        | (read) | U8  | 1     |              |     |      | устарело/игнорируется                                                                |
| 2        | (read) | U8  | 1     |              |     |      | повторяется × bandNameLength (количество во время выполнения); устарело/игнорируется |
| ?        | (read) | U8  | 1     |              |     |      | устарело/игнорируется                                                                |
| ?        | (read) | U8  | 1     |              |     |      | устарело/игнорируется                                                                |
| ?        | (read) | U8  | 1     |              |     |      | устарело/игнорируется                                                                |
| ?        | (read) | U16 | 2     |              |     |      | повторяется × channelCount (количество во время выполнения)                          |

### MSP_SET_VTXTABLE_POWERLEVEL — 228 — к FC {#msp_set_vtxtable_powerlevel--228--to-fc}

_Задать данные powerLevel vtxTable_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                                                  |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | ------------------------------------------------------------------------------------------- |
| 0        | (read) | U8  | 1     |              |     |      | устарело/игнорируется                                                                       |
| 1        | (read) | U16 | 2     |              |     |      |                                                                                             |
| 3        | (read) | U8  | 1     |              |     |      | устарело/игнорируется                                                                       |
| 4        | (read) | U8  | 1     |              |     |      | повторяется × powerLevelLabelLength (количество во время выполнения); устарело/игнорируется |

### MSP_MODE_RANGES_EXTRA — 238 — от FC {#msp_mode_ranges_extra--238--from-fc}

_Дополнительные данные диапазонов режимов_

| Смещение | Поле        | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                                                                                |
| -------- | ----------- | --- | ----- | ------------ | --- | ---- | ------------------------------------------------------------------------------------------------------------------------- |
| 0        | (value)     | U8  | 1     |              |     |      | в начале число элементов массива EXTRAs                                                                                   |
| 1        | permanentId | U8  | 1     |              |     |      | повторяется ×20 (MAX_MODE_ACTIVATION_CONDITION_COUNT), шаг 3; each element is aligned with MODE_RANGES by the permanentId |
| 2        | modeLogic   | U8  | 1     |              |     |      | повторяется ×20 (MAX_MODE_ACTIVATION_CONDITION_COUNT), шаг 3                                                              |
| 3        | permanentId | U8  | 1     |              |     |      | повторяется ×20 (MAX_MODE_ACTIVATION_CONDITION_COUNT), шаг 3                                                              |

### MSP_SET_ACC_TRIM — 239 — к FC {#msp_set_acc_trim--239--to-fc}

_Задать значения триммера угла акселерометра_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | ---------- |
| 0        | (read) | S16 | 2     |              |     |      |            |
| 2        | (read) | S16 | 2     |              |     |      |            |

### MSP_ACC_TRIM — 240 — от FC {#msp_acc_trim--240--from-fc}

_Получить значения триммера угла акселерометра_

| Смещение | Поле  | Тип | Байты | По умолчанию | Мин | Макс | Примечания |
| -------- | ----- | --- | ----- | ------------ | --- | ---- | ---------- |
| 0        | pitch | U16 | 2     |              |     |      |            |
| 2        | roll  | U16 | 2     |              |     |      |            |

### MSP_SERVO_MIX_RULES — 241 — от FC {#msp_servo_mix_rules--241--from-fc}

_Получить конфигурацию сервомикшера_

| Смещение | Поле          | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                     |
| -------- | ------------- | --- | ----- | ------------ | --- | ---- | -------------------------------------------------------------- |
| 0        | targetChannel | U8  | 1     |              |     |      | повторяется × MAX_SERVO_RULES (количество во время выполнения) |
| 1        | inputSource   | U8  | 1     |              |     |      | повторяется × MAX_SERVO_RULES (количество во время выполнения) |
| 2        | rate          | U8  | 1     |              |     |      | повторяется × MAX_SERVO_RULES (количество во время выполнения) |
| 3        | speed         | U8  | 1     |              |     |      | повторяется × MAX_SERVO_RULES (количество во время выполнения) |
| 4        | min           | U8  | 1     |              |     |      | повторяется × MAX_SERVO_RULES (количество во время выполнения) |
| 5        | max           | U8  | 1     |              |     |      | повторяется × MAX_SERVO_RULES (количество во время выполнения) |
| 6        | box           | U8  | 1     |              |     |      | повторяется × MAX_SERVO_RULES (количество во время выполнения) |

### MSP_SET_SERVO_MIX_RULE — 242 — к FC {#msp_set_servo_mix_rule--242--to-fc}

_Задать конфигурацию сервомикшера_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания            |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | --------------------- |
| 0        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |
| 1        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |
| 2        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |
| 3        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |
| 4        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |
| 5        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |
| 6        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |
| 7        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |

### MSP_SET_RTC — 246 — к FC {#msp_set_rtc--246--to-fc}

_Задать часы RTC_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | ---------- |
| 0        | (read) | U32 | 4     |              |     |      |            |
| 4        | (read) | U16 | 2     |              |     |      |            |

### MSP_RTC — 247 — от FC {#msp_rtc--247--from-fc}

_Получить часы RTC_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ---------- |
| 0        | year    | U16 | 2     |              |     |      |            |
| 2        | month   | U8  | 1     |              |     |      |            |
| 3        | day     | U8  | 1     |              |     |      |            |
| 4        | hours   | U8  | 1     |              |     |      |            |
| 5        | minutes | U8  | 1     |              |     |      |            |
| 6        | seconds | U8  | 1     |              |     |      |            |
| 7        | millis  | U16 | 2     |              |     |      |            |

### MSP_SET_BOARD_INFO — 248 — к FC {#msp_set_board_info--248--to-fc}

_Задать информацию о плате_

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания            |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | --------------------- |
| 0        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |
| 1        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |

### MSP_DEBUG — 254 — от FC {#msp_debug--254--from-fc}

_debug1, debug2, debug3, debug4_

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                                                |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ----------------------------------------------------------------------------------------- |
| 0        | (value) | U16 | 2     |              |     |      | повторяется ×8 (DEBUG16_VALUE_COUNT); 4 variables are here for general monitoring purpose |

### MSP2_COMMON_SERIAL_CONFIG — 0x1009 — от FC {#msp2_common_serial_config--0x1009--from-fc}

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                                            |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ------------------------------------------------------------------------------------- |
| 0        | (value) | U8  | 1     |              |     |      |                                                                                       |
| 1        | (value) | U8  | 1     |              |     |      | повторяется × SERIAL_PORT_COUNT (количество во время выполнения)                      |
| 2        | (value) | U32 | 4     |              |     |      | повторяется × SERIAL_PORT_COUNT (количество во время выполнения); устарело/заполнение |

### MSP2_SENSOR_GPS — 0x1f03 — к FC {#msp2_sensor_gps--0x1f03--to-fc}

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                             |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | ---------------------------------------------------------------------- |
| 0        | (read) | U8  | 1     |              |     |      | экземпляр                                                              |
| 1        | (read) | U16 | 2     |              |     |      | gps_week                                                               |
| 3        | (read) | U32 | 4     |              |     |      | ms_tow                                                                 |
| 7        | (read) | U8  | 1     |              |     |      | fix_type                                                               |
| 8        | (read) | U8  | 1     |              |     |      | satellites_in_view                                                     |
| 9        | (read) | U16 | 2     |              |     |      | horizontal_pos_accuracy — преобразовать см в мм                        |
| 11       | (read) | U16 | 2     |              |     |      | vertical_pos_accuracy — преобразовать см в мм                          |
| 13       | (read) | U16 | 2     |              |     |      | horizontal_vel_accuracy — преобразовать см в мм                        |
| 15       | (read) | U16 | 2     |              |     |      | hdop в 4.4 и ранее, pdop в 4.5 и новее                                 |
| 17       | (read) | U32 | 4     |              |     |      |                                                                        |
| 21       | (read) | U32 | 4     |              |     |      |                                                                        |
| 25       | (read) | U32 | 4     |              |     |      | alt                                                                    |
| 29       | (read) | U32 | 4     |              |     |      | ned_vel_north                                                          |
| 33       | (read) | U32 | 4     |              |     |      | ned_vel_east                                                           |
| 37       | (read) | U32 | 4     |              |     |      | ned_vel_down                                                           |
| 41       | (read) | U16 | 2     |              |     |      | входящее значение ожидается в сантиградусах, выходное — в дециградусах |
| 43       | (read) | U16 | 2     |              |     |      | true_yaw                                                               |
| 45       | (read) | U16 | 2     |              |     |      | год                                                                    |
| 47       | (read) | U8  | 1     |              |     |      | месяц                                                                  |
| 48       | (read) | U8  | 1     |              |     |      | день                                                                   |
| 49       | (read) | U8  | 1     |              |     |      | час                                                                    |
| 50       | (read) | U8  | 1     |              |     |      | мин                                                                    |
| 51       | (read) | U8  | 1     |              |     |      | с                                                                      |

### MSP2_MOTOR_OUTPUT_REORDERING — 0x3001 — от FC {#msp2_motor_output_reordering--0x3001--from-fc}

| Смещение | Поле                    | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                          |
| -------- | ----------------------- | --- | ----- | ------------ | --- | ---- | ------------------------------------------------------------------- |
| 0        | (value)                 | U8  | 1     |              |     |      |                                                                     |
| 1        | motorOutputReordering[] | U8  | 1     |              |     |      | повторяется × MAX_SUPPORTED_MOTORS (количество во время выполнения) |

### MSP2_SET_MOTOR_OUTPUT_REORDERING — 0x3002 — к FC {#msp2_set_motor_output_reordering--0x3002--to-fc}

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                                                 |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | ------------------------------------------------------------------------------------------ |
| 0        | (read) | U8  | 1     |              |     |      | устарело/игнорируется                                                                      |
| 1        | (read) | U8  | 1     |              |     |      | повторяется × MAX_SUPPORTED_MOTORS (количество во время выполнения); устарело/игнорируется |

### MSP2_SEND_DSHOT_COMMAND — 0x3003 — к FC {#msp2_send_dshot_command--0x3003--to-fc}

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                                         |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | ---------------------------------------------------------------------------------- |
| 0        | (read) | U8  | 1     |              |     |      | устарело/игнорируется                                                              |
| 1        | (read) | U8  | 1     |              |     |      | устарело/игнорируется                                                              |
| 2        | (read) | U8  | 1     |              |     |      | устарело/игнорируется                                                              |
| 3        | (read) | U8  | 1     |              |     |      | повторяется × commandCount (количество во время выполнения); устарело/игнорируется |

### MSP2_GET_OSD_WARNINGS — 0x3005 — от FC {#msp2_get_osd_warnings--0x3005--from-fc}

_возвращает текст активного предупреждающего сообщения OSD_

| Смещение | Поле     | Тип | Байты | По умолчанию | Мин | Макс | Примечания                |
| -------- | -------- | --- | ----- | ------------ | --- | ---- | ------------------------- |
| 0        | (value)  | U8  | 1     |              |     |      | см. displayPortSeverity_e |
| 1        | (string) | str | ?     |              |     |      | строковые данные          |

### MSP2_GET_TEXT — 0x3006 — от FC {#msp2_get_text--0x3006--from-fc}

| Смещение | Поле     | Тип | Байты | По умолчанию | Мин | Макс | Примечания       |
| -------- | -------- | --- | ----- | ------------ | --- | ---- | ---------------- |
| 0        | (value)  | U8  | 1     |              |     |      |                  |
| 1        | (string) | str | ?     |              |     |      | строковые данные |

### MSP2_SET_TEXT — 0x3007 — к FC {#msp2_set_text--0x3007--to-fc}

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания            |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | --------------------- |
| 0        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |
| 1        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |

### MSP2_GET_LED_STRIP_CONFIG_VALUES — 0x3008 — от FC {#msp2_get_led_strip_config_values--0x3008--from-fc}

| Смещение | Поле                   | Тип | Байты | По умолчанию                 | Мин                        | Макс                       | Примечания |
| -------- | ---------------------- | --- | ----- | ---------------------------- | -------------------------- | -------------------------- | ---------- |
| 0        | ledstrip_brightness    | U8  | 1     | LED_STRIP_DEFAULT_BRIGHTNESS | LED_STRIP_BRIGHTNESS_MIN   | LED_STRIP_BRIGHTNESS_MAX   |            |
| 1        | ledstrip_rainbow_delta | U16 | 2     | 0                            | 0                          | HSV_HUE_MAX                |            |
| 3        | ledstrip_rainbow_freq  | U16 | 2     | 120                          | LED_STRIP_RAINBOW_FREQ_MIN | LED_STRIP_RAINBOW_FREQ_MAX |            |

### MSP2_SET_LED_STRIP_CONFIG_VALUES — 0x3009 — к FC {#msp2_set_led_strip_config_values--0x3009--to-fc}

| Смещение | Поле                   | Тип | Байты | По умолчанию                 | Мин                        | Макс                       | Примечания |
| -------- | ---------------------- | --- | ----- | ---------------------------- | -------------------------- | -------------------------- | ---------- |
| 0        | ledstrip_brightness    | U8  | 1     | LED_STRIP_DEFAULT_BRIGHTNESS | LED_STRIP_BRIGHTNESS_MIN   | LED_STRIP_BRIGHTNESS_MAX   |            |
| 1        | ledstrip_rainbow_delta | U16 | 2     | 0                            | 0                          | HSV_HUE_MAX                |            |
| 3        | ledstrip_rainbow_freq  | U16 | 2     | 120                          | LED_STRIP_RAINBOW_FREQ_MIN | LED_STRIP_RAINBOW_FREQ_MAX |            |

### MSP2_SENSOR_CONFIG_ACTIVE — 0x300a — от FC {#msp2_sensor_config_active--0x300a--from-fc}

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ---------- |
| 0        | (value) | U8  | 1     |              |     |      |            |
| 1        | (value) | U8  | 1     |              |     |      |            |
| 2        | (value) | U8  | 1     |              |     |      |            |
| 3        | (value) | U8  | 1     |              |     |      |            |
| 4        | (value) | U8  | 1     |              |     |      |            |
| 5        | (value) | U8  | 1     |              |     |      |            |
| 6        | (value) | U8  | 1     |              |     |      |            |

### MSP2_MCU_INFO — 0x300c — от FC {#msp2_mcu_info--0x300c--from-fc}

| Смещение | Поле     | Тип | Байты | По умолчанию | Мин | Макс | Примечания       |
| -------- | -------- | --- | ----- | ------------ | --- | ---- | ---------------- |
| 0        | (value)  | U8  | 1     |              |     |      |                  |
| 1        | (string) | str | ?     |              |     |      | строковые данные |

### MSP2_GYRO_SENSOR_ACTIVE — 0x300d — от FC {#msp2_gyro_sensor_active--0x300d--from-fc}

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания                                                |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | --------------------------------------------------------- |
| 0        | (value) | U8  | 1     |              |     |      |                                                           |
| 1        | (value) | U8  | 1     |              |     |      | повторяется × GYRO_COUNT (количество во время выполнения) |

### MSP2_BATTERY_PROFILE — 0x300e — от FC {#msp2_battery_profile--0x300e--from-fc}

| Смещение | Поле                         | Тип | Байты | По умолчанию | Мин                        | Макс                                    | Примечания |
| -------- | ---------------------------- | --- | ----- | ------------ | -------------------------- | --------------------------------------- | ---------- |
| 0        | (value)                      | U8  | 1     |              |                            |                                         |            |
| 1        | vbatmincellvoltage           | U16 | 2     |              | VBAT_CELL_VOTAGE_RANGE_MIN | VBAT_CELL_VOTAGE_RANGE_MAX              |            |
| 3        | vbatmaxcellvoltage           | U16 | 2     |              | VBAT_CELL_VOTAGE_RANGE_MIN | VBAT_CELL_VOTAGE_RANGE_MAX              |            |
| 5        | vbatwarningcellvoltage       | U16 | 2     |              | VBAT_CELL_VOTAGE_RANGE_MIN | VBAT_CELL_VOTAGE_RANGE_MAX              |            |
| 7        | vbatfullcellvoltage          | U16 | 2     |              | VBAT_CELL_VOTAGE_RANGE_MIN | VBAT_CELL_VOTAGE_RANGE_MAX              |            |
| 9        | batteryCapacity              | U16 | 2     |              | 0                          | 20000                                   |            |
| 11       | forceBatteryCellCount        | U8  | 1     |              | 0                          | BATTERY_FORCE_CELL_COUNT_MAX            |            |
| 12       | consumptionWarningPercentage | U8  | 1     |              | 0                          | BATTERY_CONSUMPTION_WARNING_PERCENT_MAX |            |

### MSP2_SET_BATTERY_PROFILE — 0x300f — к FC {#msp2_set_battery_profile--0x300f--to-fc}

| Смещение | Поле   | Тип | Байты | По умолчанию | Мин | Макс | Примечания            |
| -------- | ------ | --- | ----- | ------------ | --- | ---- | --------------------- |
| 0        | (read) | U8  | 1     |              |     |      | устарело/игнорируется |
| 1        | (read) | U16 | 2     |              |     |      |                       |
| 3        | (read) | U16 | 2     |              |     |      |                       |
| 5        | (read) | U16 | 2     |              |     |      |                       |
| 7        | (read) | U16 | 2     |              |     |      |                       |
| 9        | (read) | U16 | 2     |              |     |      |                       |
| 11       | (read) | U8  | 1     |              |     |      | устарело/игнорируется |
| 12       | (read) | U8  | 1     |              |     |      | устарело/игнорируется |

### MSP2_CLI_SETTING_INFO — 0x3011 — от FC {#msp2_cli_setting_info--0x3011--from-fc}

| Смещение | Поле    | Тип | Байты | По умолчанию | Мин | Макс | Примечания                    |
| -------- | ------- | --- | ----- | ------------ | --- | ---- | ----------------------------- |
| 0        | (value) | U16 | 2     |              |     |      | заполнитель, заполняется ниже |

### MSP2_CLI_COMMAND — 0x3012 — от FC {#msp2_cli_command--0x3012--from-fc}

| Смещение | Поле            | Тип   | Байты | По умолчанию | Мин | Макс | Примечания              |
| -------- | --------------- | ----- | ----- | ------------ | --- | ---- | ----------------------- |
| 0        | (value)         | U16   | 2     |              |     |      | устарело/заполнение     |
| 2        | (value)         | U8    | 1     |              |     |      |                         |
| 3        | (value)         | U16   | 2     |              |     |      | устарело/заполнение     |
| 5        | (value)         | U8    | 1     |              |     |      |                         |
| 6        | cliCmdTotalLen  | U16   | 2     |              |     |      |                         |
| 8        | (value)         | U8    | 1     |              |     |      |                         |
| 9        | (variable data) | bytes | ?     |              |     |      | данные переменной длины |

<!-- MSP_DETAIL_END -->

## Примечания по реализации {#implementation-notes}

- Для каждой `MSP_<NAME>` (чтение) обычно есть соответствующая `MSP_SET_<NAME>` (запись)
- Версия API согласуется через `MSP_API_VERSION` (код 1) при подключении
- Специфичные для Betaflight команды MSP v2 начинаются с `0x3000`; общие для разных прошивок команды — с `0x1000`
- Полную документацию по полезной нагрузке см. в [MSP Extensions](/docs/development/API/MSP-Extensions) и исходном коде прошивки.

## Дополнительная литература {#further-reading}

- [MSP Extensions](/docs/development/API/MSP-Extensions) — подробная документация по полезной нагрузке для отдельных команд
- `src/main/msp/msp.c` — все реализации обработчиков MSP
- `src/main/msp/msp_protocol.h` — определения кодов v1
- `src/main/msp/msp_protocol_v2_betaflight.h` — расширения Betaflight v2
