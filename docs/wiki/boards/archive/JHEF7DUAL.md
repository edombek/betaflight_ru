# JHEF7DUAL {#jhef7dual}

## Возможности {#features}

- Процессоры и датчики
  - _MCU:_ STM32F722RET6
  - _IMU:_ ICM20689 (гироскоп 1) и MPU6000 (гироскоп 2), подключены через SPI1
  - _Баро:_ BMP280 (подключён через I2C1)
  - _OSD:_ BetaFlight OSD (AT7456E подключён через SPI2)
- _Blackbox:_ флеш-память M25P16 (подключена через SPI3)
- 6 UART (1, 2, 3, 4, 5, 6)
- 8 выходов DShot
- 2 PINIO (переключатель питания VTX/user1 и переключатель камер/user2)
- USB VCP и кнопка выбора загрузчика на плате (для DFU)
- Последовательный интерфейс LED (LED_STRIP)
- Вход датчиков VBAT / CURR / RSSI
- Поддержка IRC Tramp / Smart Audio / FPV Camera Control / FPORT/телеметрии
- Поддержка SBus, Spektrum1024/2048, PPM. Внешние инверторы не нужны (встроены).
- Поддержка подключения устройств I2C (компас / OLED и т. п.)
- Поддержка GPS

## Распиновка {#pinout}

### У всех UART есть площадки на плате {#all-uarts-have-pad-on-board}

| Значение | Идентификатор |  RX  |  TX  |            Примечания             |
| :------: | :-----------: | :--: | :--: | :-------------------------------: |
|    1     |    USART1     | PA10 | PA9  | ДЛЯ SBUS IN (встроенный инвертор) |
|    2     |    USART2     | PA3  | PA2  |       ДЛЯ TRAMP/SmartAudio        |
|    3     |    USART3     | PB11 | PB10 |              ДЛЯ GPS              |
|    4     |    USART4     | PA1  | PA0  |   ПЛОЩАДКА ДЛЯ TRAMP/SmartAudio   |
|    5     |    USART5     | PD2  | PC12 |     ПЛОЩАДКА для датчика ESC      |
|    6     |    USART6     | PC7  | PC6  |             ПЛОЩАДКА              |

### Порт I2C вместе с GPS. Используется для баро или компаса и т. п. {#i2c-with-gps-port-togetheruse-for-baro-or-compass-etc}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| :------: | :-----------: | :-----: | :-----: | :--------: |
|    1     |     I2C1      |   SDA   |   PB7   |            |
|    2     |     I2C1      |   SCL   |   PB6   |            |

### Выход бипера/LED {#buzzerled-output}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| :------: | :-----------: | :-----: | :-----: | :--------: |
|    1     |     LED0      |   LED   |  PA15   |            |
|    2     |    BEEPER     |   BEE   |  PC15   |            |

### Вход VBAT, вход тока, аналоговый вход RSSI {#vbat-input-current-input-analog-rssi-input}

| Значение | Идентификатор | Функция | Контакт |  Примечания  |
| :------: | :-----------: | :-----: | :-----: | :----------: |
|    1     |     ADC1      |  VBAT   |   PC2   | DMA2_Stream0 |
|    2     |     ADC1      |  CURR   |   PC1   | DMA2_Stream0 |
|    3     |     ADC1      |  RSSI   |   PC0   | DMA2_Stream0 |

### Вход PWM и выход PWM {#pwm-input--pwm-output}

| Значение | Идентификатор | Функция | Контакт |  Примечания  |
| :------: | :-----------: | :-----: | :-----: | :----------: |
|    1     |   TIM9_CH2    |   PPM   |   PA3   |     PPM      |
|    2     |   TIM3_CH3    | Motor1  |   PB0   | DMA1_Stream2 |
|    3     |   TIM3_CH4    | Motor2  |   PB1   | DMA1_Stream2 |
|    4     |   TIM3_CH1    | Motor3  |   PB4   | DMA1_Stream4 |
|    5     |   TIM2_CH2    | Motor4  |   PB3   | DMA1_Stream6 |
|    7     |   TIM8_CH4    | Motor5  |   PC9   | DMA2_Stream1 |
|    8     |   TIM8_CH3    | Motor6  |   PC8   | DMA2_Stream4 |
|    9     |   TIM1_CH1    |   LED   |   PA8   |  LED-лента   |
|    10    |   TIM4_CH3    |   ANY   |   PB8   |    FC CAM    |

### Гироскоп и акселерометр ICM20689 {#gyro--acc-icm20689}

| Значение | Идентификатор | Функция | Контакт |     Примечания     |
| :------: | :-----------: | :-----: | :-----: | :----------------: |
|    1     |     SPI1      |   SCK   |   PA5   | MPU6000 & ICM20689 |
|    2     |     SPI1      |  MISO   |   PA6   | MPU6000 & ICM20689 |
|    3     |     SPI1      |  MOSI   |   PA7   | MPU6000 & ICM20689 |
|    4     |     SPI1      |   CS2   |   PA4   |      MPU6000       |
|    5     |     SPI1      |   CS1   |   PB2   |      ICM20689      |
|    6     |     SPI1      |  INT2   |   PC3   |      MPU6000       |
|    7     |     SPI1      |  INT1   |   PC4   |      ICM20689      |

### OSD MAX7456 {#osd-max7456}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| :------: | :-----------: | :-----: | :-----: | :--------: |
|    1     |     SPI2      |   SCK   |  PB13   |            |
|    2     |     SPI2      |  MISO   |  PB14   |            |
|    3     |     SPI2      |  MOSI   |  PB15   |            |
|    4     |     SPI2      |   CS    |  PB12   |            |

### Флеш-память 2 МБ {#2mb-flash}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| :------: | :-----------: | :-----: | :-----: | :--------: |
|    1     |     SPI3      |   SCK   |  PC10   |            |
|    2     |     SPI3      |  MISO   |  PC11   |            |
|    3     |     SPI3      |  MOSI   |   PB5   |            |
|    4     |     SPI3      |   CS    |  PC13   |            |

### SWD {#swd}

| Контакт | Функция | Примечания |
| :-----: | :-----: | :--------: |
|    1    |  SWCLK  |    PAD     |
|    2    |  Земля  |    PAD     |
|    3    |  SWDIO  |    PAD     |
|    4    |   3V3   |    PAD     |

## Разработчики {#designers}

- JHE_FPV
