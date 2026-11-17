# Глоссарий

Единая терминология для всех файлов. При сомнении — смотреть сюда, при новом
термине — добавлять сюда.

## Основные термины

| English                  | Русский                          | Примечание                            |
| ------------------------ | -------------------------------- | ------------------------------------- |
| flight controller (FC)   | полётный контроллер (FC)         |                                       |
| firmware                 | прошивка                         |                                       |
| target                   | таргет                           | не переводить как «цель»              |
| board                    | плата                            |                                       |
| gyro / gyroscope         | гироскоп                         |                                       |
| accelerometer            | акселерометр                     |                                       |
| barometer                | барометр                         |                                       |
| magnetometer / compass   | магнитометр / компас             |                                       |
| PID controller           | ПИД-регулятор                    |                                       |
| PID loop                 | контур ПИД, ПИД-цикл             |                                       |
| P-term / I-term / D-term | P-, I-, D-составляющая           | в формулах — латиница                 |
| feedforward              | feedforward (префид)             | термин прошивки                       |
| rates                    | рейты                            | чувствительность стиков               |
| expo                     | экспонента (expo)                |                                       |
| throttle                 | газ                              |                                       |
| yaw / pitch / roll       | рыскание / тангаж / крен         | в названиях осей можно yaw/pitch/roll |
| motor                    | мотор                            |                                       |
| ESC                      | ESC (регулятор оборотов)         |                                       |
| DShot                    | DShot                            |                                       |
| telemetry                | телеметрия                       |                                       |
| receiver (RX)            | приёмник                         |                                       |
| transmitter / radio      | аппаратура, передатчик           |                                       |
| VTX                      | VTX (видеопередатчик)            |                                       |
| OSD                      | OSD (экранный дисплей)           |                                       |
| FPV                      | FPV                              |                                       |
| blackbox                 | чёрный ящик (blackbox)           |                                       |
| logging / log            | логирование / лог                |                                       |
| feature                  | функция                          |                                       |
| flight mode              | режим полёта                     |                                       |
| failsafe                 | фейлсейф (failsafe)              | как название функции — Failsafe       |
| arming / arm / disarm    | арминг / армить / дизармить      | в тексте также «взвести моторы»       |
| beeper / buzzer          | пищалка / зуммер                 |                                       |
| LED strip                | светодиодная лента               |                                       |
| servo                    | сервопривод                      |                                       |
| gimbal                   | подвес                           |                                       |
| propeller / prop         | пропеллер                        |                                       |
| quadcopter / quad        | квадрокоптер / квад              |                                       |
| drone                    | дрон                             |                                       |
| frame                    | рама                             |                                       |
| stick                    | стик                             |                                       |
| AUX channel              | AUX-канал                        |                                       |
| channel map              | карта каналов                    |                                       |
| binding                  | биндинг (связывание)             |                                       |
| CLI                      | CLI (командная строка)           | `dump`, `diff`, `save` не переводить  |
| preset                   | пресет                           |                                       |
| profile                  | профиль                          |                                       |
| rate profile             | профиль рейтов                   |                                       |
| PID profile              | профиль ПИД                      |                                       |
| battery                  | аккумулятор, батарея             |                                       |
| cell                     | банка (элемент)                  |                                       |
| voltage                  | напряжение                       |                                       |
| current                  | ток                              |                                       |
| sag                      | просадка напряжения              |                                       |
| filter                   | фильтр                           |                                       |
| notch filter             | режекторный фильтр (notch)       |                                       |
| lowpass filter           | фильтр низких частот (lowpass)   |                                       |
| dynamic notch            | динамический notch               |                                       |
| RPM filter               | RPM-фильтр                       |                                       |
| thrust linearization     | линеаризация тяги                |                                       |
| mixer                    | микшер                           |                                       |
| resource                 | ресурс (resource)                |                                       |
| timer                    | таймер                           |                                       |
| interrupt                | прерывание                       |                                       |
| bootloader               | загрузчик (bootloader)           |                                       |
| firmware flasher         | прошивальщик                     |                                       |
| configurator / app       | конфигуратор / приложение        |                                       |
| tab                      | вкладка                          |                                       |
| backup / restore         | резервная копия / восстановление |                                       |
| default                  | значение по умолчанию            |                                       |
| commit                   | коммит                           |                                       |
| pull request             | пул-реквест                      |                                       |
| release notes            | примечания к релизу              |                                       |
| changelog                | список изменений                 |                                       |
| nightly build            | ночная сборка                    |                                       |
| development              | разработка                       |                                       |
| sponsor                  | спонсор                          |                                       |
| contribution             | вклад                            |                                       |
| license                  | лицензия                         |                                       |
| support                  | поддержка                        |                                       |
| troubleshooting          | устранение неполадок             |                                       |
| wiring                   | подключение, распайка            |                                       |
| pinout                   | распиновка                       |                                       |
| solder / soldering       | паять / пайка                    |                                       |
| jumper                   | перемычка, джампер               |                                       |
| pad                      | пад, контактная площадка         |                                       |
| ground (GND)             | земля (GND)                      |                                       |
| power                    | питание                          |                                       |
| voltage regulator (BEC)  | регулятор напряжения (BEC)       |                                       |
| current sensor           | датчик тока                      |                                       |
| airspeed                 | воздушная скорость               |                                       |
| altitude                 | высота                           |                                       |
| heading                  | курс                             |                                       |
| attitude                 | ориентация                       |                                       |
| waypoint                 | путевая точка                    |                                       |
| mission                  | миссия                           |                                       |
| autopilot                | автопилот                        |                                       |
| return to home (RTH)     | возврат домой (RTH)              |                                       |
| maintainer               | мейнтейнер                       | сопровождающий плату или код          |
| windup (I-term windup)   | накопление (windup)              | накопление I-составляющей             |
| desync                   | рассинхронизация                 | сбой синхронизации ESC и мотора       |

## Не переводить (оставлять как есть)

`Betaflight`, `Betaflight App`, `Blackbox Explorer`, `Configurator`, `Support Explorer`,
`Targets`, `CLI`, `MSP`, `OSD`, `VTX`, `ESC`, `DShot`, `CRSF`, `SBUS`, `SmartPort`,
`SPI`, `I2C`, `UART`, `DMA`, `ADC`, `DFU`, `GPS`, `RTH`, `RSSI`, `LQ`, `PID`,
`Acro`, `Angle`, `Horizon`, `Air mode`, `Turtle`, `GPS Rescue`, `Failsafe`,
`Antigravity`, `Feedforward`, `RPM filter`, `Dyn Notch`, `Betaflight Lua`,
`STM32*`, `AT32*`, `RP2350`, `ICM*`, `MPU*`, `BMI*`, `BMP*`, `MSP DisplayPort`,
названия плат и таргетов (`MATEKF405`, `OMNIBUSF7V2` и т.п.),
имена людей и ники, названия видео и каналов.

## Спорные случаи

- `arm switch` — «тумблер армирования».
- `arming` в интерфейсе приложения (`Arming` / `Modes`) — «Арминг».
- `Rates` в приложении — «Рейты», в тексте — «рейты».
- `Yaw`, `Pitch`, `Roll` в названиях осей и графиков — можно оставлять латиницей.
- `Loop time` — «время цикла».
- `Idle` — «холостой ход».
- `Throttle limit` — «ограничение газа».
- `Motor stop` — «остановка моторов».
- `Air mode` — не переводить.
- `Board alignment` — «ориентация платы».
- `Sensor alignment` — «ориентация датчика».
- `Beacon` — «маячок» (функция поиска).
- `Buzzer` — «зуммер».
