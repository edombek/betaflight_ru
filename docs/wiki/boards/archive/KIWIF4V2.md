# KIWI F4 V2 {#kiwi-f4-v2}

![Полётный контроллер](http://i.imgur.com/1XKRUdq.jpg)

## Описание {#description}

Полётный контроллер F4 с MPU-6000 и стекируемой PDB. Встроенные стабилизаторы 12V и 5V, OSD, инвертор S.Port, слот SD-карты.

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

| Аппаратное обеспечение | Артикул                                                               | Примечания                                    |
| ---------------------- | --------------------------------------------------------------------- | --------------------------------------------- |
| MCU                    | [STM32F405RGT6](http://www.mouser.com/ds/2/389/DM00037051-492832.pdf) | 4 аппаратных UART — общий PPM/UART уточняется |
| IMU                    | MPU-6000                                                              | Прерывание уточняется                         |
| OSD                    | [MAX 7456](https://datasheets.maximintegrated.com/en/ds/MAX7456.pdf)  |                                               |
| Стабилизатор 12V       | [NCP1117 17-12G](https://www.onsemi.com/pub/Collateral/NCP1117-D.PDF) | Линейный LDO: макс. 1A                        |
| Стабилизатор 5V        | [LMR14206](http://www.ti.com/lit/ds/symlink/lmr14206.pdf)             | Частота переключения: 1.25 МГц                |

| Возможность       | Да/Нет |
| ----------------- | ------ |
| Барометр          | Нет    |
| VCP               | Да     |
| OSD               | Да     |
| SD-карта          | Да     |
| Датчик напряжения | Да     |
| Датчик тока       | Да     |
| Кнопка Boot       | Да     |

## Производители и дистрибьюторы {#manufacturers-and-distributors}

## Участники {#contributors}

[FlyingLemonFPV](https://github.com/flyinglemonfpv) — разработчик платы
[MiddleMan5](https://github.com/MiddleMan5) — документация

## Варианты {#variants}

[Kiwi F4](KIWIF4)

V2 улучшена по сравнению с Kiwi F4: добавлен слот SD-карты, IMU сдвинут ближе к центру платы, а сквозные отверстия для пайки заменены площадками.

[Plum F4](PLUMF4)

Более дешёвый вариант Kiwi F4 V2 без разъёма PDB, OSD и видеофильтров.

## FAQ и известные проблемы {#faq--known-issues}

### Проблемы со входом в режим загрузчика (DFU): {#troubles-entering-bootloader-mode-dfu}

Некоторые устройства (например, приёмники, подключённые к порту SBUS/IBUS, или устройства на одном из UART) могут мешать контроллеру войти в режим USB-загрузчика. В этом случае Windows/macOS не обнаружат контроллер. Windows видит его как «Unknown Device», macOS сообщает об «enumeration errors». Если появились такие ошибки, отключите все устройства от контроллера и прошейте его отдельно.

### Масштабирование напряжения и тока: {#voltage-and-current-scaling}

Flying Lemon рекомендует использовать для масштаба:
напряжение 57, ток 444, смещение 11.

## Сопоставление ресурсов {#resource-mapping}

**BF 3.2.5**

| Метка                 | Контакт | Таймер | DMA | По умолчанию | Примечание |
| --------------------- | ------- | ------ | --- | ------------ | ---------- |
| LED0_PIN              | PB4     |        |     |              |            |
| BEEPER                | PA8     |        |     |              |            |
| INVERTER_PIN_UART1    | PC0     |        |     |              |            |
| MPU6000_INT_EXTI      | PC4     |        |     |              |            |
| MPU6000_CS_PIN        | PA4     |        |     |              |            |
| MAX7456_SPI_CS_PIN    | PA15    |        |     |              |            |
| SDCARD_DETECT_PIN     | PB9     |        |     |              |            |
| SDCARD_SPI_CS_PIN     | PB12    |        |     |              |            |
| VBUS_SENSING_PIN      | PC5     |        |     |              |            |
| UART1 TX              | PA9     |        |     |              |            |
| UART1 RX              | PA10    |        |     |              |            |
| UART3 TX              | PB10    |        |     |              |            |
| UART3 RX              | PB11    |        |     |              |            |
| UART6 TX              | PC6     |        |     |              |            |
| UART6 RX              | PC7     |        |     |              |            |
| VBAT_ADC_PIN          | PC1     |        |     |              |            |
| RSSI_ADC_PIN          | PC2     |        |     |              |            |
| CURRENT_METER_ADC_PIN | PC3     |        |     |              |            |
|                       |         |        |     |              |            |
|                       |         |        |     |              |            |

### SPI3 (MAX7456) {#spi3-max7456}

| Метка         | Контакт | Таймер | DMA | По умолчанию | Примечание |
| ------------- | ------- | ------ | --- | ------------ | ---------- |
| SPI3_NSS_PIN  | PA15    |        |     |              |            |
| SPI3_SCK_PIN  | PC10    |        |     |              |            |
| SPI3_MISO_PIN | PC11    |        |     |              |            |
| SPI3_MOSI_PIN | PC12    |        |     |              |            |

### I2C (отключён по умолчанию) {#i2c-disabled-by-default}

| Метка      | Контакт | Таймер | DMA | По умолчанию | Примечание |
| ---------- | ------- | ------ | --- | ------------ | ---------- |
| I2C_C1_SCL | PB6     |        |     |              |            |
| I2C_C1_SDA | PB7     |        |     |              |            |

## Другие ресурсы {#other-resources}

### Включение управления камерой: {#enable-camera-control}

1. См. [эту страницу](/docs/wiki/guides/current/FPV-Camera-Control-Joystick-Emulation) по настройке камеры.
2. После настройки аппаратной части (RC-фильтра) припаяйте провод управления OSD к площадке VTX.CLK (контакт B06).
3. Введите следующие команды:

```
resource CAMERA_CONTROL 1 B06
set camera_control_mode = software_pwm
set camera_control_ref_voltage = 330
set camera_control_key_delay = 180
set camera_control_internal_resistance = 470
save
```

В зависимости от камеры может потребоваться задать опорное напряжение, key_delay и/или внутреннее сопротивление.
У меня ( [MiddleMan5](https://github.com/MiddleMan5) ) конденсатор 1 мкФ припаян между OSD и землёй прямо на камере Foxeer Monster V2, а в линию к площадке OSD (VTX.CLK) добавлен резистор 220 Ом. Опорное напряжение и key delay были такими же, как выше, внутреннее сопротивление я задал равным 107.

**ПРИМЕЧАНИЕ:** указанная конфигурация сработала у меня, но не гарантируется для вас, возможно, придётся поэкспериментировать с настройками. Программный PWM на VTX.CLK, вероятно, тоже не лучший метод, но в моей сборке работает отлично.

###Руководство по настройке:

![Схема подключения](https://i.imgur.com/WmDlIHV.jpg)

Габариты:
FC: 36 мм x 36 мм x 6.8 мм (В)
