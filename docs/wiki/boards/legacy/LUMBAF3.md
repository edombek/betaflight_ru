# LUMBAF3 {#lumbaf3}

Доступный базовый полётный контроллер на F3 и MPU-6000.

## Описание {#description}

LUMBAF3 — полётный контроллер, спроектированный вокруг базовых потребностей хорошего полётного контроллера для пилотов, которые хотят испытать отличную лётную производительность.

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

- MCU: STM32F3
- IMU: MPU6000
- USB: STM32 VCP
- Аппаратные UART: 2
- Программные UART: 1
- Blackbox: встроенная флеш-память
- Общий PPM/UART: Нет
- Датчик напряжения батареи: да
- Кнопки: есть для загрузки
- Количество выходов ESC/моторов: 5 (1 общий с LED)
- Небуферизованные двунаправленные входы/выходы ESC: Да
- Возможен passthrough ESC: Да
- Выход LED-ленты: Да
- Инвертор Sbus: настраиваемый, UARTx

### Программное обеспечение {#software}

- Цель прошивки: Betaflight

### Возможности {#features}

- Только PPM: Да
- Бипер: Да
- Порт телеметрии: Да
- Приёмники Spektrum Satellite: Да
- Passthrough BLHeli: Да
- LED-лента WS2811: Да\*\*

## Производители и дистрибьюторы {#manufacturers-and-distributors}

[EMCEE TECHNOLOGIES](http://www.emceetech.com)

## Разработчики {#designers}

Muzakkir aka miskol

## Сопровождающие {#maintainers}

Muzakkir aka miskol

## Другие ресурсы {#other-resources}

Руководства по настройке:

![Схема LUMBAF3](https://www.dropbox.com/s/u5hwf2yf6vngtek/LumbaF3%20DiagramV2.jpg)

## Изображение {#image}

![LUMBAF3](https://instagram.fkul8-1.fna.fbcdn.net/t51.2885-15/e35/18013960_2105744329565129_7425440925079306240_n.jpg)
