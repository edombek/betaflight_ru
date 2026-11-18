# CrazyBee F3 FS {#crazybee-f3-fs}

## Описание {#description}

![CrazyBee F3 FS, вид спереди](./images/CrazyBeeF3FStop.jpg)
![CrazyBee F3 FS, вид сзади](./images/CrazyBeeF3FSbottom.jpg)

Полётный контроллер CrazyBee F3 FS — высокоинтегрированная плата для гоночного дрона 1S Whoop с бесколлекторными моторами.
Возможно, это первый в мире бесколлекторный полётный контроллер размера Tiny Whoop со встроенным приёмником, 4-in-1 ESC, OSD и измерителем тока.

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение и возможности {#hardware-and-features}

- MCU: STM32F303CCT6
- IMU: MPU6000 (SPI)
- Прерывание IMU: Да
- VCP: Да
- OSD: Betaflight OSD
- Датчик напряжения батареи: да
- Встроенный стабилизатор напряжения: да, повышающий, 5V/800 мА
- Встроенный датчик тока: макс. 14A, можно изменить до 28A заменой резистора
- Встроенный приёмник, совместимый с Flysky
- Кнопки: 1 (кнопка привязки приёмника)
- Встроенный 4-in-1 ESC Blheli_s: макс. 5A на ESC
- Разъём ESC: 3-контактный, PicoBlade с шагом 1.25 мм
- Выход бипера: 2-контактная контактная площадка для пайки
- 4 индикаторных светодиода RX: 2 красных и 2 белых

## Сопоставление ресурсов {#resource-mapping}

| Метка            | Контакт | Таймер    | DMA | По умолчанию | Примечание                       |
| ---------------- | ------- | --------- | --- | ------------ | -------------------------------- |
| MPU6000_INT_EXTI | PC13    |           |     |              |                                  |
| MPU6000_CS_PIN   | PA4     |           |     |              | SPI1                             |
| MPU6000_SCK_PIN  | PA5     |           |     |              | SPI1                             |
| MPU6000_MISO_PIN | PA6     |           |     |              | SPI1                             |
| MPU6000_MOSI_PIN | PA7     |           |     |              | SPI1                             |
| OSD_CS_PIN       | PB1     |           |     |              | SPI1                             |
| OSD_SCK_PIN      | PA5     |           |     |              | SPI1                             |
| OSD_MISO_PIN     | PA6     |           |     |              | SPI1                             |
| OSD_MOSI_PIN     | PA7     |           |     |              | SPI1                             |
| RX_CS_PIN        | PB12    |           |     |              | SPI2                             |
| RX_SCK_PIN       | PB13    |           |     |              | SPI2                             |
| RX_MISO_PIN      | PB14    |           |     |              | SPI2                             |
| RX_MOSI_PIN      | PB15    |           |     |              | SPI2                             |
| RX_IRQ_PIN       | PA8     |           |     |              |                                  |
| RX_BIND_PIN      | PA9     |           |     |              |                                  |
| RX_LED_PIN       | PA10    |           |     |              |                                  |
| PWM1             | PB8     | TIM8, CH2 |     |              |                                  |
| PWM2             | PB9     | TIM8, CH3 |     |              |                                  |
| PWM3             | PA3     | TIM2, CH4 |     |              |                                  |
| PWM4             | PA2     | TIM15,CH1 |     |              |                                  |
| VBAT_ADC_PIN     | PA0     |           |     |              | ADC1                             |
| RSSI_ADC_PIN     | PA1     |           |     |              | ADC1                             |
| BEEPER           | PC15    |           |     |              |                                  |
| UART3 TX         | PB10    |           |     |              | распиновка будет добавлена позже |
| UART3 RX         | PB11    |           |     |              | распиновка будет добавлена позже |

## Производители и дистрибьюторы {#manufacturers-and-distributors}

https://www.banggood.com/Racerstar-Crazybee-F3-Flight-Controller-4-IN-1-5A-1S-Blheli_S-ESC-Compatible-Flysky-AFHDS-Receiver-p-1271331.html

## Разработчики {#designers}

## Сопровождающие {#maintainers}

## FAQ и известные проблемы {#faq--known-issues}

См. тот же пункт для [CrazyBeeF3FR](./CRAZYBEEF3FR#faq--known-issues)

## Другие ресурсы {#other-resources}

Руководство пользователя: http://img.banggood.com/file/products/20180225215703Crazybeef3flysky.pdf
