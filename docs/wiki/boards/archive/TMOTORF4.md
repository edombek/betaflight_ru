# TMOTOR F4 {#tmotor-f4}

## Описание {#description}

Одна из главных задач при проектировании TMOTOR F4 — дать пользователю максимум UART и выходов моторов при максимальной эффективности: тщательно подобранная карта контактов позволяет работать 6-8 моторам DSHOT всего на двух таймерах и при этом вывести все 6 UART, которые есть у STM32F405.
Подключение «из коробки» к большинству популярных 4-in-1 ESC.

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

- MCU: STM32F405
- IMU: ICM-20602 или MPU-6000
- 6 выходов моторов DSHOT (8 при переназначении UART6 как M7 и M8) всего на двух таймерах
- BMP280 по SPI
- 6 аппаратных UART; UART5 с управляемым инвертором для SBUS, USART1 с двунаправленным инвертором для FPORT/SPORT
- Встроенный стабилизатор поддерживает до 6S
- Blackbox на dataflash
- Внешний порт I2C
- Разъём JST-SH на 10 контактов для 4-in-1 ESC

## Разработчики и сопровождающие {#designers--maintainers}

T-Motor FPV (https://www.facebook.com/rctigermotor/)

![TMOTOR F4 top](images/TMOTORF4-TopSide.png)
![TMOTOR F4 bottom](images/TMOTORF4-BottomSide.jpg)
