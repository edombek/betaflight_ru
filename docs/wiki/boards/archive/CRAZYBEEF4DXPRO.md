# CrazyBee F4 DX Pro {#crazybee-f4-dx-pro}

![CrazyBee F4 DX Pro, вид спереди](images/CrazyBeeF4DXProTop.jpg)
![CrazyBee F4 DX Pro, вид сзади](images/CrazyBeeF4DXProBot.jpg)

## Описание {#description}

Полётный контроллер CrazyBee F4 DX Pro — высокоинтегрированная плата (приёмник/4-in-1 ESC/OSD/датчик тока) для бесколлекторного гоночного Whoop-дрона на 1–2S.

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение и возможности {#hardware-and-features}

- MCU: STM32F411CEU6 (100 МГц, 512 КБ флеш-памяти)
- IMU: MPU6000 (SPI)
- OSD: Betaflight OSD
- Датчик напряжения батареи: да
- Питание: вход для батареи 1-2S (пост. ток 3.5-8.7V)
  - Встроенный Buck/Boost 5V 1A с LC-фильтром
- Встроенный датчик тока: макс. 28A, масштаб измерителя тока 1175
- Встроенный последовательный спутниковый приёмник, совместимый с DSM2/DSMX (UART2 RX)
- Встроенный инвертор для SBUS (при использовании внешнего RX) на UART1 RX
- Встроенный 4-in-1 ESC Blheli_s: макс. 5A на ESC (EMF8BB21F16G)
- Разъём ESC: 3-контактный, PicoBlade с шагом 1.25 мм
- Выход бипера: 2-контактная площадка для пайки
- 4 индикаторных светодиода RX: 2 красных и 2 белых
- Размер платы: 28.5 \* 28.5 мм

## Сопоставление ресурсов {#resource-mapping}

| Метка            | Контакт | Таймер    | DMA | По умолчанию | Примечание                             |
| ---------------- | ------- | --------- | --- | ------------ | -------------------------------------- |
| MPU6000_INT_EXTI | PA1     |           |     |              |                                        |
| MPU6000_CS_PIN   | PA4     |           |     |              | SPI1                                   |
| MPU6000_SCK_PIN  | PA5     |           |     |              | SPI1                                   |
| MPU6000_MISO_PIN | PA6     |           |     |              | SPI1                                   |
| MPU6000_MOSI_PIN | PA7     |           |     |              | SPI1                                   |
| OSD_CS_PIN       | PB12    |           |     |              | SPI2                                   |
| OSD_SCK_PIN      | PB13    |           |     |              | SPI2                                   |
| OSD_MISO_PIN     | PB14    |           |     |              | SPI2                                   |
| OSD_MOSI_PIN     | PB15    |           |     |              | SPI2                                   |
| PWM1             | PB8     | TIM2, CH3 |     |              |                                        |
| PWM2             | PB9     | TIM4, CH1 |     |              |                                        |
| PWM3             | PA3     | TIM4, CH2 |     |              |                                        |
| PWM4             | PA2     | TIM4, CH3 |     |              |                                        |
| VBAT_ADC_PIN     | PB0     |           |     |              | ADC1                                   |
| CURRENT_ADC_PIN  | PB1     |           |     |              | ADC1                                   |
| BEEPER           | PC15    |           |     |              |                                        |
| UART1 TX         | PA9     |           |     |              |                                        |
| UART1 RX         | PA10    |           |     |              |                                        |
| UART2 TX         | PA2     |           |     |              |                                        |
| UART2 RX         | PA3     |           |     |              | подключён к встроенному приёмнику DSMX |

## Производители и дистрибьюторы {#manufacturers-and-distributors}

- Производители: http://www.happymodel.cn/
- Дистрибьюторы: будут добавлены позже...

## Разработчики {#designers}

## Сопровождающие {#maintainers}

## FAQ и известные проблемы {#faq--known-issues}

## Другие ресурсы {#other-resources}

- Руководство пользователя: будет добавлено позже...
