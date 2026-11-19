# SP Racing H7 NANO {#sp-racing-h7-nano}

Полётный контроллер Seriously Pro SPRacingH7NANO оснащён процессором H7 с частотой 400 МГц, который работает вдвое быстрее плат предыдущего поколения на F7.
Для идеальной лётной производительности нужен быстрый контур управления: H7 на 400 МГц даёт всю необходимую вычислительную мощность.

SPRacingH7NANO имеет крепёжные отверстия 20x20, встроенный BEC 5V и логирование BlackBox на 128 МБ, а также поддерживает
внешние OSD (например, через камеру RunCam или VTX с CrossFire/CRSF, такие как TBS Unify Evo OSD/VTX).

Полная информация на сайте:

http://seriouslypro.com/spracingh7nano

Покупка плат напрямую у SeriouslyPro / SP Racing и у официальных продавцов помогает финансировать разработку ПО.

Купить: https://shop.seriouslypro.com/sp-racing-h7-nano

## Предыстория {#background}

SPRacingH7NANO — второй полётный контроллер на STM32H750, поставляемый с Betaflight. Как и предшествующий SPRacingH7EXTREME, он использует
систему сборки External Storage (EXST), которая позволяет загрузчику загружать прошивку полётного контроллера из внешней флеш-памяти.

Подробнее о системе EXST см. документацию EXST.

## Аппаратные возможности {#hardware-features}

SPRacingH7NANO выпускается в двух версиях: NANO-S (только площадки для пайки) и NANO-E (с разъёмами для 4-in-1 ESC + RX + IO)

### Плата SPRacingH7NANO FC {#spracingh7nano-fc-board}

![SPRacingH7NANO, сторона CPU](images/spracingh7nano-cpu.jpg)
![SPRacingH7NANO NANO-E и NANO-S](images/spracingh7nano-cpu-e-s.jpg)
![SPRacingH7NANO NANO-S, только площадки для пайки](images/spracingh7nano-pcb-top.jpg)
![SPRacingH7NANO NANO-E с разъёмами](images/spracingh7nano-pcb-top-with-connectors.jpg)

- CPU STM32H750, 400 МГц, включая FPU
- NAND-флеш-память 128 МБ (1 Гбит) через QuadSPI
- Малошумный акселерометр/гироскоп ICM20602 с отдельной фильтрацией (подключён через SPI)
- 4-слойная PCB толщиной 1.0 мм с медным золочением
- Импульсный BEC 5V для 2-6S, 1A
- Защитный диод TVS (NANO-E: установлен, NANO-S: опционально)
- Transponder circuitry (LED and code available separately)
- Схема бипера
- Аналоговый вход RSSI
- 8 выходов моторов (NANO-S: 8 на площадках, NANO-E: 4 на разъёме 4-in-1, 4 на площадках)
- 1 вывод Dual SPI + GPIO на разъём стека (только NANO-E)
- 6 последовательных портов (5x TX+RX + 1x только TX, двунаправленный)
- 3 светодиода 5V, 3V и STATUS (зелёный, синий, красный)
- PCB 26.5x26.5 мм со схемой крепёжных отверстий 20 мм
- Крепёжные отверстия 4 мм для мягких демпферов и болтов M3
- Разъём MicroUSB для настройки и программирования ESC
- Загрузка из внешней флеш-памяти.
- В комплекте 4 мягких демпфера.
- Опционально поставляется с 2 кабелями ввода-вывода JST-SH на 8 контактов (только NANO-E)
- Опционально поставляется с 2 кабелями ввода-вывода PicoBlade на 6 контактов (только NANO-E)

- 1 площадка для LED-ленты
- 2 площадки для выхода DAC (только NANO-S)
- 2 площадки для входа ADC (для выхода датчика тока 4-in-1 и т. п.)
- 2 площадки для UART8 RX/TX
- 2 площадки для питания 5V/GND
- 2 площадки для бипера
- 2 площадки для диода TVS
- 1 ряд площадок для моторов 1–4 + проводов батареи (только NANO-S)
- 1 ряд площадок для подключения RX (UART1 RX+TX, RSSI, 5V, GND, IR) (только NANO-S)
- 2 ряда площадок для дополнительного ввода-вывода (UART2, UART5, IR, LED-лента и т. п.)
- 2 разъёма JST-SH на 8 контактов для GND/5V/I2C/UART4/UART5 (порт ввода-вывода, например для внешнего модуля GPS)
- 2 разъёма JST-SH на 8 контактов для GND/5V/SWD/UART3 (порт ввода-вывода, например для отладки и т. п.)
- 1 разъём PicoBlade на 6 контактов для RX (только NANO-E)
- 1 разъём PicoBlade на 6 контактов для 4-in-1 ESC (только NANO-E)
- 1 площадка для BOOT
- 1 площадка для BIND
- Логотипы Cleanflight и Betaflight — они там есть, просто нужно их найти
- Логотип SP Racing
- 1 дополнительная пасхалка!

## Схемы подключения {#connection-diagrams}

Схемы подключения можно найти на сайте:

http://seriouslypro.com/spracingh7nano#diagrams

## Руководство {#manual}

Руководство можно скачать на сайте:

http://seriouslypro.com/files/SPRacingH7NANO-Manual-latest.pdf
