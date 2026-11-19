# API облачной сборки Betaflight {#betaflight-cloud-build-api}

API облачной сборки появился в версии прошивки 4.4.

## API {#api}

Чтобы избежать снятия с поддержки таргетов с 512 КБ, мы ввели API облачной сборки, экономящее около 25% флеш-памяти прошивки.
Журнал сборки содержит информацию о сборке на случай любой ошибки.

### Прошивка 4.4 {#firmware-44}

Прошивка 4.4 использует унифицированные таргеты, чтобы определить, какие драйверы оборудования включены в прошивку, как описано в [документе об унифицированных таргетах](/docs/wiki/guides/archive/Unified-Targets). Новые унифицированные таргеты больше не принимаются

### Прошивка 4.5 {#firmware-45}

Прошивка 4.5 и новее использует репозиторий конфигураций для таргетов, задаваемых через define-макросы препроцессора. Подробнее см. [Как создать файл конфигурации полётного контроллера для Betaflight](/docs/development/manufacturer/creating-configuration).

## Использование {#usage}

Для оптимального результата после выбора правильного таргета отметьте только подходящее для вашего полётного контроллера оборудование (можно использовать кнопку автоопределения).

### Как добавить дополнительные параметры сборки {#how-to-install-additional-build-options}

При использовании системы облачной сборки (через конфигуратор или API) можно настроить прошивку, выбрав дополнительные параметры сборки. Это позволяет включать нужные функции, протоколы или поддержку телеметрии.

**Чтобы добавить дополнительные параметры сборки:**

1. **Выберите таргет**: используйте кнопку автоопределения или вручную выберите таргет полётного контроллера.
2. **Выберите параметры сборки**: в прошивальщике или интерфейсе сборки найдите флажки, выпадающие списки или списки множественного выбора для таких возможностей, как радиопротоколы, телеметрия, OSD и других. При поддержке можно выбрать несколько вариантов (например, включить и CRSF, и FPORT или несколько систем телеметрии).
3. **Свои define-макросы**: добавьте define-макросы времени компиляции для настройки сборки. Вводите их через пробел (например: `FRSKYOSD SMARTAUDIO_NOPULLDOWN`).
4. **Соберите и прошейте**: нажмите кнопку сборки или прошивки. Система облачной сборки создаст прошивку с выбранными параметрами.

:::info
Подробнее см. [страницу прошивальщика в вики](/docs/wiki/app/firmware-flasher-tab) и полный список [параметров сборки](/docs/development/Defines).
:::

:::note
Выбор многих параметров увеличивает размер прошивки и может превысить лимиты флеш-памяти на таргетах с 512 КБ.
:::

### Радиопротоколы {#radio-protocols}

```c
SERIALRX_CRSF       // Team BlackSheep Crossfire protocol
SERIALRX_GHST       // ImmersionRC Ghost Protocol
SERIALRX_IBUS       // FlySky and Turnigy receivers
SERIALRX_SBUS       // FrSky and Futaba receivers
SERIALRX_SPEKTRUM   // DSM2/DSMX (Spektrum)
SERIALRX_FPORT      // FrSky FPort
SERIALRX_XBUS       // JR
SERIALRX_SRXL2      // Spektrum SRXL2 protocol
SERIALRX_JETIEXBUS  // Jeti EX Bus Communication protocol
SERIALRX_SUMD       // Graupner Hott protocol
SERIALRX_SUMH       // Graupner legacy protocol
```

### Протоколы телеметрии {#telemetry-protocols}

```c
TELEMETRY_FRSKY_HUB
TELEMETRY_SMARTPORT
TELEMETRY_CRSF
TELEMETRY_GHST
TELEMETRY_SRXL
TELEMETRY_IBUS
TELEMETRY_IBUS_EXTENDED
TELEMETRY_JETIEXBUS
TELEMETRY_MAVLINK
TELEMETRY_HOTT
TELEMETRY_LTM
```

:::note
Телеметрия CRSF (включая ELRS), FPORT и GHST включается при сборке.
:::

### Параметры OSD {#osd-options}

```c
FRSKYOSD
OSD_SD
OSD_HD
```

### Другие параметры {#other-options}

```c
ACRO_TRAINER
AKK_SMARTAUDIO
ALTITUDE_HOLD
BATTERY_CONTINUE
CAMERA_CONTROL
DASHBOARD
EMFAT_TOOLS
GPS
LED_STRIP
LED_STRIP_64
MAG
PINIO
POSITION_HOLD
RACE_PRO
SERVOS
SOFTSERIAL
VTX
WING
```

### Протоколы моторов {#motor-protocols}

```c
BRUSHED
DSHOT
MULTISHOT
ONESHOT
PROSHOT
PWM
```

### Свои define-макросы {#custom-defines}

```c
CRSF_OFFICIAL_SPEC
EMFAT_AUTORUN
EMFAT_ICON
ESCSERIAL_SIMONK
GIMBAL
OPTICALFLOW
OPTICALFLOW_MT
OSD_QUICK_MENU
RANGEFINDER
RANGEFINDER_MT
RC_STATS
RPM_LIMIT
SPEC_PREARM_SCREEN
```

### Define-макрос RACE_PRO {#race_pro-define}

Есть специальный define-макрос `RACE_PRO`, объединяющий следующие макросы в один пакет функций:

```c
OSD_QUICK_MENU
RC_STATS
RPM_LIMIT
SPEC_PREARM_SCREEN
```

### Define-макрос WING {#wing-define}

Есть специальный define-макрос `WING`, объединяющий следующие макросы в один пакет функций:

```c
ADVANCED_TPA
SERVOS
```

Учтите, что этот макрос удаляет следующие макросы:

```c
ABSOLUTE_CONTROL
INTEGRATED_YAW_CONTROL
LAUNCH_CONTROL
RUNAWAY_TAKEOFF
YAW_SPIN_RECOVERY
```

### Ошибка SmartAudio {#smartaudio-bug}

Этот обходной путь применим только к некоторым таргетам на прошивке 4.5.2.

```c
NONCOMPLIANT_SMARTAUDIO
```
