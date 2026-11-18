<!-- test -->

# RC Explorer F3 FC Racing

Designed with 2 things in mind; Performance and cost

## Описание

The RCExplorer F3FC Racing is a cheap STM32F3 FC with integrated voltage regulator, voltage monitoring, current sensor input, 3 UARTS, LED port, Servo feedback/RSSI and MPU6000 gyro

Target HEX name: RCEXPLORERF3

## MCU, датчики и возможности

### Hardware

- MCU: STM32F303CC
- IMU: MPU6000 (SPI)
- Прерывание IMU: Да
- BARO: Нет
- VCP: Да
- Аппаратные UART: 3
- OSD: Нет
- Blackbox: Нет
- PPM/UART Shared: No - PWM6 is used for PPM
- Battery Voltage Sensor: Yes, directly connected, no wiring necessary
- Integrated Voltage Regulator: Yes, 6S maximum
- Мосфеты коллекторных моторов: Нет
- Кнопки: 1 — DFU

### Features

- Current Sensor: Yes, input accepts 0-3.3V
- Passthrough BLHeli: Да
- WS2811 Led Strip: Yes, on dedicated LED output
- Транспондер: Нет

## Hardware Designs

Not public

## Производители и дистрибьюторы

RCExplorer.se
Available here: http://rcexplorer.se/product/f3fc-racing/

## Разработчики

David Windestål

## Сопровождающие

Jaakko Laurikainen

## Похожие таргеты

LUX_RACE
SPARKY

## Варианты

None known

## FAQ и известные проблемы

No known issues yet.

The default resource mappings on all boards are for use on a quadcopter. If you want to use the board for a tricopter, you will have to manually remap the resources so you get a resource for the tail servo. This should work for the F3FC (Rcexplorer FC)

```
resource MOTOR 1 A08
resource MOTOR 2 B00
resource MOTOR 3 A04
resource MOTOR 4 NONE
resource MOTOR 5 NONE
resource SERVO 1 A07
```

## Другие ресурсы

Setup guide and such available here: http://rcexplorer.se/product/f3fc-racing/
