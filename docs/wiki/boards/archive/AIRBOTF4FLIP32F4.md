---
id: AIRBOTF4
---

# AirBotF4 and FLIP32F4 {#airbotf4-and-flip32f4}

Flip32F4 и AirBotF4 по сути одинаковы. Обе основаны на дизайне OP Revolution с некоторыми изменениями и дополнениями.

## Таргеты прошивки {#firmware-targets}

Для плат с держателем SDCARD используйте AIRBOTF4SD. В остальных случаях используйте AIRBOTF4.

## Изменения 3.2 для этих плат {#board-specific-32-changes}

Сигнал LED-ленты переведён на контакт MCU PB6, который подключён к выделенному контакту сигнала LED на большинстве плат Airbot/FLIP32 F4. Попробуйте перепаять светодиоды на этот контакт.

Если вы хотите сохранить текущую разводку, введите в CLI команду

```
resource motor 5 none
resource led_strip a1
```

## Платы с двумя гироскопами {#dual-gyro-boards}

В варианте AirbotF4 и FLIP32F4 с двумя гироскопами (например, FLIP32-F4-DUAL GYRO EDITION) используемый гироскоп выбирается переменной CLI `gyro_to_use`.

```
set gyro_to_use = 0 # Selects MPU6000
set gyro_to_use = 1 # Selects ICM2060x
```

## UART Serial RX и программируемые инверторы в вариантах Airbot F4 {#serial-rx-uart-and-programmable-inverters-on-airbot-f4-variants}

Применимо к сборкам после 3.1.7

| Плата               | Serial RX | Команда CLI инвертора                                      |
| ------------------- | --------- | ---------------------------------------------------------- |
| Airbot F4 MPU9250   | UART1     | `resource inverter 1 a10`                                  |
| Airbot F4 Nano      | UART3     | `resource inverter 3 a8`                                   |
| Airbot F4 Dual Gyro | UART6     | `resource inverter 6 d2` (default for `AIRBOTF4SD` target) |
