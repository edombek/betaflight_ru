# VIVAF4AIO {#vivaf4aio}

VIVAF4AIO описан здесь:
https://team-blacksheep.com/products/prod:viva_f4_fc

- Процессор STM32 F4
- Гироскоп ICM20602, барометр BMP280
- BEC 5V 3A, 3.3V 0.5A
- Вход питания от батареи 2S–6S
- OSD Betaflight
- Память BlackBox 16 МБ
- Разъём Plug & Play для 4-in-1 ESC VivaFPV с телеметрией и датчиком тока
- Разъём Plug & Play для TBS Unify Pro HV (7 контактов)
- Совместимость с прямой пайкой TBS Crossfire Nano и TBS Crossfire Nano Diversity Rx
- 5 UART (UART1 = RX, UART2 = VTX)
- Есть датчик тока и управление камерой
- Крепёжные отверстия 30.5x30.5
- Разъём USB-Micro для обновления прошивки

### У всех UART есть площадки на плате {#all-uarts-have-pad-on-board}

| Значение | Идентификатор | RX   | TX   | Примечания                               |
| -------- | ------------- | ---- | ---- | ---------------------------------------- |
| 1        | USART1        | PB7  | PA9  | PB7 для входа SBUS (встроенный инвертор) |
| 2        | USART2        | PA3  | PA2  | ПЛОЩАДКА для TRAMP/SmartAudio            |
| 3        | USART3        | PB11 | PB10 | для GPS                                  |
| 4        | USART4        | PA1  | PA0  | PA0 для RSSI/FPORT/телеметрии и т. п.    |
| 5        | USART5        | PD2  | PC12 | ПЛОЩАДКА                                 |

### Порт I2C вместе с GPS, также используется для баро или компаса и т. п. {#i2c-with-gps-port-together-also-utilised-for-baro-or-compass-etc}

| Значение | Идентификатор | Функция | Контакт | Примечания    |
| -------- | ------------- | ------- | ------- | ------------- |
| 1        | I2C1          | SDA     | PB9     | с выводом GPS |
| 2        | I2C1          | SCL     | PB8     | с выводом GPS |

### Выход бипера/LED {#buzzerled-output}

| Значение | Идентификатор | Функция | Контакт | Примечания |
| -------- | ------------- | ------- | ------- | ---------- |
| 1        | LED0          | LED     | PC14    |
| 2        | BEEPER        | BEE     | PC13    |

### 6 выходов, 1 вход PPM {#6-outputs-1-ppm-input}

| Значение | Идентификатор | Функция | Контакт | Примечания                    |
| -------- | ------------- | ------- | ------- | ----------------------------- |
| 1        | TIM12_CH2     | PPM     | PB15    | PPM                           |
| 2        | TIM3_CH3      | OUPUT1  | PB0     | DMA1_Stream7                  |
| 3        | TIM8_CH1      | OUPUT2  | PC6     | DMA2_Stream2                  |
| 4        | TIM1_CH3      | OUPUT3  | PA10    | DMA2_Stream6                  |
| 5        | TIM1_CH1      | OUPUT4  | PA8     | DMA2_Stream1                  |
| 6        | TIM8_CH3      | OUPUT5  | PC8     | DMA2_Stream4                  |
| 7        | TIM3_CH4      | OUPUT6  | PB1     | DMA1_Stream2                  |
| 10       | TIM4_CH1      | PWM     | PB6     | DMA1_Stream0 LED_STRIP        |
| 11       | TIM2_CH1      | PWM     | PA5     | управление FPV-камерой (FCAM) |

### Гироскоп и акселерометр, предположительно ICM20602/MPU6000 {#gyro--acc-suppose-icm20602mpu6000}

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
