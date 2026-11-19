# BlueJay F4 {#bluejay-f4}

## Описание {#description}

Простой и красивый полётный контроллер на STM32F4. Замена Naze на F4.

![BlueJayF4, ревизия 3](https://cloud.githubusercontent.com/assets/6168871/21573427/4e0d21f2-cf38-11e6-893d-73e1eb90bfd0.png)

Два варианта (в нескольких ревизиях). Полноразмерный 36x36 мм (крепёжные отверстия 30.5x30.5) и мини-версия 25x25 мм (отверстия 20x20).

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

- MCU: STM32F405RTG6
- IMU: ICM-20602 (SPI) в ревизии 4, ICM-20608-G (SPI) в ревизии 3 (и мини), MPU9250 (SPI) в ревизиях 1 и 2
- Прерывание IMU: Да
- BARO: опционально на полноразмерной, на мини отсутствует.
- VCP: Да
- Аппаратные UART: 3 (4 на полноразмерной при переназначении моторов квадрокоптера)
- OSD: совместимые контакты для MinimOSD на UART3 (можно установить этажом) на полноразмерной плате
- Blackbox: Да (16 МБ в ревизии 3, 2 МБ в ревизии 1), SD-карта в полноразмерных ревизиях 2 и 3 (на мини SD-карты нет)
- PPM/UART общий: UART6
- Датчик напряжения батареи: Да, подключён напрямую, монтаж не требуется (если используется Pololu на полноразмерной версии); на мини нужна проводка к питанию VBAT на PDB
- Встроенный стабилизатор напряжения: опция с надстройкой Pololu на полноразмерных ревизиях 3 и 4
- Кнопка для перевода платы в режим DFU

### Возможности {#features}

- Датчик тока: доступен как вход АЦП, но требует шунта на PDB или в кабеле батареи.
- Passthrough BLHeli: Да
- LED-лента WS2811: Да (на выходе мотора 5)
- Транспондер: Нет

## Производители и дистрибьюторы {#manufacturers-and-distributors}

Эти платы (полноразмерная и мини) продаются в некоторых интернет-магазинах RC и напрямую у производителя BlueJayRC.

Доступно здесь: [BlueJayRC.com](https://bluejayrc.com)

## Аппаратные проекты (если доступны) {#hardware-designs-if-available}

Аппаратная часть сейчас закрыта. Возможно, в будущем старые ревизии будут открыты.

## Варианты {#variants}

BlueJayF4 ревизий 1, 2 и 3, включая мини.

Ревизия 3 (мини) (также есть PDB)
![BlueJayF4 мини](https://cloud.githubusercontent.com/assets/6168871/21573442/6dd9f65e-cf38-11e6-979c-87ccb497e97d.png)

Ревизия 3 (полноразмерная)
![BlueJayF4, ревизия 3](https://cloud.githubusercontent.com/assets/6168871/21573427/4e0d21f2-cf38-11e6-893d-73e1eb90bfd0.png)

![BlueJayF4, ревизия 3, вид снизу](https://cloud.githubusercontent.com/assets/6168871/21573428/4e11abfa-cf38-11e6-9fb7-0153eaf0ff61.jpg)

Ревизия 2 (полноразмерная)
![BlueJayF4, ревизия 2](https://cloud.githubusercontent.com/assets/6168871/21573437/6458d622-cf38-11e6-9195-baab4166d8d4.jpg)

## Информация о конфигурации {#configuration-information}

### Схемы подключения {#wiring-diagrams}

![Схема подключения, ревизия 4](/img/boards/bluejayf4/bluejayf4-rev4-wiring.png)

![Схема подключения, ревизия 3](/img/boards/bluejayf4/bluejayf4-rev3-wiring.jpg)

### FrSky Smartport {#frsky-smartport}

FrSky SmartPort (или S.Port) инвертирован и работает в полудуплексе. Приёмник X4R или XSR можно доработать по инструкции здесь [https://blck.mn/2016/06/smartport-the-frsky-x4rs-and-betaflight/](https://blck.mn/2016/06/smartport-the-frsky-x4rs-and-betaflight/) и здесь (более аккуратная доработка с простым переключением между инвертированным и неинвертированным режимом) [https://blck.mn/2016/12/smartport-frsky-x4rs-and-betaflight-part-2/](https://blck.mn/2016/12/smartport-frsky-x4rs-and-betaflight-part-2/)

В ревизии 3 добавление диода на UART1 и использование сборок BF3.1 или новее позволяют подключать S.Port напрямую, не дорабатывая приёмник.

![](https://cloud.githubusercontent.com/assets/6168871/21573182/a800cbbc-cf35-11e6-90a5-ccdb9159eec1.png)

В CLI нужно выполнить следующую команду:

`set sport_halfduplex=OFF`

### Отладка Serial Wire {#serial-wire-debug}

Выход Serial Wire Debug расположен на обратной стороне платы и имеет распиновку, совместимую с отладочными платами STM32Fx, что позволяет использовать их как адаптер SWD:

![Схема подключения SWD, ревизия 4](/img/boards/bluejayf4/bluejayf4-rev4-wiring-swd.png)

![BlueJayF4 SWD, ревизия 2](/img/boards/bluejayf4/bluejayf4-rev2-wiring-swd.jpg)

# Известные проблемы: {#known-issues}

В ревизии 2 требуется доработка резистора, чтобы плата не падала при включении питания. В ревизии 3 этой проблемы нет.

Чтобы выполнить доработку резистора в ревизии 2, ориентируйтесь на рисунок ниже:
![Доработка резистора](https://cloud.githubusercontent.com/assets/6168871/17614652/3daa257c-60ab-11e6-8567-ab51625e8e89.png)

Встроенный стабилизатор ревизии 2 ограничен по току, поэтому его заменили надстройкой Pololu для большей гибкости.
![Припаянный Pololu](https://cloud.githubusercontent.com/assets/6168871/17614559/abe4d650-60aa-11e6-8c85-93ed35a8b04f.jpg)

# Other Resources {#other-resources}

Тема на Rcgroups: http://www.rcgroups.com/forums/showthread.php?t=2593106

# Настройка четвёртого UART (3.2 и новее) {#configuring-4th-uart-32-and-later}

- Четвёртый аппаратный UART (UART4) поддерживается на выходах моторов 1 и 2, но скрыт, пока его явно не включить командами resource.
- Выходы моторов 1 и 2 нужно переназначить, чтобы избежать конфликта с UART4.

### Пример {#example}

Ниже приведена последовательность команд resource для настройки UART4, сдвига выходов моторов на два (мотор 1 на выход 3, мотор 2 на выход 4 и так далее) и использования площадки DEBUG для LED-ленты.

```
# Disable functions on motor outputs 5 and 6 so motors can be shifted by two
resource SERIAL_TX 11 NONE
resource SERIAL_RX 11 NONE
resource MOTOR 5 NONE
resource MOTOR 6 NONE

# Remap LED
resource LED_STRIP 1 B03

# Remap motors
resource MOTOR 3 B00
resource MOTOR 4 B01
resource MOTOR 1 A02
resource MOTOR 2 A03

# Configure UART4
resource SERIAL_TX 4 A00
resource SERIAL_RX 4 A01
```
