---
id: APEXF7
---

# ApexF7 {#apexf7}

### Возможности {#features}

- STM32F722

- 16 МБ флеш-памяти

- USB-C

- Два гироскопа по SPI (MPU6000 + ICM20602)

- Барометр BMP280 по I2C

- Выключатель питания VTX

- BEC 10V для VTX и камеры

- Управление камерой

- OSD

- Подключение по Bluetooth через припаянный модуль (активно, пока плата не армирована)

- Выход LED WS2812

- SmartAudio/Tramp

- Вход до 6S

### Подключения {#connections}

|    Функция    | Площадка/Маркировка |  Ресурс   | Контакт MCU  |                   Примечания                   |
| :-----------: | :-----------------: | :-------: | :----------: | :--------------------------------------------: |
|     SBUS      |        SBUS         |    RX1    |     PA10     |                 Без инвертора                  |
|     DSM2      |         TX1         |    TX1    |     PA9      |           CLI serial_halfduplex = ON           |
|  SmartAudio   |         S/A         |    TX5    |     PC12     |                                                |
| F.PORT/S.PORT |         F.P         |    TX3    |     PC10     |                 Без инвертора                  |
| ESC Telemetry |         TLM         |    TX2    |     PA2      | Полудуплекс по умолчанию / на обратной стороне |
|  Cam Control  |         CC          |           |     PA8      |                                                |
| Video Output  |         VTX         |     -     |      -       |                                                |
|   Cam Input   |         CAM         |     -     |      -       |                                                |
|    WS2812     |         LED         | LED_STRIP |     PA15     |                                                |
|    BUZZER     |       BZ-/BZ+       |  BEEPER   |     PB0      |                                                |
|     S1-S4     |        M1-M4        |           | PC8/B6/C9/B7 |       Выходы моторов на обратной стороне       |
|     UART4     |       TX4/RX4       |  TX4/RX4  |   PA0/PA1    |                                                |
|     UART6     |       TX6/RX6       |  TX6/RX6  |   PC6/PC7    |                                                |
|    VBAT in    |         BAT         |     -     |      -       |                   Вход 3S-6S                   |
|      Ток      |        CURR         |     -     |     PC1      |              на обратной стороне               |
|      SDA      |         SDA         | I2C1_SDA  |     PB9      |                                                |
|      SCL      |         SCL         | I2C1_SCL  |     PB8      |                                                |

### Фото {#picture}

![Вид спереди](./images/APEXF7_small_front.png)

![Вид сзади](./images/APEXF7_small_back.png)
