# DALRCF722DUAL {#dalrcf722dual}

The DALRCF722DUAL described here:

Эта плата использует микроконтроллер STM32F722RET6 и имеет следующие возможности:

- Высокопроизводительный MCU ARM Cortex-M7 с DSP и FPU, 512 КБ флеш-памяти
- CPU 216 МГц, 462 DMIPS/2.14 DMIPS/МГц (Dhrystone 2.1), инструкции DSP, Art Accelerator, кэш L1, SDRAM
- DUAL gyro MPU6000 and ICM20602,could choose mpu6000,more stable and smooth.Or choose ICM20602,higher rate(32K/32K).Choose on CLI mode,experience different feature gyro on same board
- OSD на плате
- SPI-флеш-память 16 МБ на плате для логирования данных
- USB VCP и кнопка выбора загрузчика на плате (для DFU)
- Stable voltage regulation,DUAL BEC 5v/2.5A and 10v/2A for VTX/camera etc.And could select 5v/10v with pad
- Последовательный интерфейс LED (LED_STRIP)
- Вход датчиков VBAT/CURR/RSSI
- Поддержка IRC Tramp/SmartAudio/FPV Camera Control/FPORT/телеметрии
- Supports SBus(built-in inverters), Spektrum1024/2048, PPM
- Поддержка подключения устройств I2C (баро/компас/OLED и т. п.) (разъём)
- Поддержка GPS (разъём)

### У всех UART есть площадки на плате {#all-uarts-have-pad-on-board}

| Значение | Идентификатор | RX   | TX   | Примечания                             |
| -------- | ------------- | ---- | ---- | -------------------------------------- |
| 1        | USART1        | PB7  | PB6  | PB7 FOR SBUS IN(inverter build in)/PPM |
| 2        | USART2        | PA3  | PA2  | PAD USE FOR TRAMP/SmartAudio           |
| 3        | USART3        | PC11 | PC10 | USE FOR GPS                            |
| 4        | USART4        | PA1  | PA0  | PA0 FOR RSSI/FPORT/TEL etc             |
| 5        | USART5        | PD2  | PC12 | PAD                                    |

### Порт I2C вместе с GPS. Используется для баро или компаса и т. п. {#i2c-with-gps-port-togetheruse-for-baro-or-compass-etc}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| -------- | ------------- | ------- | ------- | ---------- |
| 1        | I2C1          | SDA     | PB9     |
| 2        | I2C1          | SCL     | PB8     |

### Выход бипера/LED {#buzzerled-output}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| -------- | ------------- | ------- | ------- | ---------- |
| 1        | LED0          | LED     | PC14    | On board   |
| 2        | BEEPER        | BEE     | PC13    | Pad        |

### Вход VBAT с делителем 1/10, вход сигнала тока, аналоговый/цифровой вход RSSI {#vbat-input-with-110-divider-ratiocurrent-signal-inputanalogdigit-rssi-input}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| -------- | ------------- | ------- | ------- | ---------- |
| 1        | ADC1          | VBAT    | PC1     |
| 2        | ADC1          | CURR    | PC0     |
| 3        | ADC1          | RSSI    | PA0     |

### 8 Outputs {#8-outputs}

| Значение | Идентификатор | Функция | Контакт | Примечания               |
| -------- | ------------- | ------- | ------- | ------------------------ |
| 1        | TIM4_CH2      | PPM     | PB7     | PPM                      |
| 2        | TIM8_CH1      | OUPUT1  | PC6     | DMA                      |
| 3        | TIM8_CH2      | OUPUT2  | PC7     | DMA                      |
| 4        | TIM8_CH3      | OUPUT3  | PC8     | DMA                      |
| 5        | TIM8_CH4      | OUPUT4  | PC9     | DMA                      |
| 6        | TIM1_CH1      | OUPUT5  | PA8     | DMA                      |
| 7        | TIM1_CH2      | OUPUT6  | PA9     | DMA                      |
| 8        | TIM1_CH3      | OUPUT7  | PA10    | DMA NO PAD               |
| 9        | TIM2_CH4      | OUPUT8  | PB11    | NO PAD                   |
| 10       | TIM2_CH1      | PWM     | PA15    | DMA LED_STRIP            |
| 11       | TIM3_CH4      | PWM     | PB1     | FPV Camera Control(FCAM) |

### Гироскоп и акселерометр, поддержка ICM20602 и MPU6000 {#gyro--acc-support-icm20602-and-mpu6000}

| Значение | Идентификатор | Функция | Контакт | Примечания         |
| -------- | ------------- | ------- | ------- | ------------------ |
| 1        | SPI1          | SCK     | PA5     | MPU6000 & ICM20602 |
| 2        | SPI1          | MISO    | PA6     | MPU6000 & ICM20602 |
| 3        | SPI1          | MOSI    | PA7     | MPU6000 & ICM20602 |
| 4        | SPI1          | CS1     | PB0     | MPU6000            |
| 5        | SPI1          | CS2     | PA4     | ICM20602           |
| 6        | SPI1          | INT1    | PB10    | MPU6000            |
| 7        | SPI1          | INT2    | PC4     | ICM20602           |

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
| 1        | SPI3          | SCK     | PB3     |
| 2        | SPI3          | MISO    | PB4     |
| 3        | SPI3          | MOSI    | PB4     |
| 4        | SPI3          | CS      | PB2     |

### SWD {#swd}

| Контакт | Функция | Примечания |
| ------- | ------- | ---------- |
| 1       | SWCLK   | PAD        |
| 2       | Земля   | PAD        |
| 3       | SWDIO   | PAD        |
| 4       | 3V3     | PAD        |

![DALRCF722DUAL top](images/DALRCF722DUAL-Top.png)
![DALRCF722DUAL bottom](images/DALRCF722DUAL-Botton.jpg)

###Разработчики

- ZhengNyway(nyway@vip.qq.com)
