# FLYWOOF745AIO {#flywoof745aio}

FLYWOOF745AIO используется для v1.2 платы GN745 AIO; для v1.0 следует использовать базовый таргет FLYWOOF745, у которого немного иное распределение выходов моторов.
Эта плата использует микроконтроллер STM32F745VGT6 и имеет следующие возможности:

- Высокопроизводительный MCU ARM Cortex-M7 с DSP и FPU, 1024 КБ флеш-памяти
- CPU 216 МГц, 462 DMIPS/2.14 DMIPS/МГц (Dhrystone 2.1), инструкции DSP, Art Accelerator, кэш L1, SDRAM
  гироскоп MPU6000
- 32-битный ESC на STM32F051 с BLHELI_32, может быть перепрошит на AM32 с помощью таргета iFlight F051 и загрузчика PB4.
- SPI-флеш-память 16 МБ для логирования данных
- USB VCP и кнопка выбора загрузчика на плате (для DFU)
- Стабильная стабилизация напряжения, DCDC BEC 9V/2A для VTX/камеры и т. п. Переключение 5v/9v перемычкой
- Последовательный интерфейс LED (LED_STRIP)
- Вход датчиков VBAT/CURR/RSSI
- Поддержка IRC Tramp/SmartAudio/FPV Camera Control/FPORT/телеметрии
- Поддержка SBus, Spektrum1024/2048, PPM. Внешние инверторы не нужны (встроены).
- Поддержка подключения устройств I2C (баро/компас/OLED и т. п.) (разъём)
- Поддержка GPS (разъём)

![FLYWOOF745AIO v1.2](images/flywooF745AIO_v1-2_std_front.jpg)

### У всех UART есть площадки на плате {#all-uarts-have-pad-on-board}

| Значение | Идентификатор | RX   | TX   | Примечания                     |
| -------- | ------------- | ---- | ---- | ------------------------------ |
| 1        | USART1        | PA10 | PA9  | FOR SBUS IN(inverter build in) |
| 2        | USART2        | PD6  | PD5  | USE FOR TRAMP/SmartAudio       |
| 3        | USART3        | PB11 | PB10 | USE FOR GPS                    |
| 4        | USART4        | PA1  | PA0  | PAD USE FOR TRAMP/SmartAudio   |
| 5        | USART5        | PD2  | PC12 | PAD ESC sensor                 |
| 6        | USART6        | PC7  | PC6  | PAD                            |
| 7        | USART7        | PE7  | PE8  | ПЛОЩАДКА                       |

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

| Значение | Идентификатор | Функция | Контакт | Примечания |
| -------- | ------------- | ------- | ------- | ---------- |
| 1        | ADC1          | VBAT    | PC3     |            |
| 2        | ADC1          | CURR    | PC2     |            |
| 3        | ADC1          | RSSI    | PC5     |            |

- FLYWOO TECH
- www.flywoo.net
