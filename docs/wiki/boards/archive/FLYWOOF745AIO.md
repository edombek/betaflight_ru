# FLYWOOF745AIO {#flywoof745aio}

FLYWOOF745AIO is used for v1.2 of the GN745 AIO board, for v1.0 the base FLYWOOF745 target should be used which has a slightly different motor output mapping.
This board use the STM32F745VGT6 microcontroller and have the following features:

- High-performance and DSP with FPU, ARM Cortex-M7 MCU with 1024 Kbytes Flash
- CPU 216 МГц, 462 DMIPS/2.14 DMIPS/МГц (Dhrystone 2.1), инструкции DSP, Art Accelerator, кэш L1, SDRAM
  MPU6000 gyro
- 32bit ESC using STM32F051 with BLHELI_32, can be programmed to AM32 using the iFlight F051 target and PB4 bootloader.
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
| 7        | USART7        | PE7  | PE8  | PAD                            |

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
