# Lux Mini F7 {#lux-mini-f7}

## Возможности {#features}

- Гироскоп ICM20602, подключён через SPI
- STM32F722
- Работает от LiPo 3S–6S
- Микросхема AB7456 для OSD Betaflight
- Крепёжные отверстия 20x20 мм
- Выключатель питания через PinIO (User1)

## Ресурсы {#resources}

|      Функция       | Площадка/Маркировка |  Ресурс  | Контакт MCU  |             Примечания             |
| :----------------: | :-----------------: | :------: | :----------: | :--------------------------------: |
|        SBUS        |        SBUS         |   RX1    |     PA10     |           Без инвертора            |
|        DSM2        |         DSM         |   TX1    |     PA9      |    CLI serialrx_halduplex = ON     |
|     SmartAudio     |         S/A         |   TX5    |     PC12     |                                    |
|     Smartport      |       S.PORT        |   TX6    |     PC6      |           Без инвертора            |
|   Телеметрия ESC   |         TLM         |   RX2    |     PA3      |        на обратной стороне         |
| Управление камерой |         CC          |          |     PA8      |                                    |
|        SDA         |         SDA         | I2C1_SDA |     PB9      |                                    |
|        SCL         |         SCL         | I2C1_SCL |     PB8      |                                    |
|       UART4        |       RX4/TX4       |  UART4   |    PA1/0     |                                    |
|    WS2812B LED     |         LED         |          |     PA15     |                                    |
|       Buzzer       |       BZ-/BZ+       |          |     PB0      |                                    |
|       UART3        |       RX3/TX3       |          |   PC11/10    |                                    |
|    PowerSwitch     |         PWR         |  USER1   |     PB10     |                                    |
|      S1 - S4       |        S1-S4        |  M1-M4   | PB6/C8/B7/C9 | Выходы моторов на обратной стороне |
|        Ток         |        CRNT         |          |     PC1      |        на обратной стороне         |

## Фото {#picture}

![LUXMINIF7, вид сверху](images/LuxMiniF7.png)
