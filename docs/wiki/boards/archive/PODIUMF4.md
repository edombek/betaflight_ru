# Podium F4 {#podium-f4}

![](https://github.com/ThrustUAV/betaflight/blob/master/images/Podium%20Whited%20Top_25%25.png)

Потрясающий, красиво спроектированный гоночный полётный контроллер.

## Описание {#description}

Этот полётный контроллер спроектирован ради производительности и имеет встроенную плату распределения питания (PDB) со стабилизаторами 12V/5V. Достаточно подать питание — и можно лететь!

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

- MCU: STM32F405RTG6
- IMU: ICM-20608-G (SPI).
- Прерывание IMU: Да
- BARO: Нет
- VCP: Да
- Аппаратные UART: 3
- OSD: Нет
- Blackbox: опционально
- PPM/UART общий: UART6
- Датчик напряжения батареи: Да, встроенный датчик напряжения.
- Встроенный стабилизатор напряжения: Да
- Мосфеты коллекторных моторов: Нет
- Кнопки: 1 — DFU

## Возможности {#features}

- Micro USB для VCP STMicro
- Вход Serial или PPM
- Поддержка до 4 ESC
- Тактовая кнопка для загрузки в загрузчик STM
- Встроенный инвертор SmartPort (UART3)
- Встроенный инвертор SBUS (UART6)
- Поддержка Passthrough BLHeli
- Поддержка LED-лент WS2812
- Выходы 12V и 5V

## Производители и дистрибьюторы {#manufacturers-and-distributors}

Плата сейчас в разработке; предзаказ доступен на [Thrust-UAV](https://Thrust-uav.com).

## Аппаратное обеспечение {#hardware-1}

Аппаратная часть сейчас закрыта; предыдущие итерации могут стать открытыми.

## Изображения {#images}

![Podium, вид сверху](https://github.com/ThrustUAV/betaflight/blob/master/images/Podium%20Whited%20Top.png)

![Podium, вид снизу](https://github.com/ThrustUAV/betaflight/blob/master/images/Podium%20Whited%20Bottom.png)
