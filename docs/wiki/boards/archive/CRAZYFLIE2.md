## Описание {#description}

[Crazyflie 2.0](https://www.bitcraze.io/crazyflie-2/) — набор для разработки коллекторного нанокоптера, который продаёт шведская [Bitcraze AB](https://www.bitcraze.io/). Полётным контроллером служит сам коптер: PCB имеет X-образную форму, а пластиковые крепления моторов надеваются на лучи. Для приёма встроена система NRF51822 SoC.

У Crazyflie 2.0 обширная система [плат расширения](https://wiki.bitcraze.io/projects:crazyflie2:expansionboards:index): разные платы подключаются к разъёмам расширения и добавляют функции вроде биперов, светодиодов, позиционирования в помещении и даже платы разводки ESC, рассчитанной на установку платы в более крупную бесколлекторную сборку.

У платы собственная операционная система и набор клиентских инструментов, которые раскрывают все возможности плат расширения и коптера. Этот порт Betaflight/Cleanflight предназначен для основных сценариев полёта и не обязательно поддерживает функции всех плат расширения.

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

- MCU: STM32F405RG (полётный контроллер) + NRF51822 (Bluetooth и приём Nordic ESB)
- IMU: Invensense MPU9250
- Прерывание IMU: Да
- BARO: STM LPS25H (драйвера в Betaflight пока нет)
- Компас: встроен в MPU9250
- USB: STM32 VCP
- Аппаратные UART: 0 (1 внутренний мост от NRF51822 к STM32)
- Программные UART: 0
- OSD: Нет
- Приём RC: NRF51822 — Bluetooth или Nordic ESB. Собственный протокол приёма.
- Передатчик FPV: нет
- Blackbox: Нет
- Общий PPM/UART: нет
- Датчик напряжения батареи: нет
- Мосфеты коллекторных моторов: Да
- Кнопки: кнопка питания, подключённая к NRF51822. Может использоваться для [загрузки в режим DFU](https://wiki.bitcraze.io/projects:crazyflie2:development:dfu)
- Число выходов ESC/моторов: 4 коллекторных мотора
- Небуферизованные двунаправленные входы/выходы ESC: нет
- Светодиоды состояния: LED0/LED1/LED2
- Выход активного бипера: нет
- Выход пассивного бипера: нет
- Выход LED-ленты: нет
- Инвертор SBUS: нет
- PDB: Да, рассчитана на батарею 1S
- Стабилизатор напряжения: Да, вход максимум 1S.
- Отфильтрованный выход питания: нет

### Программное обеспечение {#software}

- Таргет прошивки: CRAZYFLIE2

## Производители и дистрибьюторы {#manufacturers-and-distributors}

[Интернет-магазин Bitcraze AB](https://store.bitcraze.io/)

[SeeedStudio](https://www.seeedstudio.com/Crazyflie-2.0-p-2103.html)

## Разработчики {#designers}

[Arnaud Taffanel, Marcus Eliasson, Tobias Antonsson](https://www.bitcraze.io/team/)

## Сопровождающие {#maintainers}

[Sean Kelly](https://github.com/theseankelly)

## Похожие таргеты {#similar-targets}

_(добавьте здесь ссылки на описания плат, похожих по возможностям или функциям, но с отдельным таргетом)_

## Варианты {#variants}

Отличия:

## FAQ и известные проблемы {#faq--known-issues}

## Другие ресурсы {#other-resources}

[Принципиальные схемы](https://wiki.bitcraze.io/_media/projects:crazyflie2:hardware:crazyflie_2.0_rev.c_schematics.pdf)

[Руководство по настройке в вики Bitcraze](https://wiki.bitcraze.io/projects:crazyflie2:development:dfu)

## Изображение {#image}
