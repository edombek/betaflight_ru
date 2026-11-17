# Pinio и PinioBox {#pinio--piniobox}

## Обзор {#overview}

- PINIO — абстракция простой функциональности пинов GPIO (General Purpose I/O), а PINIO BOX — средство привязки боксов (режимов) к PINIO.
- Большинство target собраны с возможностью настроить до четырёх пинов для PINIO, которыми затем можно управлять через PINIO BOX.

## PINIO {#pinio}

Пин MCU можно назначить на `PINIO` командой CLI `resource`.

```
resource PINIO <index> <pinID>
```

Пример `resource` с `PINIO`:

```
[...]
resource PINIO 1 A01
resource PINIO 2 A08
resource PINIO 3 C09
resource PINIO 4 D02
[...]
```

## PINIO CONFIG {#pinio-config}

Конфигурация ввода-вывода каждого пина задаётся переменной CLI `pinio_config` — разделённым запятыми списком/массивом 8-битных значений. Старший бит означает инверсию, а остальные 7 бит задают режим ввода-вывода, как определено в [drivers/pinio.h](https://github.com/betaflight/betaflight/blob/master/src/main/drivers/pinio.h) (в этом PR определён только режим push-pull).

| PINIO CONFIG              | HEX  | DEC |
| ------------------------- | ---- | --: |
| PINIO_CONFIG_OUT_INVERTED | 0x80 | 128 |
| PINIO_CONFIG_MODE_MASK    | 0x7F | 127 |
| PINIO_CONFIG_MODE_OUT_PP  | 0x01 |   1 |

`Note`: значения можно комбинировать

Пример `pinio_config`

```
set pinio_config = 1,129,1,1
```

Задаёт Output-Push-Pull для PINIO #1, #3 и #4 и инвертированный Output-Push-Pull для PINIO #2.

Значение по умолчанию — `1` (Output-Push-Pull).

## PINIO BOX {#pinio-box}

Переменная CLI `pinio_box` — разделённый запятыми список постоянных ID боксов; она связывает боксы с соответствующими PINIO. После связывания состояние активации боксов отражается на связанных PINIO (а затем на пинах). Поскольку у PINIO BOX есть собственная возможность отслеживать состояние активации боксов, он работает независимо от того, для чего предназначены боксы. (Иными словами, PINIO BOX **добавляет** боксам функциональность PINIO.)

Постоянные ID с `40` по `43` — определяемые пользователем боксы, которые активируются и отображаются как USER1–USER4 в списке боксов там, где он есть, например на вкладке Modes конфигуратора.

Пример `pinio_box`

```
set pinio_box = 0, 39, 43, 255
```

С таким назначением PINIO #1–#4 связаны с боксами так.

| `PINIO` | Описание       | Постоянный ID |
| ------- | -------------- | ------------: |
| `1`     | `ARM`          |           `0` |
| `2`     | `VTX PIT MODE` |          `39` |
| `3`     | `USER4`        |          `43` |
| `4`     | `BOXID_NONE`   |         `255` |

Таблица ниже основана на [msp/msp_box.c](https://github.com/betaflight/betaflight/blob/master/src/main/msp/msp_box.c) и содержит постоянные ID боксов (или AUX-режимов).

| Бокс                    | Режим                    |   ID | Примечания |
| ----------------------- | ------------------------ | ---: | ---------- |
| `BOXARM`                | ARM                      |  `0` |
| `BOXANGLE`              | ANGLE                    |  `1` |
| `BOXHORIZON`            | HORIZON                  |  `2` |
| `BOXALTHOLD`            | ALTITUDE HOLD            |  `3` | 2025.12    |
| `BOXANTIGRAVITY`        | ANTI GRAVITY             |  `4` |
| `BOXMAG`                | MAG                      |  `5` |
| `BOXHEADFREE`           | HEADFREE                 |  `6` |
| `BOXHEADADJ`            | HEADADJ                  |  `7` |
| `BOXCAMSTAB`            | CAMSTAB                  |  `8` |
| `BOXCAMTRIG`            | CAMTRIG                  |  `9` | удалён     |
| `BOXGPSHOME`            | GPS HOME                 | `10` | удалён     |
| `BOXPOSHOLD`            | POSITION HOLD            | `11` | 2025.12    |
| `BOXPASSTHRU`           | PASSTHRU                 | `12` |
| `BOXBEEPERON`           | BEEPER                   | `13` |
| `BOXLEDMAX`             | LEDMAX                   | `14` | удалён     |
| `BOXLEDLOW`             | LEDLOW                   | `15` |
| `BOXLLIGHTS`            | LLIGHTS                  | `16` | удалён     |
| `BOXCALIB`              | CALIB                    | `17` |
| `BOXGOV`                | GOVERNOR                 | `18` | удалён     |
| `BOXOSD`                | OSD DISABLE SW           | `19` |
| `BOXTELEMETRY`          | TELEMETRY                | `20` |
| `BOXGTUNE`              | GTUNE                    | `21` | удалён     |
| `BOXRANGEFINDER`        | RANGEFINDER              | `22` | удалён     |
| `BOXSERVO1`             | SERVO1                   | `23` |
| `BOXSERVO2`             | SERVO2                   | `24` |
| `BOXSERVO3`             | SERVO3                   | `25` |
| `BOXBLACKBOX`           | BLACKBOX                 | `26` |
| `BOXFAILSAFE`           | FAILSAFE                 | `27` |
| `BOXAIRMODE`            | AIR MODE                 | `28` |
| `BOX3D`                 | DISABLE / SWITCH 3D      | `29` |
| `BOXFPVANGLEMIX`        | FPV ANGLE MIX            | `30` |
| `BOXBLACKBOXERASE`      | BLACKBOX ERASE (>30s)    | `31` |
| `BOXCAMERA1`            | CAMERA CONTROL 1         | `32` |
| `BOXCAMERA2`            | CAMERA CONTROL 2         | `33` |
| `BOXCAMERA3`            | CAMERA CONTROL 3         | `34` |
| `BOXFLIPOVERAFTERCRASH` | FLIP OVER AFTER CRASH    | `35` |
| `BOXPREARM`             | PREARM                   | `36` |
| `BOXBEEPGPSCOUNT`       | BEEP GPS SATELLITE COUNT | `37` |
| `BOX3DONASWITCH`        | 3D ON A SWITCH           | `38` | удалён     |
| `BOXVTXPITMODE`         | VTX PIT MODE             | `39` |
| `BOXUSER1`              | USER1                    | `40` |
| `BOXUSER2`              | USER2                    | `41` |
| `BOXUSER3`              | USER3                    | `42` |
| `BOXUSER4`              | USER4                    | `43` |
| `BOXPIDAUDIO`           | PID AUDIO                | `44` |
| `BOXPARALYZE`           | PARALYZE                 | `45` |
| `BOXGPSRESCUE`          | GPS RESCUE               | `46` |
| `BOXACROTRAINER`        | ACRO TRAINER             | `47` |
| `BOXVTXCONTROLDISABLE`  | DISABLE VTX CONTROL      | `48` |
| `BOXLAUNCHCONTROL`      | LAUNCH CONTROL           | `49` |
| `BOXMSPOVERRIDE`        | MSP OVERRIDE             | `50` |

`Note`: значение 255 определено как BOXID_NONE — означает, что указанный слот не используется.

## Примеры {#examples}

Это некоторые **общие** примеры.

У некоторых встроенных или внешних устройств/модулей есть выделенный пин/провод для включения/выключения. Это зависит от устройства, но такой пин/провод _необходим_, чтобы функция PINIO работала так, как задумано. На некоторых устройствах этот пин нужно перевести в `HIGH/ON/1` (около 3,3 В), чтобы включить его, на других — в `LOW/OFF/0` (около 0 В), чтобы сделать то же самое. Это действительно зависит от устройства.

### Поиск уже определённых функций PINIO {#find-already-defined-pinio-functions}

Некоторые target полётных контроллеров поставляются с _преднастроенными_ PINIO, например для переключения камеры, напряжения питания VTX или встроенного Bluetooth-устройства.

Проверьте [конфигурацию платы](https://github.com/betaflight/config/tree/master/configs) **вашего** полётного контроллера (`configs/<MANUFACTURER_ID>/<BOARD_NAME>/config.h`) или используйте команду `resource` на запущенной плате, чтобы найти существующие PINIO — если они есть.

Вы можете найти что-то вроде `resource PINIO 1 B00` или `PINIO 1 B00`. Это показывает, что уже есть PINIO с индексом `1` (PINIO #1).

Если хотите добавить дополнительные PINIO, **обязательно не удаляйте существующие — увеличивайте индекс!**

### Отключение встроенного Bluetooth-устройства при армировании аппарата {#disable-internal-bluetooth-device-when-craft-gets-armed}

Большинство target полётных контроллеров со встроенным модулем Bluetooth уже _преднастроены_, так что часто ничего делать не нужно!

Всё же может быть интересно выяснить, настроено ли это и как.

Конфигурация может выглядеть так:

```
# resource
[...]
resource PINIO 1 B00
[...]

# get pinio_config
pinio_config = 129,1,1,1
Array length: 4

# get pinio_box
pinio_box = 0,255,255,255
Array length: 4
Default value: 0,255,255,255
```

Это PINIO #1 (привязан к пину `B00`), поэтому смотрим только на _первое_ из четырёх значений через запятую в массивах.

Значение `pinio_box` равно `0`, что — согласно таблице выше — соответствует боксу/режиму `BOXARM`. Значит, при армировании аппарата он тоже активируется.

Значение `pinio_config` равно `129`, что — очень упрощённо — означает, что включён режим вкл/выкл _и_ он инвертирован. _Инвертирован_ значит, что он выключается, когда соответствующий PINIO включается, — и наоборот.

Так что при армировании аппарата пин `B00` будет переведён в.... `LOW` (около 0 В). В этом примере это значит, что встроенный модуль Bluetooth выключается, когда видит на этом пине сигнал LOW (просто потому, что он так устроен).

### Отключение внешнего Bluetooth UART-адаптера при армировании аппарата {#disable-external-bluetooth-uart-adapter-when-the-craft-gets-armed}

Это в сущности то же самое, что со встроенным модулем.

Разница только в том, что нужно выбрать свободный пин для включения и выключения устройства и знать, какой тип сигнала (HIGH или LOW) ожидает устройство.

Допустим, вы решили использовать иначе неиспользуемый пин PPM для переключения нового Bluetooth-модуля, у которого есть дополнительный пин/провод с маркировкой POWER или ENABLE. Документация модуля говорит, что сигнал на этом пине должен быть LOW, чтобы модуль выключился. Учтите, что на плате-разъёме Bluetooth-модуля _могут_ быть пины, которые на самом деле ни к чему не подключены!

Также нужно знать, настроены ли у вас уже одна или несколько функций `PINIO` (см. выше!).

```
# resource
[...]
resource PPM B09
[...]
resource PINIO 1 C08
resource PINIO 2 C09
[...]

# resource PPM none
Resource is freed

# resource PINIO 3 B09
Resource is set to B09

# get pinio_config
pinio_config = 1,1,1,1
Array length: 4

# set pinio_config = 1,1,129,1
pinio_config set to 1,1,129,1

# get pinio_box
pinio_box = 40,41,255,255

# set pinio_box = 40,41,0,255
pinio_box set to 40,41,0,255

# save
```

Несколько замечаний:

- Уже настроены _две_ функции PINIO, поэтому добавляемая будет #3.

- Мы меняем _третье_ значение `pinio_config` с `1` на `129` (инверсия), потому что устройство должно выключаться, когда этот бокс/режим включается.

- Мы меняем _третье_ значение `pinio_box` с `255` на `0`, потому что хотим активировать это при армировании устройства (см. таблицу выше!).

- Не забудьте сохранить!

### Включение Bluetooth-устройства в режиме Pit Mode {#switch-bluetooth-device-on-when-in-pit-mode}

Это точно такая же настройка, как выше, но вместо задания `pinio_box` для PINIO #3 равным `0` он задан как `39`. Теперь Bluetooth-модуль будет включаться в режиме pit mode.

### Включение/выключение VTX функцией USERn, управляемой с аппаратуры {#switch-vtx-onoff-using-a-usern-function-controlled-by-the-sender}

На этот раз мы хотим переключать VTX настоящим тумблером на аппаратуре. Для этого нужно:

- VTX с пином для его отключения.

- Функция на плате полётного контроллера, позволяющая отключать напряжение питания VTX.

- Простая схема с транзистором, которая ставится между напряжением питания VTX и VTX. Для этого есть готовые модули вроде «RealPit».

Для этого используем один из режимов/боксов `BOXUSER<n>` (ID с 40 по 43). Это добавит соответствующий режим/функцию User на вкладке Modes конфигуратора, которую затем можно назначить на канал аппаратуры.

Допустим, у нас «чистый» полётный контроллер без преднастроенных PINIO или функций User, и для этого нужно использовать пин PPM:

```
#resource
[...]
resource PPM B03
[...]

# resource PPM none
Resource is freed

# resource PINIO 1 B03
Resource is set to B03

# get pinio_box
pinio_box = 255,255,255,255

# set pinio_box = 40,255,255,255
pinio_box set to 40,255,255,255

# save
```

Несколько замечаний:

- Мы не меняем `pinio_config`, так как VTX из примера включается, когда пин переведён в HIGH. Значение по умолчанию `1` подходит.

- Мы задаём первое значение `pinio_box` равным `40`, так как это первая и единственная функция User на этой плате (опять же, см. таблицу выше!).

- Осталось только назначить функцию на вкладке Modes конфигуратора (учтите, что она появится только после задания ID `40-43` в `pinio_box`).

- Не забудьте сохранить!

## FAQ {#faq}

- Пока нет.
