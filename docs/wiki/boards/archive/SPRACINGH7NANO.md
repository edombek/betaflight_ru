# SP Racing H7 NANO {#sp-racing-h7-nano}

The Seriously Pro SPRacingH7NANO flight controller features a 400Mhz H7 CPU that runs twice as fast as the previous generation F7 boards.
Для идеальной лётной производительности нужен быстрый контур управления: H7 на 400 МГц даёт всю необходимую вычислительную мощность.

The SPRacingH7NANO is features a 20x20 mounting pattern, has integrated 5V BEC and 128MB BlackBox logging and has support for
external OSDs (e.g. via RunCam Camera or CrossFire/CRSF VTX's like the TBS Unify Evo OSD/VTX.)

Полная информация на сайте:

http://seriouslypro.com/spracingh7nano

Покупка плат напрямую у SeriouslyPro / SP Racing и у официальных продавцов помогает финансировать разработку ПО.

Shop here: https://shop.seriouslypro.com/sp-racing-h7-nano

## Предыстория {#background}

The SPRacingH7NANO FC is the second STM32H750 based FC to ship with Betaflight. Like the SPRacingH7EXTREME before it, it too uses
the External Storage (EXST) build system which allows a bootloader to load the flight-controller firmware from external flash.

Подробнее о системе EXST см. документацию EXST.

## Аппаратные возможности {#hardware-features}

The SPRacingH7NANO is available in two versions, the NANO-S (solder-pads only) or NANO-E (with connectors for 4in1 ESC + RX + IO)

### SPRacingH7NANO FC board. {#spracingh7nano-fc-board}

![SPRacingH7NANO CPU Side](images/spracingh7nano-cpu.jpg)
![SPRacingH7NANO NANO-E and NANO-S](images/spracingh7nano-cpu-e-s.jpg)
![SPRacingH7NANO NANO-S solder pads only](images/spracingh7nano-pcb-top.jpg)
![SPRacingH7NANO NANO-E with connectors](images/spracingh7nano-pcb-top-with-connectors.jpg)

- CPU STM32H750, 400 МГц, включая FPU
- NAND-флеш-память 128 МБ (1 Гбит) через QuadSPI
- Low-noise ICM20602 accelerometer/gyro with dedicated filtering(connected via SPI)
- 1.0mm thick 4-layer copper gold-plated PCB
- Импульсный BEC 5V для 2-6S, 1A
- TVS protection diode (NANO-E: Fitted, NANO-S: optional extra)
- Transponder circuitry (LED and code available separately)
- Схема бипера
- RSSI Analog input
- 8 motor outputs (NANO-S: 8 on pads, NANO-E: 4 on 4in1 connector, 4 on pads)
- 1x Dual SPI + GPIO breakout onto stacking connector (NANO-E only)
- 6 последовательных портов (5x TX+RX + 1x только TX, двунаправленный)
- 3 светодиода 5V, 3V и STATUS (зелёный, синий, красный)
- 26.5x26.5mm PCB with 20mm mounting hole pattern
- Крепёжные отверстия 4 мм для мягких демпферов и болтов M3
- Разъём MicroUSB для настройки и программирования ESC
- Bootable from External flash.
- В комплекте 4 мягких демпфера.
- Optionally supplied with 2x JST-SH 8-way IO cables. (NANO-E only)
- Optionally supplied with 2x PicoBlade 6-way IO cables. (NANO-E only)

- 1x solder pad for LED Strip
- 2x solder pad for DAC out (NANO-S only)
- 2x solder pad for ADC in (for 4in1 current sensor output, etc)
- 2x solder pads for UART8 RX/TX
- 2x solder pads for 5V/GND power
- 2x solder pads for Buzzer
- 2x solder pads for TVS Diode
- 1x Row of pads for Motor 1-4 + Battery wires (NANO-S only)
- 1x Row of pads for RX connections (UART1 RX+TX, RSSI, 5V, GND, IR) (NANO-S only)
- 2x Rows of pads for additional IO (UART2,UART5,IR,LED-Strip,etc)
- 2x 8pin JST-SH socket for GND/5V/I2C/UART4/UART5 (IO port, e.g. for external GPS module)
- 2x 8pin JST-SH socket for GND/5V/SWD/UART3 (IO port, e.g. for debugging, etc)
- 1x 6pin PicoBlade socket for RX (NANO-E only)
- 1x 6pin PicoBlade socket for 4in1 ESC (NANO-E only)
- 1x solder pads for BOOT
- 1x solder pads for BIND
- Cleanflight and Betaflight logos - they're on there, you just have to find them
- Логотип SP Racing
- 1x Additional easter egg!

## Схемы подключения {#connection-diagrams}

Схемы подключения можно найти на сайте:

http://seriouslypro.com/spracingh7nano#diagrams

## Руководство {#manual}

Руководство можно скачать на сайте:

http://seriouslypro.com/files/SPRacingH7NANO-Manual-latest.pdf
