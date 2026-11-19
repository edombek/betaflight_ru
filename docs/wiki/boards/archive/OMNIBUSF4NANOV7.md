# Omnibus F4 Nano V7 {#omnibus-f4-nano-v7}

Это новый нано-контроллер от Airbot! По сравнению с предшественником добавлены новые возможности.

## Возможности {#features}

- Гироскоп ICM20602, подключён через SPI
- Порт FPC для приёмника FrSky
- STM32F405
- Флеш-память 16 Мбайт, подключена через SPI
- Работает от LiPo 3S–6S
- Микросхема AB7456 для OSD Betaflight
- Крепёжные отверстия 20x20 мм
- BEC 5V 3A
- Площадки для SmartAudio и управления камерой
- Выходы моторов по углам платы

## Ресурсы {#resources}

|    Функция    | Площадка/шелкография |  Ресурс  | MCU Pin |         Примечания          |
| :-----------: | :------------------: | :------: | :-----: | :-------------------------: |
|     SBUS      |         SBUS         |   RX1    |  PA10   |     Встроенный инвертор     |
|     DSM2      |         TX1          |   TX1    |   PA9   | CLI serialrx_halduplex = ON |
|  SmartAudio   |         S/A          |   TX5    |  PC12   |                             |
|   Smartport   |         S.P          |  UART4   |  PA0/1  |    Встроенные инверторы     |
| ESC Telemetry |         TLM          |   RX2    |   PA3   |                             |
|  CamControl   |          CC          |          |   PA8   |                             |
|      SDA      |         SDA          | I2C1_SDA |   PB9   |                             |
|      SCL      |         SCL          | I2C1_SCL |   PB8   |                             |
|      GPS      |       RX6/TX6        |  UART6   |  PC6/7  |     на обратной стороне     |
|  WS2812B LED  |         LED          |          |  PA15   |                             |
|    Buzzer     |       BZ-/BZ+        |          |   PC5   |                             |
|     UART3     |       RX3/TX3        |          | PC11/10 |                             |

## Ревизии {#revisions}

- В ревизии 1.0 UART4 и UART6 перепутаны
- В ревизии 1.1 используйте таблицу выше

## Карта контактов {#pinmap}

![O4N7, вид сверху](images/OMNIBUSF4NANOV7-TopSide.png)
![O4N7, вид снизу](images/OMNIBUSF4NANOV7-BottomSide.png)
