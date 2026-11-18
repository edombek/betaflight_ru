## FRSKYF4 Board

The FrSky F4 flight controller integrated FrSky's X8R Receiver,OSD and SD Card in one board. This board use MPU6050.This board has no problem running fast loop times and ESC protocols. There is an On Screen Display (OSD) chip directly connected to the main processor (MCU). And the FC connect to the Receiver with SBUS and S.Port inner. You no longer need to mount another Reciver,and you can transimit FC's messages to Remote by Betaflight.
For maximum ease of use, some FrSkyF4's board has an onboard PDB up to 6s with a battery XT60 JACK.Just plug your battery straight into the flight controller and you're ready to go!

## MCU, датчики и возможности

## Аппаратное обеспечение

- MCU: STM32F4
- IMU: MPU6000 (SPI)
- Прерывание IMU: Да
- VCP: Да
- Hardware UARTS: 3(UART1-->SBUS UART6-->S.PORT)
- OSD: BFOSD
- Blackbox: SD Card
- Датчик напряжения батареи: да
- Integrated Voltage Regulator: Yes, supports up to 6S, 1AMP
- Мосфеты коллекторных моторов: Нет
- Buttons: 2 (1: DFU, 2:Receiver Bind)

## Возможности

- Current Sensor: PC1
- Passthrough BLHeli: Да
- LED-лента WS2811: Да
- Транспондер: Да
- Beeper: Inverted
- Receiver: FrSky X8R
- RSSI: SBUS CHANNEL 8

## Производители и дистрибьюторы

FrSky(Manufacturers)

Available here soon:http://www.frsky-rc.com

## Разработчики

FrSky Co.Lt

## Сопровождающие

shang2017

## Различия:

add Receiver with FC on one board
