# SP Racing H7 ZERO {#sp-racing-h7-zero}

The Seriously Pro SPRacingH7ZERO flight controller features a 400Mhz H7 CPU that runs twice as fast as the previous generation F7 boards.
Для идеальной лётной производительности нужен быстрый контур управления: H7 на 400 МГц даёт всю необходимую вычислительную мощность.

The SPRacingH7ZERO has integrated OSD (on-screen-display) and single gyro, BMP388 barometer and 2-6SBEC.

Easy to solder! - One entire side of the PCB is dedicated to solder pads.

Полная информация на сайте:

http://seriouslypro.com/spracingh7zero

Покупка плат напрямую у SeriouslyPro / SP Racing и у официальных продавцов помогает финансировать разработку ПО.

Shop here: https://shop.seriouslypro.com/sp-racing-h7-zero

## Предыстория {#background}

The SPRacingH7ZERO FC is the third STM32H750 based FC to ship with Betaflight. Like the SPRacingH7NANO and SPRacingH7EXTREME before it, it too uses
the External Storage (EXST) build system which allows a bootloader to load the flight-controller firmware from external flash.

Подробнее о системе EXST см. документацию EXST.

## Цели дизайна {#design-goals}

- Easy connection for 2 \* 4in1 ESCs for 8 motor outputs.
- No premium hardware features like Microphone, Audio Mixer, Transponder Circuit, Current Sensor or Dual Gyro - See SPRacingH7EXTREME
- Cheaper than SPRacingH7EXTREME.
- No integrated PDB.
- Single sided PCB.

## Аппаратные возможности {#hardware-features}

![SPRacingH7ZERO top](images/spracingh7zero-pcb-top.jpg)
![SPRacingH7ZERO bottom](images/spracingh7zero-pcb-bottom.jpg)

- CPU STM32H750, 400 МГц, включая FPU
- NAND-флеш-память 128 МБ (1 Гбит) через QuadSPI
- Low-noise ICM20602 accelerometer/gyro (connected via SPI)
- BMP388 Barometer (I2C + interrupt)
- OSD with customisable layout, profiles and configuration menu system
- MicroSD card slot (SD/SDHC, upto 32GB) connected via 4-Bit SDIO
- Импульсный BEC 5V для 2-6S, 1A
- TVS protection diode
- Dedicated 500mA VREG for sensors and SD card, with extra filter capacitors
- Second 500mA VREG for CPU, and other peripherals
- Схема бипера
- 8 motor outputs. All in a row, with signal ground connections.
- RSSI Analog input.
- 6 последовательных портов (5x TX+RX + 1x только TX, двунаправленный)
- 3 светодиода 5V, 3V и STATUS (зелёный, синий, красный)
- 37x37mm PCB with 30.5mm mounting hole pattern
- Крепёжные отверстия 4 мм для мягких демпферов и болтов M3
- Разъём MicroUSB для настройки и программирования ESC
- Bootable from SD Card or External flash.
- В комплекте 4 мягких демпфера.
- Optionally supplied with 2x Audio/Video cables. (Camera Input, VTX Output)
- 1x Side-press BOOT button (top mounted)
- 1x Side-press VTX/Settings button (top mounted)
- 2x 5V/BATTERY voltage selectors for Camera and VTX outputs
- Cleanflight and Betaflight logos
- Логотип SP Racing
- Additional easter-eggs!

## Схемы подключения {#connection-diagrams}

Схемы подключения можно найти на сайте:

http://seriouslypro.com/spracingh7zero#diagrams

## Руководство {#manual}

Руководство можно скачать на сайте:

http://seriouslypro.com/files/SPRacingH7ZERO-Manual-latest.pdf
