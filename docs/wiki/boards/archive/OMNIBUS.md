# OMNIBUS {#omnibus}

_Omnibus — по-латыни «для всех»._

## Описание {#description}

Полётный контроллер Omnibus F3 — это объединённые полётный контроллер и OSD, специально рассчитанные на простоту использования и отличную лётную производительность. Инерциальный датчик MPU6000 подключён по SPI и выбран за высокую надёжность, точность и скорость обновления. Плата без проблем работает с малым временем цикла и протоколами ESC. На плате есть барометр для измерения высоты и микросхема экранного меню (OSD), подключённая напрямую к основному процессору (MCU). Такая тесная интеграция MCU и OSD обеспечивает быстрое обновление изображения и простую настройку OSD прямо из конфигуратора BetaFlight. Больше не нужно возиться с USB/UART-адаптером и сторонним конфигуратором — всё встроено в программное обеспечение контроллера.

Для максимального удобства у OmnibusF3 есть встроенный стабилизатор напряжения, легко выдерживающий батарею до 5S. Не нужно возиться с PDB — просто подключите батарею прямо к полётному контроллеру, и можно лететь! Помимо надёжно спроектированной системы управления питанием OmnibusF3, приняты особые меры, чтобы чувствительная микросхема OSD была хорошо защищена, так что о проблемах с OSD можно не беспокоиться. Даже на 5S не нужен искрогаситель!

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

- MCU: STM32F3
- IMU: MPU6000 (SPI)
- Прерывание IMU: Да
- BARO: BMP280 (SPI)
- VCP: Да
- Аппаратные UART: 3
- OSD: Да, BetaFlight OSD (BFOSD)
- Blackbox: SD-карта
- Общий PPM/UART: UART3 (опционально)
- Датчик напряжения батареи: Да, подключён напрямую, монтаж не требуется
- Встроенный стабилизатор напряжения: Да, до 5S, 1.5A
- Мосфеты коллекторных моторов: Нет
- Кнопки: 2 (1: DFU, 2: не назначена)

### Возможности {#features}

- Датчик тока: PA1
- Passthrough BLHeli: Да
- LED-лента WS2811: Да
- Транспондер: Да
- Бипер: инвертированный

## Производители и дистрибьюторы {#manufacturers-and-distributors}

[Airbot](https://myairbot.com) (производитель)

Доступно здесь: http://shop.myairbot.com/index.php/flight-control/cleanflight-baseflight/omnibusv11.html

#### Дистрибьюторы {#distributors}

- http://www.readytoflyquads.com/

## Разработчики {#designers}

[Airbot](https://myairbot.com) и [Nathan](https://github.com/nathantsoi)

## Сопровождающие {#maintainers}

_(добавьте своё имя, если вы помогаете тестировать или пишете код для этой платы)_

[Nathan](https://github.com/nathantsoi)

## Похожие таргеты {#similar-targets}

_(добавьте здесь ссылки на описания плат, похожих по возможностям или функциям, но с отдельным таргетом)_

- [SirinFPV](/docs/wiki/boards/legacy/SIRINFPV)

## Варианты {#variants}

OMNIBUS AIO F3 PRO — http://shop.myairbot.com/index.php/omnibus-prov1-72.html

Отличия:

- Добавлен датчик тока
- Добавлен фильтр питания
- SBEC вместо LDO

## FAQ и известные проблемы {#faq--known-issues}

_(добавьте вопросы и ответы, известные проблемы и обходные решения, относящиеся именно к этой плате. незавершённые задачи связывайте с соответствующим issue или pull request на github)_

_формат: reporter [имя], (статус): суть проблемы_

#### Переназначение серв для самолёта / летающего крыла {#remap-servos-airplane--flying-wing}

Чтобы сервы работали, нужно переназначить в CLI контакты, сейчас назначенные моторам, на сервы!!!

Дамп ресурсов из моего CLI для летающего крыла выглядит так: моторы 3 и 4 переназначены на сервы 1 и 2.

`resource MOTOR 1 B08`
`resource MOTOR 2 B09`
`resource MOTOR 3 NONE`
`resource MOTOR 4 NONE`
`resource MOTOR 5 B07`
`resource MOTOR 6 B06`
`resource MOTOR 7 NONE`
`resource MOTOR 8 NONE`
`resource SERVO 1 A02`
`resource SERVO 2 A03`
`resource SERVO 3 NONE`
`resource SERVO 4 NONE`
`resource SERVO 5 NONE`
`resource SERVO 6 NONE`
`resource SERVO 7 NONE`
`resource SERVO 8 NONE`

### Настройка трикоптера в ßF 3.1.x {#setup-tricopter-in-ßf-31x}

Эта настройка для платы Flip32 F3 omnibus с Betaflight 3.1.6
Серве нужен внешний источник 5V с достаточным током для питания сервы. Встроенный 5V Omnibus не сможет питать серву.
Сначала нужно настроить выход мотора 4 для использования в качестве управления сервой.
В CLI итоговый результат для F3 omnibus должен выглядеть так, как показано ниже; для других плат просто подставьте свои назначения моторов.

CLI

`# resource`
`resource BEEPER 1 C15`
`resource MOTOR 1 B08`
`resource MOTOR 2 B09`
`resource MOTOR 3 A03`
`resource MOTOR 5 B07`
`resource MOTOR 6 B06`
`resource SERVO 1 A02`
`resource PPM 1 B04`
`resource LED_STRIP 1 A08`

Чтобы получить показанное выше, выполните в CLI следующие команды

`Resource`

Запишите, какой контакт назначен мотору 4 (то есть значение xx, в данном случае A02)

`Resource Motor 4 none`
`Resource Servo 1 A02`
`Save`

Включите экспертный режим на главной странице CleanFlight справа сверху.
Перейдите на вкладку Servo (она появится после включения экспертного режима).

На вкладке Servo
Выберите строку с Servo 0, пройдите по ней и поставьте «галочку в столбце CH4»

`Save`

Подключите хвостовую серву к выходу мотора 4.
(Я просто использовал сигнальный провод, подключённый к сигнальному выходу мотора 4)
Убедитесь, что у сервы есть питание 5V и земля от PDB или другого выбранного источника.

Моя хвостовая серва корректно работает на Flip F3 Omnibus.

Ещё несколько подсказок:

1. Если серва движется не в ту сторону, измените это на аппаратуре.
2. Судя по тому, что я смог понять, нумерация на вкладке Servo и ресурс номера сервы различаются,
   то есть Servo1 в CLI соответствует Servo 0 на странице вкладки Servo. Поэтому на вкладке Servo номер — это номер ресурса минус 1.
3. Если хотите назначить серву на функцию Aux, галочка ставится в поле A1–Axx. Например, чтобы назначить Aux 4, поставьте галочку в A4.
4. Нажимайте кнопку сохранения....при каждом изменении.

С уважением, BobFlyer

### Дополнительный контакт таймера {#extra-timer-pin}

Если вы используете S.BUS или другие приёмники Serial RX, вход приёмника можно перенести с разъёма SBUS/PPM (J8) на UART3 RX (F3: J22/PWM6, F3 Pro: J12/PWM6), а разъём SBUS/PPM оставить выделенным под сигнал PPM.

![](https://static.rcgroups.net/forums/attachments/5/9/3/2/6/3/t9770685-40-thumb-6547DA9F-A6FA-4217-BCB0-3355A92A6AC1.jpg?d=1486736891)

Сигнал PPM подключён к контакту MCU PB4, и его можно использовать для однопроводного программного последовательного порта, доступного в BF3.1.6 и новее.
(взято отсюда: https://www.rcgroups.com/forums/showthread.php?2831228-OMNIBUS-F3-F3-Pro-PPM-An-extra-timer-pin)

`feature -RX_PPM` // отключить rx-pwm
`feature RX_SERIAL` // переключиться на последовательный приёмник
`feature SOFTSERIAL` // включить программный последовательный порт
`resource SERIAL_TX 11 B04` // включить softSerial1 tx на контакте B04 (PPM на J8)
и/или `resource SERIAL_TX 12 B07` // включить softSerial2 tx на контакте B07 (PWM5 на J12)
`Save`

### Доработка обхода VCC-RAM на Club 24A {#club-24a-vcc-ram-bypass-hack}

если при использовании перемычки VCC-RAM ток измеряется неправильно, предлагается такое исправление.
![](https://static.rcgroups.net/forums/attachments/5/9/3/2/6/3/a9529383-153-OMNIBUS_F3_PRO_VCC-RAM_Bypass_0.jpg)
![](https://static.rcgroups.net/forums/attachments/5/9/3/2/6/3/a9529390-246-OMNIBUS_F3_PRO_VCC-RAM_Bypass_1.jpg)
![](https://static.rcgroups.net/forums/attachments/5/9/3/2/6/3/a9529395-59-OMNIBUS_F3_PRO_VCC-RAM_Bypass_3.jpg)

(взято отсюда: https://www.rcgroups.com/forums/showpost.php?p=36217140&postcount=640)

## Другие ресурсы {#other-resources}

Руководство по настройке: https://nathan.vertile.com/blog/2016/07/07/omnibus-typhoon-miniquad/

Тема на Rcgroups: http://www.rcgroups.com/forums/showthread.php?t=2711617

## Изображения {#image}

OMNIBUS AIO F3
![](http://shop.myairbot.com/media/catalog/product/cache/1/image/54b2359dd2430bcca06ee462d488eb40/o/m/omnibusf3-v1.1-3.jpg)
OMNIBUS AIO F3 PRO
![](http://shop.myairbot.com/media/catalog/product/cache/1/image/54b2359dd2430bcca06ee462d488eb40/o/m/omnibusf3-pro-4_1.jpg)
![](https://nathan.vertile.com/assets/images/blog/airbot/180/omnibusf3-pro-top-a0c107c7.png)
![](https://nathan.vertile.com/assets/images/blog/airbot/180/omnibusf3-pro-bottom-c19f8aea.png)
