## ALIENWHOOP Board {#alienwhoop-board}

![Полётный контроллер AlienWhoop F7](https://cdn.shopify.com/s/files/1/2371/1335/products/IMG_20170922_213059_8cee69cc-6f5e-48d7-9d72-639ff104019a_1024x1024.jpg?v=1511621625)

Полётный контроллер AlienWhoop для рам Tiny Whoop, Blade Inductrix, Eachine, BetaFPV и других микроквадрокоптеров с коллекторными моторами. Лучший в своём классе полётный контроллер на BetaFlight.

- На выбор лучшие процессоры ARM:
  - Высокопроизводительное ядро ARM Cortex-M4 F4 от ST Microelectronics, CPU 168 МГц
  - Высокопроизводительное ядро ARM Cortex-M7 F7 от ST Microelectronics, CPU 216 МГц
  - Самый производительный вариант: ядро ARM Cortex-M4 F4 от ST Microelectronics, _РАЗОГНАННОЕ до 240 МГц!!_
- На выбор лучшие датчики движения:
  - Invensense MPU-6500, шестиосевой (гироскоп + акселерометр), энергоэффективное устройство MEMS MotionTracking™
  - Invensense MPU-9250, девятиосевой (гироскоп + акселерометр + компас), энергоэффективное устройство MEMS MotionTracking™
- Поддерживает выборку гироскопа 32 кГц и цикл PID 32 кГц с разогнанным F4 (_частота 32 кГц может быть не оптимальной в зависимости от выбранных функций; возможно, лучше 16/16 или 16/8_).
- Предельная мощность. На выбор: (1) MOSFET Fairchild Semiconductor FDMA410NZ с 9.5A непрерывно и 24A в импульсе для коллекторного мотора (8.5-мм керновый мотор на пределе), (2) MOSFET FDMA410NZT с 9.5A непрерывно и 63A в импульсе или (3) MOSFET _Infineon Technologies IRFHS8342_
- Площадки UART4 для пайки программируемой LED-ленты (СУПЕР!) на WS2812B RGB или RX/TX для Micro MinimOSD
- Поддерживает большинство последовательных внешних приёмников. Официально поддерживаются FrSky XM, XM+, R-XSR (SBUS/Fport), LemonRX DSM2 и DSMX (SBUS), а также FlySky FS-A8S (iBUS).

## MCU, датчики и возможности {#mcu-sensors-and-features}

## Аппаратное обеспечение {#hardware}

- MCU: STM32F405RGT6 или STM32F722RET6
- Мосфеты коллекторных моторов: Fairchild Semiconductor FDMA410NZ (9.5A/23A в импульсе), FDMA410NZT (9.5A/63A в импульсе) или MOSFET Infineon IRFHS8342 до 75A в импульсе
- IMU: MPU-6500 или MPU-9250 (оба по SPI)
- BARO: нет
- USB: STM32 VCP
- Аппаратные UART: площадки UART4 для Micro MinimOSD, LED-ленты и т. п.
- OSD: нет
- Blackbox: нет на V2; через встроенную флеш-память на V2.1
- Общий PPM/UART: нет
- Датчик напряжения батареи: N/A
- Датчик тока: нет
- Встроенный стабилизатор напряжения: 3.3V
- Кнопки: 2 перемычки (1: DFU, 2: привязка приёмника)

## Производители и дистрибьюторы {#manufacturers-and-distributors}

AlienWhoop (производители)

- BetaFPV: [https://betafpv.com/products/alienwhoop-f4-brushed-flight-controller](https://betafpv.com/products/alienwhoop-f4-brushed-flight-controller)
- TinyWhoop: https://www.tinywhoop.com/collections/electronics/products/alien-whoop-v2-1-f4-brushed-flight-controller
- Файлы для самостоятельной сборки здесь: [https://oshpark.com/shared_projects/p4hs6DbI](https://oshpark.com/shared_projects/p4hs6DbI)

## Разработчики {#designers}

AlienWhoop

## Сопровождающие {#maintainers}

@brucesdad13 (https://github.com/brucesdad13)

## Благодарности {#acknowledgements}

\*Благодарности: AlienWhoop V2 и 2.1 — переработка [AlienFlight F3 Quad Brushed V1](https://github.com/brucesdad13/AlienFlightArchive/tree/master/Flight-Controllers/F3-V1/F3-Quad)
