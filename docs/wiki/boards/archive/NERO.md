## Описание {#description}

Простой и красивый полётный контроллер на STM32F7. Замена Naze на F7.

![NERO, вид сверху, ревизия 1](/img/boards/nero/nero-rev1-top.jpg)
![NERO, вид снизу, ревизия 1](/img/boards/nero/nero-rev1-bottom.jpg)

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

- Размер: 36x36 мм (крепёжные отверстия 30.5x30.5)
- MCU: STM32F722RET6
- IMU: ICM-20602 (SPI)
- Прерывание IMU: Да
- VCP: Да
- Аппаратные UART: 3
- OSD: совместимые контакты для MinimOSD на UART3 (можно установить этажом)
- Blackbox: SD card
- PPM/UART общий: UART6
- Датчик напряжения батареи: Да, подключён напрямую, монтаж не требуется (если используется Pololu на полноразмерной версии)
- Встроенный стабилизатор напряжения: опция с надстройкой Pololu
- Кнопка для перевода платы в режим DFU

### Возможности {#features}

- Датчик тока: доступен как вход АЦП, но требует шунта на PDB или в кабеле батареи.
- Passthrough BLHeli: Да
- LED-лента WS2811: Да (на выходе мотора 5)
- Транспондер: Нет
- SPI (2) выведен для подключения периферии SPI, например ещё одного гироскопа.

## Производители и дистрибьюторы {#manufacturers-and-distributors}

Платы уже доступны. Предзаказы сейчас отправляются.

Доступно здесь:

- [electricwingman.com](https://www.electricwingman.com/nero-f7-flight-controller)
- [readytoflyquads.com](http://www.readytoflyquads.com/nero-f7-flight-controller)

## Информация о конфигурации {#configuration-information}

### Схемы подключения {#wiring-diagrams}

Основные детали подключения:

![Схема подключения, ревизия 1](/img/boards/nero/nero-rev1-wiring.png)

Детали контактов микроконтроллера:

![Контакты микроконтроллера, ревизия 1](/img/boards/nero/nero-rev1-micro-pins.png)

### Принципиальные схемы {#schematics}

Здесь приведена распиновка MCU, чтобы её могли использовать как справочник те, кто планирует разрабатывать плату на том же таргете. Это позволит в будущем сокращать число таргетов. Надеемся, информация также поможет другим разработчикам добавлять функции.

![Схема выводов MCU, ревизия 1](/img/boards/nero/nero-rev1-mcu-schematic.png)

# Other Resources {#other-resources}

Тема на RC Groups: https://www.rcgroups.com/forums/showthread.php?2734745-NERO-STM32F7-based-FC
