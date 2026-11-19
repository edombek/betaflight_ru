# Flytower F4 V2 {#flytower-f4-v2}

## Описание {#description}

Конструкция «всё в одном» от Exuav (https://www.facebook.com/EXUAV/): FC (F4), VTX (25–400 мВт), OSD (Betaflight), PDB, DShot ESC (40A), BlackBox (SD).

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

- MCU: STM32F405
- IMU: ICM-20608
- Прерывание IMU: SPI
- VCP: Да
- Аппаратные UART: 1
- OSD: Да, BetaFlight OSD (STM32 управляет микросхемой OSD по SPI в режиме DMA).
- Blackbox: Да (поддержка SD-карт до 32 ГБ)
- Общий PPM/UART: UART1, UART3, UART6, SOFTSERIAL × 2
- Датчик напряжения батареи: да
- Встроенный стабилизатор напряжения: Да
- Кнопки: режим загрузки F4
- Размер: плата 36x36 мм с крепёжными отверстиями 30.5 мм.

### Возможности {#features}

★ Практичность — удобный доступ к разъёмам
★ Гибкость — можно выбирать, какие разъёмы использовать
★ Сборка этажом — можно установить наш 4-in-1 ESC
★ Компактность — всего 36x36x15 мм (с радиатором охлаждения максимум 36*36*20 мм)
★ Вес — 26.3 грамма вместе с двумя платами сборки
★ Профессионализм — симметричная, аккуратная и простая установка в любой гоночный дрон
★ Плата 36x36 мм с крепёжными отверстиями 30.5 мм
★ MCU STM32 F405, работает на прошивке Betaflight (поддерживается с v3.1)
★ Слот SD-карты
★ Акселерометр и гироскоп ICM-20608 по шине SPI
★ STM32 управляет микросхемой OSD по SPI в режиме DMA: меньше нагрузка на CPU, выше скорость
★ Разъём micro USB
★ 1 разъём JST-SH на 6 контактов (PPM, PWM, SERIAL RX, GPIO, ADC, 3V, 5V, GND)
★ Контакты на плате легко подключаются к нашей следующей плате 4-in-1 ESC и PDB
★ Встроенный VTX (40 каналов) с регулируемой мощностью видеопередачи 25/400 мВт
★ Настройка VTX прямо из OSD полётного контроллера (мощность, частота)
★ 1 разъём JST-SH на 4 контакта для бипера и RGB-светодиодов WS2811
★ 1 разъём JST-SH на 4 контакта для передачи видео и аудио
★ 1 разъём IPX для простого подключения внешней антенны
★ 4 группы по 3 площадки для выходов моторов
★ 2 площадки для удобной пайки питания батареи

## Производители и дистрибьюторы {#manufacturers-and-distributors}

www.exuavrc.com
http://www.banggood.com/F4-Tower-Flight-Controller-Build-In-Accelerometer-Gyroscope-with-PDB-Buzzer-For-RC-Racer-p-1108717.html

## Разработчики {#designers}

Exuav

## Сопровождающие {#maintainers}

Exuav
Francisco Perea (fncisco)

## Похожие таргеты {#similar-targets}

[FishDroneF4](FISHDRONEF4)

## Варианты {#variants}

Отличия:

- ESC 4-in-1
- Больше возможностей настройки VTX.

## FAQ и известные проблемы {#faq--known-issues}

Нет.

## Другие ресурсы {#other-resources}

Руководство по настройке:
https://www.dropbox.com/s/0jjxp2tivvswze1/Fly%20FishTower%20F4%20Instructions%20V1.2.pdf?dl=0

Тема на Rcgroups:

https://www.rcgroups.com/forums/showthread.php?2813391-Flytower-F4-Flight-Controller-25-200-400mW-Switchable-FPV-VTX-OSD-DShot-40A-4in1-ESC

## Изображение {#image}

http://www.banggood.com/F4-Tower-Flight-Controller-Build-In-Accelerometer-Gyroscope-with-PDB-Buzzer-For-RC-Racer-p-1108717.html?p=3T212374947582016110
