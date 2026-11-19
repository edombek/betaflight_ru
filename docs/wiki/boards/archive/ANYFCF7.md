## Описание {#description}

Открытый (CC BY-SA 3.0) полётный контроллер на STM32F7, рассчитанный на BetaFlight и InavFlight.
Источник: https://github.com/sambas/hw/tree/master/AnyFCF7

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

- Размер: 36x36 мм (крепёжные отверстия 30.5x30.5)
- MCU: STM32F745VGT, 100-контактный LQFP
- IMU: MPU6000 SPI
- Прерывание IMU: Да
- Барометр: MS5611
- VCP: Да
- Аппаратные UART: 8
- 10 выходов PWM (шесть из них поддерживают DSHOT)
- 6 входов PWM (PPM на входе 1 и UART6 на входах 3/4)
- Blackbox: SD-карта
- Датчик напряжения батареи: Да, делитель 10k/1k
- Вход датчика тока: Да, защита последовательным резистором 1 кОм
- Аналоговый вход RSSI: Да, защита последовательным резистором 1 кОм
- Площадки для пайки для загрузки в DFU
- Выделенный внешний I2C для компаса, трубки Пито и т. п.
- Внешний SPI на разъёме UART4/5 для будущих апгрейдов (OSD, IMU)
- Готов к CAN-bus

### Возможности {#features}

- Passthrough BLHeli: Да
- LED-лента WS2811: Да (на выходе 4)

## Производители и дистрибьюторы {#manufacturers-and-distributors}

MXK? начал выпускать эти платы, но использовал дешёвые комплектующие. Известные на данный момент источники этих плат:

- https://www.banggood.com/STM32F745-100lqfp-216MHz-MPU6000-SPI-F7-Flight-Controller-for-FPV-Racing-Support-Betaflight-p-1137386.html
- http://www.buzzhobbies.com.au/anyfc-f7-flight-controller
- http://www.readytoflyquads.com/anyf7-fc

## Разработчики {#designers}

Sambas

## Сопровождающие {#maintainers}

Sambas

## FAQ и известные проблемы {#faq--known-issues}

Определение SD-карты некорректно работает на китайских платах

### Распиновка выходов {#output-pinout}

| Номер выхода | Контакт MCU | Мотор по умолчанию |    DSHOT     |         Прочее         |
| ------------ | :---------: | :----------------: | :----------: | :--------------------: |
| 1            |     A03     |         4          | YES DMA1_ST6 |                        |
| 2            |     A01     |         3          | YES DMA1_ST4 |                        |
| 3            |     E06     |                    |      NO      |                        |
| 4            |     B05     |                    | YES DMA1_ST5 | LED_STRIP по умолчанию |
| 5            |     B09     |                    |      NO      |                        |
| 6            |     A02     |         2          | YES DMA1_ST1 |                        |
| 7            |     A00     |                    | YES DMA1_ST2 |                        |
| 8            |     B03     |                    | YES DMA1_ST6 |                        |
| 9            |     B04     |                    | YES DMA1_ST4 |                        |
| 10           |     B08     |         1          | YES DMA1_ST7 |                        |

## Другие ресурсы {#other-resources}

Тема на RC Groups: https://www.rcgroups.com/forums/showthread.php?2847666-Next-generation-flight-controller-AnyFC-F7
