## OMNIBUS F4 Pro Corners {#omnibus-f4-pro-corners}

## Примечания {#notes}

- 3.2.0: программируемый инвертор на UART3 (управление PC9) настроен, но по умолчанию не активирован, так как конфликтует с другим использованием PC9; включить его можно командой `resource INVERTER 3 C09` (см. пример ниже).

## Аппаратное обеспечение {#hardware}

- Вариант OMNIBUS F4 Pro (таргет OMNIBUSF4SD). Дополнительную информацию см. на странице вики OMNIBUS F4.
- По-прежнему использует таргет OMNIBUSF4SD.
- Два двойных инвертора: на UART3 (управление PC9) и UART6 (управление PC8); поддерживаются SBUS и «родной» SmartPort (для SmartPort нужен диод).
- UART1_RX можно подключить к телеметрии ESC перемычкой.

## Пример конфигурации 1 {#configuration-example-1}

- UART1 — телеметрия ESC
- UART3 — SBUS
- UART6 — SmartPort (инвертированный, диод в линии TX)
- SOFTSERIAL1 — SmartAudio

![](https://user-images.githubusercontent.com/14850998/29904533-3ec5c1f6-8e44-11e7-879f-e1b433b4d8f1.jpg)

```
# Betaflight / OMNIBUSF4SD (OBSD) 3.2.0 Aug 28 2017 / 12:02:37 (b2cd7294e)

# resources
resource SERIAL_TX 1 NONE
resource SERIAL_TX 11 A09
resource INVERTER 3 C09

# feature
feature SOFTSERIAL
feature TELEMETRY
feature ESC_SENSOR

# serial
serial 0 1024 115200 57600 0 115200
serial 2 64 115200 57600 0 115200
serial 5 32 115200 57600 0 115200
serial 30 2048 115200 57600 0 115200

# master
set serialrx_provider = SBUS
set current_meter = ESC
set battery_meter = ADC
set tlm_halfduplex = OFF
```

## Пример конфигурации 2 {#configuration-example-2}

- UART1 — телеметрия ESC
- UART3 — SBUS
- UART6 — свободен (например, для GPS)
- SOFTSERIAL1 — SmartPort (площадка UART TX1)
- SOFTSERIAL2 — IRC Tramp (площадка M5)

![Схема подключения Omnibus F4 Pro Corner](https://github.com/stsa64/Quadcopter/blob/master/Omnibus%20F4%20pro%20corner%20diagram.jpg)

```
# Betaflight / OMNIBUSF4SD (OBSD) 3.2.5 Feb 11 2018 / 00:49:36 (6e69ff00c) MSP API: 1.36

# resources
resource MOTOR 5 NONE
resource SERIAL_TX 1 NONE
resource SERIAL_TX 11 A09
resource SERIAL_TX 12 A01

# feature
feature MOTOR_STOP
feature SOFTSERIAL
feature TELEMETRY
feature ESC_SENSOR

# serial
serial 0 1024 115200 57600 0 115200
serial 2 64 115200 57600 0 115200
serial 30 32 115200 57600 0 115200
serial 31 8192 115200 57600 0 115200

# master
set serialrx_provider = SBUS
```
