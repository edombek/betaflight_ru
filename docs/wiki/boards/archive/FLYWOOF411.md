# FLYWOOF411 {#flywoof411}

This board use the STM32F411CEU6 microcontroller and have the following features:

- SPI-флеш-память 16 МБ для логирования данных
- USB VCP и кнопка выбора загрузчика на плате (для DFU)
- Stable voltage regulation,9V/1.5A DCDC BEC for VTX/camera etc.And could select 5v/9v with pad
- Последовательный интерфейс LED (LED_STRIP)
- Вход датчиков VBAT/CURR/RSSI
- Поддержка IRC Tramp/SmartAudio/FPV Camera Control/FPORT/телеметрии
- Поддержка SBus, Spektrum1024/2048, PPM. Внешние инверторы не нужны (встроены).
- Поддержка подключения устройств I2C (баро/компас/OLED и т. п.)
- Поддержка GPS

### У всех UART есть площадки на плате {#all-uarts-have-pad-on-board}

| Значение | Идентификатор | RX  | TX  | Примечания                     |
| -------- | ------------- | --- | --- | ------------------------------ |
| 1        | USART1        | PB7 | PB6 | FOR SBUS IN(inverter build in) |
| 2        | USART2        | PA3 | PA2 | FOR VTX SM/IRC ETC             |

### Порт I2C вместе с GPS. Используется для баро или компаса и т. п. {#i2c-with-gps-port-togetheruse-for-baro-or-compass-etc}

| Значение | Идентификатор | Функция | Контакт | Примечания      |
| -------- | ------------- | ------- | ------- | --------------- |
| 1        | I2C1          | SDA     | PB9     | with GPS outlet |
| 2        | I2C1          | SCL     | PB8     | with GPS outlet |

### Выход бипера/LED {#buzzerled-output}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| -------- | ------------- | ------- | ------- | ---------- |
| 1        | LED0          | LED     | PC13    |
| 2        | BEEPER        | BEE     | PC14    |

### Вход VBAT с делителем 1/10, вход сигнала тока, аналоговый/цифровой вход RSSI {#vbat-input-with-110-divider-ratiocurrent-signal-inputanalogdigit-rssi-input}

| Значение | Идентификатор | Функция | Контакт | Примечания   |
| -------- | ------------- | ------- | ------- | ------------ |
| 1        | ADC1          | VBAT    | PA0     | DMA2_Stream0 |
| 2        | ADC1          | CURR    | PA1     | DMA2_Stream0 |
| 3        | ADC1          | RSSI    | PB1     | DMA2_Stream0 |

### 8 выходов, 1 вход PPM {#8-outputs-1-ppm-input}

| Значение | Идентификатор | Функция | Контакт | Примечания   |
| -------- | ------------- | ------- | ------- | ------------ |
| 1        | TIM9_CH1      | PPM     | PA2     | PPM          |
| 2        | TIM1_CH1      | OUPUT1  | PA8     | DMA2_Stream1 |
| 3        | TIM1_CH2      | OUPUT2  | PA9     | DMA2_Stream2 |
| 4        | TIM1_CH3      | OUPUT3  | PA10    | DMA2_Stream6 |
| 5        | TIM3_CH3      | OUPUT4  | PB0     | DMA1_Stream7 |
| 6        | TIM3_CH1      | OUPUT5  | PB4     | DMA1_Stream4 |
| 7        | TIM3_CH4      | ANY     | PB1     | DMA1_Stream2 |
| 8        | TIM5_CH4      | ANY     | PA3     | DMA1_Stream3 |
| 9        | TIM2_CH3      | CAM_C   | PB10    | DMA1_Stream1 |
| 10       | TIM2_CH4      | LED     | PB11    | DMA1_Stream6 |

### Гироскоп и акселерометр ICM20689 {#gyro--acc-icm20689}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| -------- | ------------- | ------- | ------- | ---------- |
| 1        | SPI1          | SCK     | PA5     |
| 2        | SPI1          | MISO    | PA6     |
| 3        | SPI1          | MOSI    | PA7     |
| 4        | SPI1          | CS      | PA4     |

### OSD MAX7456 {#osd-max7456}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| -------- | ------------- | ------- | ------- | ---------- |
| 1        | SPI3          | SCK     | PB13    |
| 2        | SPI3          | MISO    | PB14    |
| 3        | SPI3          | MOSI    | PB15    |
| 4        | SPI3          | CS      | PB12    |

### Флеш-память 16 Мбайт {#16mbyte-flash}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| -------- | ------------- | ------- | ------- | ---------- |
| 1        | SPI3          | SCK     | PB13    |
| 2        | SPI3          | MISO    | PB14    |
| 3        | SPI3          | MOSI    | PB15    |
| 4        | SPI3          | CS      | PB2     |

### SWD {#swd}

| Контакт | Функция | Примечания |
| ------- | ------- | ---------- |
| 1       | SWCLK   | PAD        |
| 2       | Земля   | PAD        |
| 3       | SWDIO   | PAD        |
| 4       | 3V3     | PAD        |

- FLYWOO TECH
