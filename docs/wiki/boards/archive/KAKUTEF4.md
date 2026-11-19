# KakuteF4-AIO {#kakutef4-aio}

## Описание {#description}

Полётный контроллер Holybro Kakute F4 All-In-One упрощает сборку мультиротора: он объединяет полётный контроллер (FC), плату распределения питания (PDB) и экранное меню (OSD). Компоновка Kakute F4 AIO упрощает подключение остальных компонентов мультиротора и позволяет собрать его аккуратно.

![](https://github.com/jamming/image/blob/master/kakuteF4-package1.jpg?raw=true)

## Возможности {#features}

• Поддержка Betaflight и Cleanflight.

• OSD Betaflight. Настройка PID, общих параметров, а также канала и мощности видеопередатчика — всё стиками передатчика и в очках.

• Встроенная развязка от вибраций. Чип «гироскопа» на этой плате установлен на виброизолирующий поролон, поэтому саму плату развязывать не нужно.

• Новый высокопроизводительный, малошумный и высокочувствительный IMU. ICM20689 с шестиосевым гироскопом и акселерометром. Работает на частоте до 32 кГц.

• Медная PCB толщиной 2 унции выдерживает длительный ток до 120A.

• Отдельная кнопка загрузчика для удобной прошивки.

• Низкопрофильная конструкция подходит даже для очень компактных рам.

• Входное напряжение от 7 до 42 В. Питание платы напрямую от полётной батареи до 6S (только на площадку «BAT»).

• Автоматический контроль напряжения. Отдельный провод vBat для контроля напряжения не нужен: Kakute F4 AIO измеряет напряжение непосредственно с провода питания батареи.

• Отфильтрованное выходное напряжение для чистого видео без помех. Встроенные стабилизаторы выдают 5 В до 1.5 А и 3.3 В до 200 мА для питания приёмника, видеопередатчика, FPV-камеры или LED-ленты.

• Поддержка pass-through BLHeli для удобного обновления и настройки ESC.

## Изображение {#image}

![Вид сверху](https://github.com/jamming/image/blob/master/kakuteF4aio-top.jpg?raw=true)

![Вид снизу](https://github.com/jamming/image/blob/master/kakuteF4aio-bottom.jpg?raw=true)

![Габариты](https://github.com/jamming/image/blob/master/kakuteF4-side.jpg?raw=true)

![Комплектация 1](https://github.com/jamming/image/blob/master/kakuteF4-package2.jpg?raw=true)
![Комплектация 2](https://github.com/jamming/image/blob/master/kakuteF4-package3.jpg?raw=true)

## Спецификации {#specifications}

• MCU: 32-битный процессор STM32F405RGT6

• IMU: ICM20689 (SPI)

• Баро: BMP280 (только в V2)

• Драйвер USB VCP (все UART доступны одновременно; USB не занимает UART)

• Аппаратные UART (UART1/3/6 в V1, UART1/3/4/5/6 в V2)

• Чип Dataflash 128 Мбит для логирования Blackbox

• Размеры: 35x43x6 мм (высота с учётом USB)

• Крепёжные отверстия: стандарт 30.5 мм по центрам

• Вес: 7 г

## Схема распиновки {#pinout-diagram}

![Схема распиновки](https://github.com/jamming/image/blob/master/kakuteF4-size.jpg?raw=true)

```
BUZ- : Piezo buzzer negative leg

BUZ+ : Piezo buzzer positive leg

LED       : WS2182 addressable LED signal wire

SmartPort : FrSky SmartPort Telemetry

R3, T3    : UART3 RX(with sbus invertor) and TX

R6, T6    : UART6 RX and TX

RSSI      : Analog (0-3.3v) RSSI input

3V3       : 3.3v output (200 mA max)

5V        : 5v output (1.5 A max)

M1 to M6  : Motor signal outputs

VO        : Video output to video transmitter

VI        : Video input from FPV camera

Boot      : Bootloader button

G         : Ground

B+        : Battery positive voltage (2S-6S)

+         : Main battery lead positive

-         : Main battery lead negative
```

## Код таргета {#target-code}

KAKUTEF4

## Аппаратные проекты (если доступны) {#hardware-designs-if-available}

Аппаратная часть сейчас закрыта.

## Производители и дистрибьюторы {#manufacturers-and-distributors}

www.holybro.com (производитель и разработчик)

Дистрибьюторы:

www.hobbyking.com;

www.banggood.com;

www.getfpv.com;

www.unmannedtechshop.co.uk;

www.gearbest.com;

## FAQ и известные проблемы {#faq--known-issues}

Документация функции «Board Align»

https://www.youtube.com/watch?v=jSzWRnAqsSY

Как проверить целостность цепи мультиметром

https://www.youtube.com/watch?v=MZ8YxBMQI5Q

Всё о драйверах Betaflight, включая их установку

https://www.youtube.com/watch?v=m4ygG6Y5zXI

SmartPort:

Двунаправленный инвертор Kakute F4 выполнен на MOSFET. На заводе мы проверяли SmartPort каждой платы с приёмником XSR и аппаратурой X9D. Но некоторые экземпляры XSR имеют повышенную входную ёмкость, из-за чего форма сигнала SmartPort искажается: в течение низкого уровня сигнал не опускается до 0 В. См. рисунок ниже.
![](https://github.com/jamming/image/blob/master/waveform.png?raw=true)

Если заменить резистор на KakuteF4 с 4.53K на 2.2K, форма сигнала становится нормальной. Возможно, в этом и причина.

![](https://github.com/jamming/image/blob/master/smartport.png?raw=true)
![](https://github.com/jamming/image/blob/master/waveform2.png?raw=true)

Если SmartPort работает нестабильно, попробуйте этот способ. Если нет SMD-резистора, можно использовать выводной резистор 5.1K, чтобы шунтировать сигнал SmartPort на GND. Эффект будет тем же.

Во второй партии мы заменили этот резистор с 4.53K на 2.2K.

## Другие ресурсы {#other-resources}

Руководство:
http://www.holybro.com/manual/Holybro_Kakute_F4_AIO_Manual_v1.4.pdf

Обсуждение:
https://www.rcgroups.com/forums/showthread.php?2904475-Holybro-Kakute-F4-AIO-Flight-Controller

Связаться с нами:

• Эл. почта: productservice@holybro.com

• Страница в Facebook: Holybro

• Группа в Facebook: Holybro Hobby Official Group
