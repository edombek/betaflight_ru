# CrazyBee F4 FR Pro {#crazybee-f4-fr-pro}

![CrazyBee F4 FR Pro, вид спереди](images/CrazyBeeF4FRProTop.jpg)
![CrazyBee F4 FR Pro, вид сзади](images/CrazyBeeF4FRProBot.jpg)

## Описание {#description}

Полётный контроллер CrazyBee F4 FR Pro — высокоинтегрированная плата (приёмник/4-in-1 ESC/OSD/датчик тока) для бесколлекторного гоночного Whoop-дрона на 1–2S.

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение и возможности {#hardware-and-features}

- MCU: STM32F411CEU6 (100 МГц, 512 КБ флеш-памяти)
- IMU: MPU6000 (SPI)
- OSD: Betaflight OSD
- Датчик напряжения батареи: да
- Питание: вход для батареи 1-2S (пост. ток 3.5-8.7V)
- Встроенный Buck/Boost 5V 1A с LC-фильтром
- Встроенный датчик тока: макс. 28A, масштаб измерителя тока 1175
- Встроенный SPI-приёмник FrSky с телеметрией (переключение D8/D16)
- Встроенный инвертор для SBUS (при использовании внешнего RX) на UART1 RX
- Встроенный 4-in-1 ESC Blheli_s: макс. 5A на ESC (EMF8BB21F16G)
- Разъём ESC: 3-контактный, PicoBlade с шагом 1.25 мм
- Выход бипера: 2-контактная площадка для пайки
- 4 индикаторных светодиода RX: 2 красных и 2 белых
- Размер платы: 28.5 \* 28.5 мм

## Сопоставление ресурсов {#resource-mapping}

| Метка            | Контакт | Таймер    | DMA | По умолчанию | Примечание |
| ---------------- | ------- | --------- | --- | ------------ | ---------- |
| MPU6000_INT_EXTI | PA1     |           |     |              |            |
| MPU6000_CS_PIN   | PA4     |           |     |              | SPI1       |
| MPU6000_SCK_PIN  | PA5     |           |     |              | SPI1       |
| MPU6000_MISO_PIN | PA6     |           |     |              | SPI1       |
| MPU6000_MOSI_PIN | PA7     |           |     |              | SPI1       |
| OSD_CS_PIN       | PB12    |           |     |              | SPI2       |
| OSD_SCK_PIN      | PB13    |           |     |              | SPI2       |
| OSD_MISO_PIN     | PB14    |           |     |              | SPI2       |
| OSD_MOSI_PIN     | PB15    |           |     |              | SPI2       |
| RX_CS_PIN        | PA15    |           |     |              | SPI3       |
| RX_SCK_PIN       | PB3     |           |     |              | SPI3       |
| RX_MISO_PIN      | PB4     |           |     |              | SPI3       |
| RX_MOSI_PIN      | PB5     |           |     |              | SPI3       |
| RX_GDO0_PIN      | PC14    |           |     |              |            |
| BIND_PLUG_PIN    | PB2     |           |     |              |            |
| RX_LED_PIN       | PB9     |           |     |              |            |
| PWM1             | PB8     | TIM2, CH3 |     |              |            |
| PWM2             | PB9     | TIM4, CH1 |     |              |            |
| PWM3             | PA3     | TIM4, CH2 |     |              |            |
| PWM4             | PA2     | TIM4, CH3 |     |              |            |
| VBAT_ADC_PIN     | PB0     |           |     |              | ADC1       |
| CURRENT_ADC_PIN  | PB1     |           |     |              | ADC1       |
| BEEPER           | PC15    |           |     |              |            |
| UART1 TX         | PA9     |           |     |              |            |
| UART1 RX         | PA10    |           |     |              |            |
| UART2 TX         | PA2     |           |     |              |            |
| UART2 RX         | PA3     |           |     |              |            |

## Производители и дистрибьюторы {#manufacturers-and-distributors}

- Производители: http://www.happymodel.cn/
- Дистрибьюторы: будут добавлены позже...

## Разработчики {#designers}

## Сопровождающие {#maintainers}

## FAQ и известные проблемы {#faq--known-issues}

Версия FRSKY:

- Чтобы привязать приёмник к Taranis, нужна версия OpenTX не для EU: только она позволяет использовать необходимую настройку D8 для привязки к приёмнику. Заводской режим приёмника в BF — FRSKY_X, так что при необходимости не забудьте его настроить.
- FrSky X (8/16 каналов) и FrSky D (8 каналов) работают надёжно, в том числе вместе с crash flip / DShot beacon, при условии, что функция TELEMETRY отключена;
  Базовая телеметрия, например RSSI и напряжение батареи, передаётся даже при отключённой функции TELEMETRY;
- На FrSky D функция TELEMETRY вызывает периодические пропадания связи в зависимости от числа включённых датчиков (BARO, GPS, ...), вероятно, из-за превышения времени обработки;
- На FrSky X функция TELEMETRY вызывает полные зависания из-за ошибки в коде формирования телеметрии.

## Другие ресурсы {#other-resources}

- Руководство пользователя: http://www.happymodel.cn/wp-content/uploads/2019/01/CrazyBee-F4FR-Pro-Frsky-version-Manual-.pdf
