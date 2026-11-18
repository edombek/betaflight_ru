# YuPiF4

An high quality flight controller for the most demanding pilots by Copperyu.

## Описание

The YuPiF4 is a 36x36mm (30.5x30.5 mounting holes) board with an F4 microcontroller.

## MCU, датчики и возможности

### Hardware

- MCU: STM32F405RTG6
- IMU: ICM-20689 (SPI)
- Прерывание IMU: Да
- BARO: Нет
- VCP: Да
- Hardware UARTS: 3 with an inverter for SBus
- Blackbox: SD card slot
- PPM : A specific pad is available for PPM input
- Battery Voltage Sensor: Yes, directly connected, no wiring necessary
- Integrated Voltage Regulator: the board can be powered by your lipo (2S to 6S)
- Мосфеты коллекторных моторов: Нет
- Motor outputs : can drive up to 6 motors
- Buttons: Boot0 to enter in DFU mode

### Features

- Current Sensor: Not implemented
- Passthrough BLHeli: Да
- LED-лента WS2811: Да (на выходе мотора 5)
- Транспондер: Нет

## Разработчики и сопровождающие

[RcNet](https://github.com/ted-rcnet) and [FaduF](https://github.com/Faduf)

## Производители и дистрибьюторы

This board is currently in the prototype phase. Only small batches were manufactured for testing.

## Аппаратные проекты (если доступны)

The hardware is currently closed source.
