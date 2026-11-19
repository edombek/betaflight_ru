---
id: IFLIGHT_F405_TWING
---

# IFlightF4 Twin Gyro {#iflightf4-twin-gyro}

> **IFlightF4_TWIN_G : Real Twin Gyroscopes.**
>
> **This Flight Controller can operate simultaneously with real dual gyroscopes to provide better flight performance for FPV player.**

## Возможности {#features}

- Процессоры и датчики

  - _MCU:_ STM32F405RGT6
  - IMU_1: ICM20689(0 deg)
  - IMU_2: ICM20689(90 deg)
  - _OSD:_ BetaFlight OSD (AT7456E подключён через SPI2)
  - Blackbox: FLASH M25Q256 (connected via SPI3)

- 4 DShot outputs

- USB VCP and boot select button on board (for DFU)

- Последовательный интерфейс LED (LED_STRIP)

- VBAT / CURR sensors input

- Suppose IRC Tramp / Smart audio / FPV Camera Control / FPORT/telemetry

- Поддержка SBus, Spektrum1024/2048, PPM. Внешние инверторы не нужны (встроены).

## Фотографии {#photos}

![IFlightF4_TWIN_G](images/IFlightF4_TWIN_G.png)

![IFlightF4_TWIN_G-Botton](images/IFlightF4_TWIN_G-Botton.png)

![IFlightF4_TWIN_G-Top](images/IFlightF4_TWIN_G-Top.png)

## Распиновка {#pinout}

### У всех UART есть площадки на плате {#all-uarts-have-pad-on-board}

| Значение | Идентификатор |  RX  |  TX  | Примечания |
| :------: | :-----------: | :--: | :--: | :--------: |
|    1     |    USART1     | PA10 | PA9  |            |
|    2     |    USART2     | PA3  | PA2  |  Rx input  |
|    3     |    USART3     | PB11 | PB10 |            |
|    6     |    USART6     | PC7  | PC6  |            |

### Выход бипера/LED {#buzzerled-output}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| :------: | :-----------: | :-----: | :-----: | :--------: |
|    1     |     LED0      |   LED   |   PB5   |            |
|    2     |    BEEPER     |  BEEP   |   PB4   |            |

### Вход VBAT, вход тока, аналоговый вход RSSI {#vbat-input-current-input-analog-rssi-input}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| :------: | :-----------: | :-----: | :-----: | :--------: |
|    1     |     ADC1      |  VBAT   |   PC2   |            |
|    2     |     ADC1      | CURRENT |   PC1   |            |

### PWM Input & PWM Output {#pwm-input--pwm-output}

| Значение | Идентификатор |   Функция   | Контакт | Примечания |
| :------: | :-----------: | :---------: | :-----: | :--------: |
|    1     |   TIM9_CH2    |     PPM     |   PA3   |            |
|    2     |   TIM3_CH3    |   Motor1    |   PB0   |            |
|    3     |   TIM3_CH4    |   Motor2    |   PB1   |            |
|    4     |   TIM8_CH4    |   Motor5    |   PC9   |            |
|    5     |   TIM8_CH3    |   Motor6    |   PC8   |            |
|    6     |   TIM4_CH1    |  LED STRIP  |   PB6   |            |
|    7     |   TIM5_CH1    | CAM Control |   PA0   |            |

### Гироскоп и акселерометр ICM20689 {#gyro--acc-icm20689}

| Значение | Идентификатор | Функция | Контакт |   Примечания   |
| :------: | :-----------: | :-----: | :-----: | :------------: |
|    1     |     SPI1      |   SCK   |   PA5   |    ICM20689    |
|    2     |     SPI1      |  MISO   |   PA6   |    ICM20689    |
|    3     |     SPI1      |  MOSI   |   PA7   |    ICM20689    |
|    4     |      IO       |   CS1   |   PA4   | ICM20689_A_CS  |
|    5     |      IO       |   CS2   |   PC3   | ICM20689_B_CS  |
|    6     |      IO       |  INT1   |   PC4   | ICM20689_A_INT |
|    7     |      IO       |  INT2   |   PA8   | ICM20689_B_INT |

### OSD MAX7456 {#osd-max7456}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| :------: | :-----------: | :-----: | :-----: | :--------: |
|    1     |     SPI2      |   SCK   |  PB13   |            |
|    2     |     SPI2      |  MISO   |  PB14   |            |
|    3     |     SPI2      |  MOSI   |  PB15   |            |
|    4     |     SPI2      |   CS    |  PB12   |            |

### Флеш-память Blackbox {#flash-blackbox}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| :------: | :-----------: | :-----: | :-----: | :--------: |
|    1     |     SPI3      |   SCK   |  PC10   |            |
|    2     |     SPI3      |  MISO   |  PC11   |            |
|    3     |     SPI3      |  MOSI   |  PC12   |            |
|    4     |     SPI3      |   CS    |  PA15   |            |

### SWD {#swd}

| Контакт | Функция | Примечания |
| :-----: | :-----: | :--------: |
|    1    |  SWCLK  |    PAD     |
|    2    |  Земля  |    PAD     |
|    3    |  SWDIO  |    PAD     |
|    4    |   3V3   |    PAD     |
