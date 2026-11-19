# MATEKSYS F722-STD {#mateksys-f722-std}

## Описание {#description}

STM32F722RET6, ICM20602, BMP280, OSD BF, слот SD-карты, VCP + 5 UART, 6 выходов PWM / DShot

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

- MCU: STM32F722RET6, 216 МГц
- IMU: гироскоп/акселерометр ICM20602 на 32K (SPI)
- Баро: BMP280 (I2C)
- OSD: BetaFlight OSD с микросхемой AT7456E
- Blackbox: слот microSD (SD/SDHC)
- VCP, UART1, UART2, UART3, UART4, UART5
- PPM/UART общий: UART2-RX
- Датчик напряжения батареи: 1:10 (максимум 36.3V)
- Датчик тока: нет (опция FCHUB-6S, FCHUB-VTX)
- BEC 5V: нет (опция FCHUB-6S, FCHUB-VTX)
- LDO 3.3V: макс. 300 мА
- I2C1 SDA и SCL: Да
- Управление камерой: Да
- DAC: Да
- LED-лента WS2812: Да
- Бипер: Да
- RSSI: Да

### Возможности {#features}

- 3 светодиода: STATUS контроллера (синий, красный) и индикатор 3.3V (красный)
- 7 выходов PWM / DShot без конфликтов
- 5 UART
- 1 группа площадок G/S1/S2/S3/S4 для сигнала/GND 4-in-1 ESC
- 1 порт I2C1
- 4 пары угловых площадок для подключения сигнала/GND ESC (совместимы с DSHOT)
- 1 кнопка с боковым нажатием для режима BOOT (DFU)
- 1 слот FFC на 16 контактов с обратной стороны для подключения FCHUB-6S или FCHUB-VTX
- PCB 36x36 мм с крепёжными отверстиями 30.5 мм

В комплекте 2 плоских гибких кабеля 0.5 мм × 16 контактов длиной 5 см и 4 антивибрационные стойки M3

## Производители и дистрибьюторы {#manufacturers-and-distributors}

- Matek Systems
  - [F722-STD (NEW)](http://www.mateksys.com/?portfolio=f722-std)

## Разработчики {#designers}

Matek Systems www.mateksys.com

## Сопровождающие {#maintainers}

- Аппаратное обеспечение: Matek Systems

## Советы {#tips}

- Прилагаемые резиновые антивибрационные стойки необходимы, чтобы избежать проблем с вибрациями.

## FAQ и известные проблемы {#faq--known-issues}

Руководство по настройке Matek F722-STD: http://www.mateksys.com/?portfolio=f722-std#tab-id-3

Тема на Rcgroups Matek F722: https://www.rcgroups.com/forums/showthread.php?2986161-Matek-Flight-Controller-F722-STD
