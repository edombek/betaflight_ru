# OMNIBUS Fireworks V2 {#omnibus-fireworks-v2}

![Полётный контроллер](https://image.ibb.co/gxmWGd/fireworksv2_1.jpg)

## Описание {#description}

В полётном контроллере Omnibus Fireworks используется ICM20608
по SPI, установленный во встроенном демпфирующем корпусе.
Также на плате есть барометр, микросхема OSD AB7456 для встроенного OSD BetaFlight и 16 мегабайт dataflash (blackbox).

Omnibus Fireworks поддерживает прямое питание от LiPo 3S–6S, имеет встроенный датчик тока на эффекте Холла и фильтрацию питания на плате.

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

| Аппаратное обеспечение | Артикул                                                               | Примечания             |
| ---------------------- | --------------------------------------------------------------------- | ---------------------- |
| MCU                    | [STM32F405RGT6](http://www.mouser.com/ds/2/389/DM00037051-492832.pdf) |                        |
| IMU                    | ICM-20608                                                             |                        |
| OSD                    | [AB7456](https://www.unmannedtechshop.co.uk/micro-osd-v2-3-ab7456/)   | Нужен реальный даташит |

| Возможность            | Да/Нет |
| ---------------------- | ------ |
| Барометр               | Да     |
| VCP                    | Да     |
| OSD                    | Да     |
| SD-карта               | Нет    |
| Встроенная флеш-память | Да     |
| Датчик напряжения      | Да     |
| Датчик тока            | Да     |
| Кнопка Boot            | Да     |

## Производители и дистрибьюторы {#manufacturers-and-distributors}

[Airbot](https://store.myairbot.com/omnibusfireworksv2.html)

## Участники {#contributors}

[MiddleMan5](https://github.com/MiddleMan5) — документация

## Варианты {#variants}

### Fireworks V1 {#fireworks-v1}

Изменения по сравнению с V1:

- Посадочные места под выходные конденсаторы ESC (около 8.9 мм (Д) x 4.2 мм (Ш)). Airbot рекомендует TMJE106K050RCQXC.
- Площадки для SmartAudio (UART2/GPIO PA2) и управления камерой (GPIO PB9)
- IMU переориентирован
- Плоский кабель полностью убран внутрь корпуса IMU
- Добавлен импульсный стабилизатор 8V@1A (buck) и LC-фильтр для камеры и VTX
- SmartPort использует программный последовательный порт на GPIO PA9. Airbot утверждает, что это увеличивает число UART до 5.

(Позже потребуется дополнительная информация о поддержке программного последовательного порта на PA9 в Betaflight)

### Omnibus F4 V6 {#omnibus-f4-v6}

Возможности:

- MCU STM32 F405
- Вход SBUS/PPM (штыревые разъёмы)
- 6 выходов PWM (1–4 — штыревые разъёмы и разъём SH1.0, 5–6 — штыревые разъёмы)
- Включая BARO BMP280
- Датчик SPI MPU6000
- Флеш-память

## FAQ и известные проблемы {#faq--known-issues}

### Проблемы со входом в режим загрузчика (DFU): {#troubles-entering-bootloader-mode-dfu}

Некоторые устройства (например, приёмники, подключённые к порту SBUS/IBUS, или устройства на одном из UART) могут мешать контроллеру войти в режим USB-загрузчика. В этом случае Windows/macOS не обнаружат контроллер. Windows видит его как «Unknown Device», macOS сообщает об «enumeration errors». Если появились такие ошибки, отключите все устройства от контроллера и прошейте его отдельно.

## Масштабирование напряжения и тока: {#voltage-and-current-scaling}

** Начиная с Betaflight 3.3 **

#### Напряжение: {#voltage}

- Масштаб: 110
- Делитель: 10
- Множитель: 1

#### Ток: {#current}

- Масштаб: 176
- Смещение: -18500

## Сопоставление ресурсов {#resource-mapping}

## Другие ресурсы {#other-resources}

### Примечание о конденсаторах {#note-on-capacitors}

Airbot рекомендует конденсаторы TMJE106K050RCQXC, однако на снимках предыдущих моделей на этих площадках видны конденсаторы 107C (100 мкФ, типоразмер C):
![Публичная тестовая версия Omnibus Fireworks](https://image.ibb.co/iSd2wd/OFW_PTV.png)

#### [MiddleMan5](https://github.com/MiddleMan5) пишет: {#middleman5-says}

Не верьте сайту Airbot, бесчисленным видео и сообщениям на форумах: конденсаторов действительно нет. Это напрямую связано с [растущим дефицитом MLCC](https://www.ttiinc.com/content/ttiinc/en/resources/marketeye/categories/passives/me-zogbi-20180302.html), который затронул многие отрасли, особенно производство PCB. Из-за этого керамические и танталовые конденсаторы не только заметно подорожали, но и сроки поставки сильно выросли. Я не утверждаю, что Airbot обманывает кого-то на пару долларов, но у меня есть личный опыт с этой проблемой: компания, в которой я работаю, столкнулась с множеством серьёзных проблем из-за дефицита керамических и танталовых конденсаторов.

### Руководство по настройке: {#setup-guide}

![Распиновка, вид сверху](https://image.ibb.co/j9uq9y/Fire_Works_Pinout2_51557_1528920698.jpg)

![Распиновка, вид снизу](https://image.ibb.co/jTZwhJ/Fire_Works_Pinout1_70404_1528920698.jpg)

### Габариты: {#dimensions}

Габариты: 41.9 мм (Д) x 46 мм (Ш) x 10 мм (В)
(ширина измеряется от входа батареи через порт USB до угла платы)

### Советы {#tips}

#### АЦП датчика тока на RX4 {#current-sensor-adc-on-rx4}

(Примечание изначально написано для Omnibus F4 Nano V6, но должно подойти и для Fireworks V2.)

Источник датчика тока у Omnibus F4 Nano V6 ограничен телеметрией от ESC, доступной как вход RX4 (UART4_RX). Однако контакт MCU PA1, который является контактом UART4_RX, можно также назначить на вход АЦП.

Контакт по-прежнему доступен как RX4 (либо в разъёме 4-in-1 ESC J3, либо на небольшой площадке с маркировкой RX4 рядом с J3).

```
resource SERIAL_RX 4 none  # Release PA1 from RX4
resource ADC_CURR a1       # Assign PA1 as ADC input (ADC123_IN1)
current_meter = adc        # Can be done in battery tab
set ibata_scale = 367      # Ditto. Calibration required.
set ibata_offset = 0       # Ditto
```

#### Используйте эти команды CLI для версий FrSky Omnibus с Rxsr-Fc, подключённым через FPC: {#use-these-cli-instructions-for-frsky-omnibus-versions-with-rxsr-fc-connected-via-fpc}

```
resource SERIAL_TX 11 C08
resource SERIAL_RX 11 C09
feature SOFTSERIAL
feature TELEMETRY
serial 0 0 115200 57600 0 115200
serial 30 64 115200 57600 0 115200
set serialrx_provider = FPORT
set serialrx_inverted = OFF
set serialrx_halfduplex = ON
```
