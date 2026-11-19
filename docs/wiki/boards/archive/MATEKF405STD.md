---
id: MATEKF405STD
---

# MATEKSYS F405-STD {#mateksys-f405-std}

## Описание {#description}

F405 + ICM20602, с OSD Betaflight и слотом SD-карты

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

- MCU: STM32F405RGT6, 168 МГц
- IMU: гироскоп/акселерометр ICM20602 на 32K (SPI)
- Баро: BMP280 (I2C)
- OSD: BetaFlight OSD с микросхемой AT7456E
- Blackbox: слот microSD (SD/SDHC)
- VCP, UART1, UART2, UART3, UART4, UART5
- Встроенный инвертор для входа SBUS (UART2-RX)
- PPM/UART общий: UART2-RX
- SoftSerial на TX2, S5 или S6 (опционально)
- Управление камерой на S6 или DAC (опционально)
- Поддержка протоколов VTX SmartAudio и Tramp
- Датчик напряжения батареи: 1:10
- Датчик тока: нет (опция FCHUB-6S, FCHUB-VTX, FCHUB-W)
- BEC 5V: нет (опция FCHUB-6S, FCHUB-VTX, FCHUB-W)
- LDO 3.3V: макс. 300 мА
- I2C1 SDA и SCL: Да
- LED-лента WS2812: Да
- Бипер: Да
- RSSI: Да

### Возможности {#features}

- 3 светодиода: STATUS контроллера (синий, красный) и индикатор 3.3V (красный)
- 6 выходов PWM / DShot без конфликтов
- 2 выхода для светодиодов 2812 (опция)
- 5 UART
- 1 группа площадок 5V/G/S1/S2/S3/S4 для сигнала/GND 4-in-1 ESC
- 4 пары угловых площадок для подключения сигнала/GND ESC (совместимы с DSHOT)
- 1 пара площадок I2C1
- 1 кнопка с боковым нажатием для режима BOOT (DFU)
- 1 слот FFC на 16 контактов с обратной стороны для подключения FCHUB-6S, FCHUB-VTX или FCHUB-W
- PCB 36x36 мм с крепёжными отверстиями 30.5 мм

в комплекте 2 плоских гибких кабеля 0.5 мм × 16 контактов длиной 5 см и 4 антивибрационные стойки M3

## Производители и дистрибьюторы {#manufacturers-and-distributors}

- Matek Systems
  - [F405-STD (NEW)](http://www.mateksys.com/?portfolio=f405-std)
  - [F405-CTR](http://www.mateksys.com/?portfolio=f405-ctr)
- Discontinued:
  - [F405-OSD](http://www.mateksys.com/?portfolio=f405-osd)
  - [F405-AIO](http://www.mateksys.com/?portfolio=f405-aio)
- BANGGOOD
  - [F405-STD (NEW)](https://www.banggood.com/Matek-F405-OSD-BetaFlight-STM32F405-Flight-Controller-Built-in-OSD-Inverter-for-RC-Multirotor-FPV-Racing-Drone-p-1141282.html)
  - [F405-CTR](http://www.banggood.com/Matek-Systems-BetaFlight-F405-AIO-STM32F405-Flight-Controller-Built-in-PDB-5V2A-9V2A-Dual-BEC-p-1165338.html)

## Разработчики {#designers}

Matek Systems www.mateksys.com

## Сопровождающие {#maintainers}

- Аппаратное обеспечение: Matek Systems

## Советы {#tips}

- Прилагаемые резиновые антивибрационные стойки необходимы, чтобы избежать проблем с вибрациями.
- По умолчанию LED_Strip 2812 использует площадку I2C1_SCL. Включайте либо LED_Strip, либо баро.
- Если баро используется одновременно, LED 2812 можно переназначить на S7 (PB8).
- Положите кусочек поролона на барометр, чтобы снизить влияние воздушных потоков.

## FAQ и известные проблемы {#faq--known-issues}

Руководство по настройке Matek F405-STD: http://www.mateksys.com/?portfolio=f405-std

Тема на Rcgroups Matek F405: https://www.rcgroups.com/forums/showthread.php?2889298-MATEKSYS-Flight-Controller-F405-OSD-32K-Gyro-5xUARTs-SD-Slot

Группа Matek FC в Facebook: https://www.facebook.com/groups/1882519175321708/
