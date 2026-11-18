# AIORACERF3 {#aioracerf3}

![AIORACERF3, вид спереди](/img/boards/aioracerf3/aioracerf3_front.jpg)

![AIORACERF3, вид сзади](/img/boards/aioracerf3/aioracerf3_back.jpg)

## Аппаратное обеспечение {#hardware}

- MCU: STM32F303CCT6
- IMU: MPU9250(SPI)
- Прерывание IMU: Да
- BARO: BMP280(I2C)
- VCP: Да
- Аппаратные UART: 3
- Вход PWM: Нет
- Выходы PWM: 8
- OSD: Да, Minim-OSD, подключён к UART1
- Blackbox: слот microSD (SD/SDHC, до 64 ГБ)
- PPM/UART общий: UART2
- Serial-RX: выбирается UART2/UART3
- Датчик напряжения батареи: Да, встроенный делитель напряжения
- Датчик тока: от ARPDB (опционально)
- Преобразователь напряжения: понижающий 3.3V/500 мА
- Драйвер ИК-светодиода для транспондера: Да
- Драйвер бипера: Да
- Buttons: 1/DFU
- Порт RSSI Analog/PWM: Да
- Порт SWD: Да

## Возможности {#features}

- Контактные площадки PWM расположены рядом с четырьмя углами, что упрощает подключение сигнальных линий ESC.
- Гироскоп по SPI, готов к 8K.
- Встроенный Minim-OSD и отладочный разъём FTDI.
- Разъём ZH 1.5-3P используется для DSM/S.BUS и других приёмников SRX; напряжение 3.3V/5V выбирается перемычками на обратной стороне платы.
- Поддержка LED-ленты WS2811.
- Оптимизированные площадки для опционального ARPDB.
- Размеры: 35x35x7.4 мм / расстояние между крепёжными отверстиями 30 мм.
- Поддержка DShot.
- ARPDB разработан для FC ARF3.
- Два типа: Type-A с крепёжными отверстиями XT60, подходит для X-рамы; Type-B — классическая версия.
- Медь 3 oz для больших токов.
- Максимальное входное напряжение / измерение тока: 28V/90A.
- Выходы обратного преобразователя: 5.3V/3.5A.

## Аппаратные решения {#hardware-designs}

- GPIO
- TX1:PA9/RX1:PA10
- TX2:PA14/RX2:PA15
- TX3:PB10/RX3:PB11
- MPU_CS:PB9
- MPU_SCK:PB3
- MPU_SDO:PB4
- MPU_SDI:PB5
- MPU_INT:PC13
- SCL:PB6
- SDA:PB7
- SD_CS:PB12
- SD_SCK:PB13
- SD_SDO:PB14
- SD_SDI:PB15
- SENS_I:PA4
- SENS_V:PA5
- RSSI:PB2
- PWM1:PB1
- PWM2:PA7
- PWM3:PA2
- PWM4:PA1
- PWM5:PB0
- PWM6:PA6
- PWM7:PA3
- PWM8:PA0

## Производители и дистрибьюторы {#manufacturers-and-distributors}

- CRIUS
- [Доступно здесь](https://www.aliexpress.com/store/product/Crius-AIO-RACER-F3-Flight-Controller-with-OSD-for-Betaflight-firmware-ARPDB-Power-Distribution-Board-Output/604349_32729982152.html?spm=2114.12010608.0.0.TuYtnD)
- [И здесь](http://www.ebay.com/itm/AIO-RACER-F3-Flight-Controller-with-OSD-for-Betaflight-firmware-ARPDB-B-Board-/322266398060)

## Разработчики {#designers}

CRIUS

## Сопровождающие {#maintainers}

- Аппаратное обеспечение: Eric Liang
- Программное обеспечение: tianbin4279 / lijingwei0710 / Michael Keller

## Похожие таргеты {#similar-targets}

- SPRACINGF3EVO

## Другие ресурсы {#other-resources}

- [Руководство](https://dl.dropboxusercontent.com/u/584481/AIO_RACER_F3_Manual_D20160909.pdf)
