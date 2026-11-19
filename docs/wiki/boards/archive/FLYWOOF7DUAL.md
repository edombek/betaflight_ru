# FLYWOOF7DUAL {#flywoof7dual}

Эта плата использует микроконтроллер STM32F722RET6 и имеет следующие возможности:

- Высокопроизводительный MCU ARM Cortex-M7 с DSP и FPU, 512 КБ флеш-памяти
- CPU 216 МГц, 462 DMIPS/2.14 DMIPS/МГц (Dhrystone 2.1), инструкции DSP, Art Accelerator, кэш L1, SDRAM
  DUAL gyro MPU6000 and ICM20689,could choose mpu6000,more stable and smooth.Or choose ICM20689,higher rate(32K/32K).Choose on CLI mode,experience different feature gyro on same board
- SPI-флеш-память 16 МБ для логирования данных
- USB VCP и кнопка выбора загрузчика на плате (для DFU)
- Стабильная стабилизация напряжения, DCDC BEC 9V/2A для VTX/камеры и т. п. Переключение 5v/9v перемычкой
- Последовательный интерфейс LED (LED_STRIP)
- Вход датчиков VBAT/CURR/RSSI
- Поддержка IRC Tramp/SmartAudio/FPV Camera Control/FPORT/телеметрии
- Поддержка SBus, Spektrum1024/2048, PPM. Внешние инверторы не нужны (встроены).
- Поддержка подключения устройств I2C (баро/компас/OLED и т. п.) (разъём)
- Поддержка GPS (разъём)

### У всех UART есть площадки на плате {#all-uarts-have-pad-on-board}

| Значение | Идентификатор | RX   | TX   | Примечания                     |
| -------- | ------------- | ---- | ---- | ------------------------------ |
| 1        | USART1        | PA10 | PA9  | FOR SBUS IN(inverter build in) |
| 2        | USART2        | PA3  | PA2  | USE FOR TRAMP/SmartAudio       |
| 3        | USART3        | PB11 | PB10 | USE FOR GPS                    |
| 4        | USART4        | PA1  | PA0  | PAD USE FOR TRAMP/SmartAudio   |
| 5        | USART5        | PD2  | PC12 | PAD ESC sensor                 |
| 6        | USART6        | PC7  | PC6  | PAD                            |

### Порт I2C вместе с GPS. Используется для баро или компаса и т. п. {#i2c-with-gps-port-togetheruse-for-baro-or-compass-etc}

| Значение | Идентификатор | Функция | Контакт | Примечания      |
| -------- | ------------- | ------- | ------- | --------------- |
| 1        | I2C1          | SDA     | PB7     | with GPS outlet |
| 2        | I2C1          | SCL     | PB6     | with GPS outlet |

### Выход бипера/LED {#buzzerled-output}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| -------- | ------------- | ------- | ------- | ---------- |
| 1        | LED0          | LED     | PC15    |
| 2        | BEEPER        | BEE     | PC14    |

### Вход VBAT с делителем 1/10, вход сигнала тока, аналоговый/цифровой вход RSSI {#vbat-input-with-110-divider-ratiocurrent-signal-inputanalogdigit-rssi-input}

| Значение | Идентификатор | Функция | Контакт | Примечания   |
| -------- | ------------- | ------- | ------- | ------------ |
| 1        | ADC1          | VBAT    | PC1     | DMA2_Stream0 |
| 2        | ADC1          | CURR    | PC0     | DMA2_Stream0 |
| 3        | ADC1          | RSSI    | PC2     | DMA2_Stream0 |

### 6 Outputs, 1 PPM input {#6-outputs-1-ppm-input}

| Значение | Идентификатор | Функция | Контакт | Примечания   |
| -------- | ------------- | ------- | ------- | ------------ |
| 1        | TIM11_CH1     | PPM     | PB9     | PPM          |
| 2        | TIM3_CH4      | OUPUT1  | PB1     | DMA1_Stream2 |
| 3        | TIM3_CH1      | OUPUT2  | PB4     | DMA1_Stream4 |
| 4        | TIM2_CH2      | OUPUT3  | PB3     | DMA1_Stream6 |
| 5        | TIM2_CH1      | OUPUT4  | PA15    | DMA1_Stream5 |
| 6        | TIM8_CH3      | OUPUT5  | PC8     | DMA2_Stream4 |
| 7        | TIM8_CH4      | OUPUT6  | PC9     | DMA2_Stream1 |
| 8        | TIM1_CH1      | LED     | PA8     | LED STRIP    |
| 9        | TIM4_CH3      | PWM     | PB8     | FC CAM       |

| 10 | TIM8_CH3 | LED | PC8 | DMA2_Stream2 LED_STRIP
| 11 | TIM1_CH2 | PWM | PA9 | FPV Camera Control(FCAM)

### Гироскоп и акселерометр ICM20689 {#gyro--acc-icm20689}

| Значение | Идентификатор | Функция | Контакт | Примечания         |
| -------- | ------------- | ------- | ------- | ------------------ |
| 1        | SPI1          | SCK     | PA5     | MPU6000 & ICM20689 |
| 2        | SPI1          | MISO    | PA6     | MPU6000 & ICM20689 |
| 3        | SPI1          | MOSI    | PA7     | MPU6000 & ICM20689 |
| 4        | SPI1          | CS1     | PA4     | MPU6000            |
| 5        | SPI1          | CS2     | PB2     | ICM20689           |
| 6        | SPI1          | INT1    | PC3     | MPU6000            |
| 7        | SPI1          | INT2    | PC4     | ICM20689           |

### OSD MAX7456 {#osd-max7456}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| -------- | ------------- | ------- | ------- | ---------- |
| 1        | SPI2          | SCK     | PB13    |
| 2        | SPI2          | MISO    | PB14    |
| 3        | SPI2          | MOSI    | PB15    |
| 4        | SPI2          | CS      | PB12    |

### Флеш-память 16 Мбайт {#16mbyte-flash}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| -------- | ------------- | ------- | ------- | ---------- |
| 1        | SPI3          | SCK     | PC10    |
| 2        | SPI3          | MISO    | PC11    |
| 3        | SPI3          | MOSI    | PB5     |
| 4        | SPI3          | CS      | PC13    |

### SWD {#swd}

| Контакт | Функция | Примечания |
| ------- | ------- | ---------- |
| 1       | SWCLK   | PAD        |
| 2       | Земля   | PAD        |
| 3       | SWDIO   | PAD        |
| 4       | 3V3     | PAD        |

- FLYWOO TECH
- www.flywoo.net
