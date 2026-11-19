# BeeRotor F4 {#beerotor-f4}

![BeeRotor F4, вид спереди](/img/boards/beerotorf4/beerotorf4_front.jpg)

![BeeRotor F4, вид сзади](/img/boards/beerotorf4/beerotorf4_back.jpg)

## Описание {#description}

Плата F4 со встроенным OSD Betaflight.

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

- MCU: STM32F405
- IMU: MPU6050A (SPI)
- Прерывание IMU: Да
- BARO: BMP280 (I2C)
- VCP: Да
- Аппаратные UART: 1, 2, 3
- OSD: Betaflight OSD
- Blackbox: последовательный интерфейс / SD-карта
- PPM/UART общий: UART2
- Датчик напряжения батареи: да
- Встроенный стабилизатор напряжения: нет
- Мосфеты коллекторных моторов: нет
- Buttons: BOOT
- 8 выходов PWM / DShot (до 6 можно использовать для DShot)
- Выход для LED-ленты
- Выход ИК-передатчика
- переключаемые инверторы для UART2 (SBus RX) и UART3 (телеметрия SmartPort)
- Разъём SPI

### Возможности {#features}

- 8 выходов моторов (6 можно использовать для DShot)
- встроенный OSD Betaflight
- логирование blackbox на SD-карту

## Производители и дистрибьюторы {#manufacturers-and-distributors}

RCTimer: http://rctimer.com/product-1730.html

## Разработчики {#designers}

RCTimer: http://rctimer.com/

## Сопровождающие {#maintainers}

- Аппаратное обеспечение: Eric Liang
- Программное обеспечение: Michael Keller

## FAQ и известные проблемы {#faq--known-issues}

- Включение DShot для мотора 6: [Инструкции](/docs/wiki/guides/archive/DSHOT-ESC-Protocol-3-1)
- Контакт _SI_ на разъёме _PDB_ не имеет делителя напряжения. **Если разъём _PDB_ используется как вход для измерения напряжения батареи, на PDB должен быть делитель напряжения, иначе напряжение батареи немедленно и необратимо выведет из строя MCU на плате!**
  (На площадке _SI_ самой платы делитель напряжения есть. Используйте её, если на вашей PDB делителя нет.)
