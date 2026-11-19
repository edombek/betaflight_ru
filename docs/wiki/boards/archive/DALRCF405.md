# DALRCF405 {#dalrcf405}

Эта плата использует микроконтроллер STM32F405RGT6 и имеет следующие возможности:

- 1024 КБ флеш-памяти, 192 КБ RAM, CPU 168 МГц/210 DMIPS

- SPI-флеш-память 16 МБ для логирования данных
- USB VCP и кнопка выбора загрузчика на плате (для DFU)
- Стабильная стабилизация напряжения, DCDC BEC 9V/2A для VTX/камеры и т. п. Переключение 5v/9v перемычкой
- Последовательный интерфейс LED (LED_STRIP)
- Вход датчиков VBAT/CURR/RSSI
- Поддержка IRC Tramp/SmartAudio/FPV Camera Control/FPORT/телеметрии
- Поддержка SBus, Spektrum1024/2048, PPM. Внешние инверторы не нужны (встроены).
- Поддержка подключения устройств I2C (баро/компас/OLED и т. п.)
- Поддержка GPS

### У всех UART есть площадки на плате {#all-uarts-have-pad-on-board}

| Значение | Идентификатор | RX   | TX   | Примечания                         |
| -------- | ------------- | ---- | ---- | ---------------------------------- |
| 1        | USART1        | PB7  | PA9  | PB7 FOR SBUS IN(inverter build in) |
| 2        | USART2        | PA3  | PA2  | PAD USE FOR TRAMP/SmartAudio       |
| 3        | USART3        | PB11 | PB10 | USE FOR GPS                        |
| 4        | USART4        | PA1  | PA0  | PA0 FOR RSSI/FPORT/TEL etc         |
| 5        | USART5        | PD2  | PC12 | PAD                                |

### Порт I2C вместе с GPS. Используется для баро или компаса и т. п. {#i2c-with-gps-port-togetheruse-for-baro-or-compass-etc}

| Значение | Идентификатор | Функция | Контакт | Примечания    |
| -------- | ------------- | ------- | ------- | ------------- |
| 1        | I2C1          | SDA     | PB9     | с выводом GPS |
| 2        | I2C1          | SCL     | PB8     | с выводом GPS |

### Выход бипера/LED {#buzzerled-output}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| -------- | ------------- | ------- | ------- | ---------- |
| 1        | LED0          | LED     | PC14    |
| 2        | BEEPER        | BEE     | PC13    |

### Вход VBAT с делителем 1/10, вход сигнала тока, аналоговый/цифровой вход RSSI {#vbat-input-with-110-divider-ratiocurrent-signal-inputanalogdigit-rssi-input}

| Значение | Идентификатор | Функция | Контакт | Примечания                                              |
| -------- | ------------- | ------- | ------- | ------------------------------------------------------- |
| 1        | ADC1          | VBAT    | PC2     | DMA2_Stream0                                            |
| 2        | ADC1          | CURR    | PC1     | DMA2_Stream0                                            |
| 3        | ADC1          | RSSI    | PA0     | DMA2_Stream0                                            |
| 4        | ADC1          | extend  | PC0     | DMA2_Stream0, расширение для других датчиков (площадка) |

### 8 выходов, 1 вход PPM {#8-outputs-1-ppm-input}

| Значение | Идентификатор | Функция | Контакт | Примечания               |
| -------- | ------------- | ------- | ------- | ------------------------ |
| 1        | TIM12_CH2     | PPM     | PB15    | PPM                      |
| 2        | TIM3_CH3      | OUPUT1  | PB0     | DMA1_Stream7             |
| 3        | TIM8_CH1      | OUPUT2  | PC6     | DMA2_Stream2             |
| 4        | TIM1_CH3      | OUPUT3  | PA10    | DMA2_Stream6             |
| 5        | TIM1_CH1      | OUPUT4  | PA8     | DMA2_Stream1             |
| 6        | TIM8_CH3      | OUPUT5  | PC8     | DMA2_Stream4             |
| 7        | TIM3_CH4      | OUPUT6  | PB1     | DMA1_Stream2             |
| 8        | TIM3_CH2      | OUPUT7  | PC7     | DMA1_Stream5 NO PAD      |
| 9        | TIM8_CH4      | OUPUT8  | PC9     | DMA2_Stream7 NO PAD      |
| 10       | TIM4_CH1      | PWM     | PB6     | DMA1_Stream0 LED_STRIP   |
| 11       | TIM2_CH1      | PWM     | PA5     | FPV Camera Control(FCAM) |

### Gyro & ACC ,suppose ICM20689/MPU6000 {#gyro--acc-suppose-icm20689mpu6000}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| -------- | ------------- | ------- | ------- | ---------- |
| 1        | SPI1          | SCK     | PB3     |
| 2        | SPI1          | MISO    | PA6     |
| 3        | SPI1          | MOSI    | PA7     |
| 4        | SPI1          | CS      | PC4     |

### OSD MAX7456 {#osd-max7456}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| -------- | ------------- | ------- | ------- | ---------- |
| 1        | SPI3          | SCK     | PC10    |
| 2        | SPI3          | MISO    | PC11    |
| 3        | SPI3          | MOSI    | PB5     |
| 4        | SPI3          | CS      | PA15    |

### Флеш-память 16 Мбайт {#16mbyte-flash}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| -------- | ------------- | ------- | ------- | ---------- |
| 1        | SPI2          | SCK     | PB13    |
| 2        | SPI2          | MISO    | PB14    |
| 3        | SPI2          | MOSI    | PC3     |
| 4        | SPI2          | CS      | PB12    |

### SWD {#swd}

| Контакт | Функция | Примечания |
| ------- | ------- | ---------- |
| 1       | SWCLK   | PAD        |
| 2       | Земля   | PAD        |
| 3       | SWDIO   | PAD        |
| 4       | 3V3     | PAD        |

###Разработчики

- nyway &DALRC
