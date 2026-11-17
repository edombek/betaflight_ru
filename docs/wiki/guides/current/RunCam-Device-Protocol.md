# Протокол RunCam Device {#runcam-device-protocol}

## Описание {#description}

RunCam Device Protocol — протокол последовательной связи, изначально разработанный для RunCam Split и аналоговых камер.

Сам протокол поддерживает не только полную навигацию по OSD-меню камеры, но и запуск записи на камерах типа split, а также передачу доступного места на SD-карте, синхронизацию текущей даты, запись в OSD и включение/выключение камеры или функции wifi (если она есть).

Не все возможности протокола сейчас поддерживаются в Betaflight, но и поддержка в Betaflight, и сам протокол продолжают развиваться.

В последнее время, подобно TBS SmartAudio и IRC Tramp, другие компании (например, Caddx) начали добавлять поддержку протокола в свои камеры.

## Сейчас поддерживаемые в Betaflight функции {#currently-supported-features-in-betaflight}

- Полное управление OSD камеры
- Запуск/остановка записи на камерах типа split
- Съёмка фото на камерах RunCam Split
- Включение/выключение Wi-Fi и питания на камерах RunCam Split

## Спецификация протокола {#protocol-specification}

Текущую спецификацию протокола можно найти здесь:

[!http://note.youdao.com/groupshare/?token=9AD3F89F0B92488E8241F58CAEDF7939&gid=29699666](http://note.youdao.com/groupshare/?token=9AD3F89F0B92488E8241F58CAEDF7939&gid=29699666)

---

## Настройка {#setup}

- На FC нужен один свободный неинвертированный UART (TX и RX)
- Выберите Runcam Device на вкладке Ports в Betaflight App для используемого UART.
- SoftSerial может работать с некоторыми устройствами и для некоторых функций (сообщалось, что SoftSerial работает с RunCam Split 2/Mini как минимум для функции кнопки записи).

## Поддерживаемые камеры/устройства и функции {#supported-camerasdevices-and-functions}

### Аналоговые/классические FPV-камеры {#analogclassic-fpv-cameras}

Подойдёт любая камера RunCam с поддержкой управления по UART.

Micro Swift 3, Runcam Racer 2 и т. п.

#### Поддерживаемые функции {#supported-features}

- Управление меню OSD
- Ярлыки вроде переключения сцен

### RunCam Split {#runcam-split}

Камеры RunCam Split (1, 2, mini и mini 2 и т. п.) тоже работают, но может потребоваться обновление прошивки. Первый RunCam Split поставлялся с другим протоколом — в любом случае обновите его, так как новые прошивки улучшают разные вещи.

#### Поддерживаемые функции: {#supported-features-1}

##### Управление меню OSD {#osd-menu-control}

Вход в меню OSD для смены настроек должен работать теми же стик-командами, что и [управление FPV-камерой](FPV-Camera-Control-Joystick-Emulation)

![Стик-команды управления камерой](/img/camera-control-stick-commands.png)

##### Имитация кнопок камеры (запись/фото/Wi-Fi/питание) {#camera-button-simulation-recordphotowifipower-button}

Демонстрация на видео: [https://goo.gl/tm8CPS](https://goo.gl/tm8CPS)

###### Подготовка {#preparation}

Прошивка: BetaFlight Firmware (≥3.2.0)
Программа конфигуратора: Betaflight Configurator (≥3.2.0)

Любой доступный интерфейс UART на BetaFlight

###### 1. Подключите RunCam Split к интерфейсу UART полётного контроллера {#1connect-the-runcam-split-with-the-uart-interface-of-the-flight-controller}

![split2_fc-01](https://s3-us-west-2.amazonaws.com/runcamfcfiles/split2_fc-01.jpg)

###### 2. Заставьте полётный контроллер распознать Split {#2make-the-flight-controller-recognize-the-split}

Например, подключим Split к интерфейсу UART 3 на BetaFlight: подключите полётный контроллер к компьютеру, затем откройте Betaflight App.
В столбце Peripherals строки UART3 (на вкладке Ports) выберите RunCam Device и нажмите Save And Reboot.
![bf-ports-setup-for-rcsplit](https://s3-us-west-2.amazonaws.com/runcamfcfiles/bf-ports-setup-for-rcsplit.png)

###### 3. Описание функций камеры и назначение им каналов аппаратуры {#3instructions-of-the-functions-of-the-camera-and-assigning-transmitter-channels-to-them}

В Betaflight App перейдите на вкладку Modes. Там есть новые режимы CAMERA WI-FI, CAMERA POWER и CAMERA CHANGE.

CAMERA WI-FI: включает/выключает WIFI камеры. В OSD камеры используется для подтверждения выбора.
CAMERA POWER: запускает/останавливает видео. В OSD камеры используется для перехода к следующему пункту меню.
CAMERA CHANGE MODE: переключает между тремя режимами — видео, фото и режимом настройки OSD. В OSD камеры выполняет выход из меню.
Назначьте нужной функции любой свободный канал, например:

Назначьте AUX1 на CAMERA WI-FI, диапазон 1900-2100
Назначьте AUX2 на CAMERA POWER, диапазон 1900-2100
Назначьте AUX3 на CAMERA CHANGE MODE, диапазон 1900-2100
![bf-modes-setup-for-rcsplit](https://s3-us-west-2.amazonaws.com/runcamfcfiles/bf-modes-setup-for-rcsplit.png)

###### 4. Назначьте канал на тумблер аппаратуры {#4assign-the-channel-to-the-switch-of-the-controller}

Выберите свою модель на аппаратуре, затем перейдите в интерфейс Mixer и назначьте канал на тумблер аппаратуры. Например, для OpenTX 2.2.0 назначьте каналы CH5, CH6 и CH7 на SA, SB и SD соответственно.
![IMG_0371-1](https://s3-us-west-2.amazonaws.com/runcamfcfiles/IMG_0371-1.jpg)

###### 5. Проверка {#5test}

Подайте питание на полётный контроллер и RunCam Split

Переведите SA вниз — камера включает/выключает WIFI
Переведите SB вниз — камера запускает/останавливает видео
Переведите SD вниз — камера переключается между тремя режимами: видео, фото и режим настройки OSD

### Caddx Turtle v2 {#caddx-turtle-v2}

Caddx тоже добавила поддержку протокола RunCam Device в последнем обновлении прошивки.
Однако учтите, что только Turtle v2 корректно поддерживает управление по UART, так как у v1 на плате были несовместимые подключения, несмотря на наличие площадок UART.

Для v1 всё ещё можно использовать [управление FPV-камерой](/docs/wiki/guides/current/FPV-Camera-Control-Joystick-Emulation), чтобы входить в OSD и управлять камерой с аппаратуры.

Учтите, что управление OSD отключается во время записи.

Поддержка CADDX: Turtle V2 поддерживает протокол RUNCAM без перепрошивки.

У Turtle V2 есть две разные аппаратные версии. Перепрошивка может привести к тому, что жёлтый экран перестанет работать. Если нужна техническая поддержка, обратитесь в официальный Facebook CADDXFPV.

#### Поддерживаемые функции: {#supported-features-2}

##### Управление меню OSD {#osd-menu-control-1}

Вход в меню OSD для смены настроек должен работать теми же стик-командами, что и [управление FPV-камерой](FPV-Camera-Control-Joystick-Emulation)

![Стик-команды управления камерой](/img/camera-control-stick-commands.png)

##### Имитация кнопок камеры (запись) {#camera-button-simulation-recording}

Как и с RunCam Split, поддерживаются запуск/остановка записи по тумблеру. Чтобы настроить это, следуйте инструкциям выше.

## Другие поддерживаемые устройства {#other-supported-devices}

### RunCam Control Adapter (имитация кабеля OSD) {#runcam-control-adapter-osd-cable-simulation}

RunCam Control Adapter, который подключается между пином OSD и UART на FC, позволяет перемещаться по меню OSD с аппаратуры.
Однако в отличие от [управления FPV-камерой](FPV-Camera-Control-Joystick-Emulation) дополнительные резисторы или конденсаторы не требуются.

В зависимости от устройства поддерживаются и некоторые быстрые клавиши. Например, удержание крена вправо переключает выбранную сцену при использовании Micro Swift2.

#### Руководство по настройке {#setup-guide}

![RC-CA_viki-manua](https://s3-us-west-2.amazonaws.com/runcamfcfiles/RC-CA_viki-manual_v3.jpg)

#### Список подтверждённо совместимых камер {#list-of-confirmed-compatible-cameras}

| Серия Swift        | Совместим |     | Серия Eagle   | Совместим |     | Серия Sparrow | Совместим |     | Серия Owl | Совместим |     | Серия Sky | Совместим |     | Nano | Совместим |
| ------------------ | --------- | --- | ------------- | --------- | --- | ------------- | --------- | --- | --------- | --------- | --- | --------- | --------- | --- | ---- | --------- |
| Swift 2            | Да        |     | Micro Eagle   | Да        |     | Sparrow       | Да        |     | Owl 2     | Да        |     | SKYPLUS   | Да        |     | Nano | Нет       |
| Micro Swift 2      | Да        |     | Eagle 2 Pro   | Да        |     | Micro Sparrow | Да        |     | Owl       | Нет       |     | SKY       | Да        |     |      |           |
| Swift 2 Rotor Riot | Да        |     | Night Eagle 2 | Да        |     |               |           |     |           |           |     |           |           |     |      |           |
| Micro Swift        | Да        |     | Eagle 2       | Да        |     |               |           |     |           |           |     |           |           |     |      |           |
| Swift Mini 2       | Да        |     | Eagle         | Нет       |     |               |           |     |           |           |     |           |           |     |      |           |
| Swift Mini         | Да        |     |               |           |     |               |           |     |           |           |     |           |           |     |      |           |
