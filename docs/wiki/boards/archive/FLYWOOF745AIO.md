# FLYWOOF745AIO

FLYWOOF745AIO is used for v1.2 of the GN745 AIO board, for v1.0 the base FLYWOOF745 target should be used which has a slightly different motor output mapping.
This board use the STM32F745VGT6 microcontroller and have the following features:

- High-performance and DSP with FPU, ARM Cortex-M7 MCU with 1024 Kbytes Flash
- 216 MHz CPU,462 DMIPS/2.14 DMIPS/MHz (Dhrystone 2.1) and DSP instructions, Art Accelerator, L1 cache, SDRAM
  MPU6000 gyro
- 32bit ESC using STM32F051 with BLHELI_32, can be programmed to AM32 using the iFlight F051 target and PB4 bootloader.
- The 16M byte SPI flash for data logging
- USB VCP и кнопка выбора загрузчика на плате (для DFU)
- Stable voltage regulation,9V/2A DCDC BEC for VTX/camera etc.And could select 5v/9v with pad
- Последовательный интерфейс LED (LED_STRIP)
- VBAT/CURR/RSSI sensors input
- Suppose IRC Tramp/SmartAudio/FPV Camera Control/FPORT/telemetry
- Supports SBus, Spektrum1024/2048, PPM. No external inverters required (built-in).
- Поддержка подключения устройств I2C (баро/компас/OLED и т. п.) (разъём)
- Поддержка GPS (разъём)

![FLYWOOF745AIO v1.2](images/flywooF745AIO_v1-2_std_front.jpg)

### У всех UART есть площадки на плате

| Значение | Идентификатор | RX   | TX   | Примечания                     |
| -------- | ------------- | ---- | ---- | ------------------------------ |
| 1        | USART1        | PA10 | PA9  | FOR SBUS IN(inverter build in) |
| 2        | USART2        | PD6  | PD5  | USE FOR TRAMP/SmartAudio       |
| 3        | USART3        | PB11 | PB10 | USE FOR GPS                    |
| 4        | USART4        | PA1  | PA0  | PAD USE FOR TRAMP/SmartAudio   |
| 5        | USART5        | PD2  | PC12 | PAD ESC sensor                 |
| 6        | USART6        | PC7  | PC6  | PAD                            |
| 7        | USART7        | PE7  | PE8  | PAD                            |

### Порт I2C вместе с GPS. Используется для баро или компаса и т. п.

| Значение | Идентификатор | функция | pin | Примечания      |
| -------- | ------------- | ------- | --- | --------------- |
| 1        | I2C1          | SDA     | PB7 | with GPS outlet |
| 2        | I2C1          | SCL     | PB6 | with GPS outlet |

### Выход бипера/LED

| Значение | Идентификатор | функция | pin  | Примечания |
| -------- | ------------- | ------- | ---- | ---------- |
| 1        | LED0          | LED     | PC15 |
| 2        | BEEPER        | BEE     | PC14 |

### Вход VBAT с делителем 1/10, вход сигнала тока, аналоговый/цифровой вход RSSI

| Значение | Идентификатор | функция | pin | Примечания |
| -------- | ------------- | ------- | --- | ---------- |
| 1        | ADC1          | VBAT    | PC3 |            |
| 2        | ADC1          | CURR    | PC2 |            |
| 3        | ADC1          | RSSI    | PC5 |            |

- FLYWOO TECH
- www.flywoo.net
