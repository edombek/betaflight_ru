# FLYWOOF405 {#flywoof405}

Эта плата использует микроконтроллер STM32F405RGT6 и имеет следующие возможности:

- 1024 КБ флеш-памяти, 192 КБ RAM, CPU 168 МГц/210 DMIPS

- SPI-флеш-память 16 МБ для логирования данных
- USB VCP и кнопка выбора загрузчика на плате (для DFU)
- Стабильное регулирование напряжения, DCDC BEC 9V/1.5A для VTX/камеры и т. п. Переключение 5v/9v перемычкой
- Последовательный интерфейс LED (LED_STRIP)
- Вход датчиков VBAT/CURR/RSSI
- Поддержка IRC Tramp/SmartAudio/FPV Camera Control/FPORT/телеметрии
- Поддержка SBus, Spektrum1024/2048, PPM. Внешние инверторы не нужны (встроены).
- Поддержка подключения устройств I2C (баро/компас/OLED и т. п.)
- Поддержка GPS

### У всех UART есть площадки на плате {#all-uarts-have-pad-on-board}

| Значение | Идентификатор | RX   | TX   | Примечания                        |
| -------- | ------------- | ---- | ---- | --------------------------------- |
| 1        | USART1        | PA10 | PB6  | ДЛЯ smartport/FPORT/TEL и т. п.   |
| 2        | USART3        | PB11 | PB10 | ДЛЯ SBUS IN (встроенный инвертор) |
| 3        | USART4        | PA1  | PA0  | ПЛОЩАДКА ДЛЯ TRAMP/SmartAudio     |
| 4        | USART5        | PD2  | /    | ПЛОЩАДКА для датчика ESC          |
| 5        | USART6        | PC7  | PC6  | ПЛОЩАДКА ДЛЯ GPS/BLE и т. п.      |

### Порт I2C вместе с GPS. Используется для баро или компаса и т. п. {#i2c-with-gps-port-togetheruse-for-baro-or-compass-etc}

| Значение | Идентификатор | Функция | Контакт | Примечания      |
| -------- | ------------- | ------- | ------- | --------------- |
| 1        | I2C1          | SDA     | PB9     | with GPS outlet |
| 2        | I2C1          | SCL     | PB8     | with GPS outlet |

### Выход бипера/LED {#buzzerled-output}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| -------- | ------------- | ------- | ------- | ---------- |
| 1        | LED0          | LED     | PC14    |
| 2        | BEEPER        | BEE     | PC13    |

### Вход VBAT с делителем 1/10, вход сигнала тока, аналоговый/цифровой вход RSSI {#vbat-input-with-110-divider-ratiocurrent-signal-inputanalogdigit-rssi-input}

| Значение | Идентификатор | Функция | Контакт | Примечания   |
| -------- | ------------- | ------- | ------- | ------------ |
| 1        | ADC1          | VBAT    | PC3     | DMA2_Stream0 |
| 2        | ADC1          | CURR    | PC2     | DMA2_Stream0 |
| 3        | ADC1          | RSSI    | PC1     | DMA2_Stream0 |

### 8 выходов, 1 вход PPM {#8-outputs-1-ppm-input}

| Значение | Идентификатор | Функция | Контакт | Примечания               |
| -------- | ------------- | ------- | ------- | ------------------------ |
| 1        | TIM10_CH1     | PPM     | PB7     | PPM                      |
| 2        | TIM3_CH3      | OUPUT1  | PB0     | DMA1_Stream7             |
| 3        | TIM3_CH4      | OUPUT2  | PB1     | DMA1_Stream2             |
| 4        | TIM2_CH4      | OUPUT3  | PA3     | DMA1_Stream6             |
| 5        | TIM2_CH3      | OUPUT4  | PA2     | DMA1_Stream1             |
| 6        | TIM3_CH2      | OUPUT5  | PB5     | DMA1_Stream5             |
| 7        | TIM4_CH2      | OUPUT6  | PB7     | DMA1_Stream3             |
| 8        | TIM8_CH4      | OUPUT7  | PC9     | DMA2_Stream7             |
| 9        | TIM3_CH1      | OUPUT8  | PB4     | DMA1_Stream4             |
| 10       | TIM8_CH3      | LED     | PC8     | DMA2_Stream2 LED_STRIP   |
| 11       | TIM1_CH2      | PWM     | PA9     | FPV Camera Control(FCAM) |

### Гироскоп и акселерометр ICM20689 {#gyro--acc-icm20689}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| -------- | ------------- | ------- | ------- | ---------- |
| 1        | SPI1          | SCK     | PA5     |
| 2        | SPI1          | MISO    | PA6     |
| 3        | SPI1          | MOSI    | PA7     |
| 4        | SPI1          | CS      | PC4     |

### OSD MAX7456 {#osd-max7456}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| -------- | ------------- | ------- | ------- | ---------- |
| 1        | SPI3          | SCK     | PC10    |
| 2        | SPI3          | MISO    | PC11    |
| 3        | SPI3          | MOSI    | PC12    |
| 4        | SPI3          | CS      | PB14    |

### Флеш-память 16 Мбайт {#16mbyte-flash}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| -------- | ------------- | ------- | ------- | ---------- |
| 1        | SPI3          | SCK     | PC10    |
| 2        | SPI3          | MISO    | PC11    |
| 3        | SPI3          | MOSI    | PC12    |
| 4        | SPI3          | CS      | PB3     |

### SWD {#swd}

| Контакт | Функция | Примечания |
| ------- | ------- | ---------- |
| 1       | SWCLK   | PAD        |
| 2       | Земля   | PAD        |
| 3       | SWDIO   | PAD        |
| 4       | 3V3     | PAD        |

- FLYWOO TECH
