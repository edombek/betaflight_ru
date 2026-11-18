# Унифицированные таргеты для 4.2 {#unified-targets-for-42}

## инструкции {#instructions}

### 1. Определите таргет, который нужно использовать. {#1-determine-the-target-to-use}

![Изображение, показывающее, где найти имя таргета](/img/identify_target.png)

CLI — ещё один способ узнать имя таргета.

```
# version
# Betaflight / STM32F411 (S411) 4.2.0 Jun 14 2020 / 03:04:43 (8f2d21460) MSP API: 1.43
# config: manufacturer_id: MTKS, board_name: MATEKF411, version: be0c9205, date: 2020-01-15T19:44:32Z
# board: manufacturer_id: MTKS, board_name: MATEKF411
```

Таргет MCU — `STM32F411`, а конфигурация унифицированного таргета — `MATEKF411`, поскольку board_name описывает конфигурацию типа платы.
Производитель обязан поддерживать файл конфигурации унифицированного таргета.

### 2. Выберите свой таргет {#2-choose-your-target}

```
MATEKF411 <-- Unified target
```

- После нажатия load firmware на вкладке Firmware Flasher вы получите следующую информацию о релизе:

```
Target: MATEKF411
Manufacturer ID: MTKS
Version: 4.2.0
Binary: betaflight_4.2.0_STM32F411.hex
Date: 14-06-2020 08:40
Unified Target: MTKS-MATEKF411.config
Date: 2020-01-15T19:44:32Z
```

**FAQ**:
Что такое Manufacturer ID: `MTKS`
Что означают эти четыре буквы? Они обозначают производителя платы. Список доступен в [Manufacturers.md](https://github.com/betaflight/unified-targets/blob/master/Manufacturers)

Совет: не забудьте сохранить резервную копию вашей конфигурации, например как `diff`, _перед_ прошивкой новой версии betaflight.
**Учтите**, что безопасно импортировать обратно можно только определённые настройки. Если не уверены, начните со свежей конфигурации.

### 3. `Load Firmware [Online]`, затем `Flash Firmware` {#3-load-firmware-online-then-flash-firmware}

### 4. Подключитесь к configurator и нажмите `Apply Custom Defaults`, когда появится запрос: {#4-connect-to-configurator-click-on-apply-custom-defaults-when-prompted}

![Изображение уведомления с просьбой применить пользовательские значения по умолчанию](/img/apply_custom_defaults_prompt.png)

Если у вас есть проблема с унифицированным таргетом, пока попробуйте устаревший таргет и создайте issue в [Issue Tracker](https://github.com/betaflight/betaflight/issues), если в унифицированном таргете отсутствует что-то, что должно быть.

Todo: какой таргет, например? также нужны некоторые изображения.

# Советы по работе с унифицированными таргетами {#tips-for-working-with-unified-targets}

## Работа с прошивкой {#working-on-firmware}

Сохраните копию унифицированного таргета на свой компьютер из [репозитория](https://github.com/betaflight/unified-targets/tree/master/configs/default), возьмём для примера `MTKS-MATEKF411.config`.

Откройте файл в текстовом редакторе и посмотрите на первую строку.

> \# Betaflight / **STM32F411** (S411) 4.1.0 Jun 25 2019 / 10:27:57 (2a6e94d03) MSP API: 1.42

В этом случае `STM32F411` — используемый таргет процессора, поэтому при компиляции таргета вам нужно использовать `make TARGET=STM32F411`

### Объединение и прошивка через configurator {#combine-and-flash-with-the-configurator}

В configurator сначала загрузите файл `.config`, а затем загрузите `betaflight_4.x.x_STM32F411.hex`, теперь прошейте прошивку. При первом подключении вам будет предложено `Apply Custom Defaults`, как и при обычной процедуре прошивки

### make_config_hex.sh {#make_config_hexsh}

`make_config_hex.sh` — это скрипт в `src/utils`, который можно использовать для объединения конфигурации унифицированного таргета с образом прошивки. Объединённый .hex может быть полезен для передачи другим пользователям того же полётного контроллера. Пользователям объединённого .hex будет предложено `Apply Custom Defaults`, как и при обычной процедуре прошивки.

Программа `srec_cat` входит в состав [srecord](http://srecord.sourceforge.net/), который доступен в ubuntu в репозитории universe. `apt install srecord`

Бинарные файлы для Windows, похоже, недоступны, но у них есть [инструкции](http://srecord.sourceforge.net/windows.html)

Дополнительную информацию см. в [src/utils/make_config_hex.sh](https://github.com/betaflight/betaflight/blob/master/src/utils/make_config_hex.sh).
