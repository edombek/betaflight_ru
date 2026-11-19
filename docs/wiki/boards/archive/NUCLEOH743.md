# Nucleo H743 — запуск из RAM {#nucleo-h743---ram-based}

Этот таргет для Nucleo H743 полностью загружается в RAM микроконтроллера, что позволяет быстро проводить тестовые сборки при разработке и не изнашивать флеш-память.

Для прошивки и запуска нужно использовать утилиту ST-Link от ST Microelectronics.

## Подготовка платы {#board-preparation}

Чтобы после сброса микроконтроллер запускал прошивку из RAM, нужно изменить адрес загрузки:

- откройте диалог «Option Bytes»:

![Пункт меню «Option Bytes»](images/NUCLEOH743_RAMBASED_option_bytes.png)

- установите старшее слово BOOT_ADD0 в `0x2401`:

![Установка адреса загрузки](images/NUCLEOH743_RAMBASED_boot_address.png)

- нажмите «Apply».

## Установка {#installation}

Поскольку образ прошивки хранится только в RAM, это нужно делать после каждого включения платы.

- откройте диалог «Program»:

![Пункт меню «Program»](images/NUCLEOH743_RAMBASED_program.png)

- нажмите «Browse» и выберите hex-образ «NUCLEOH743_RAMBASED»;
- убедитесь, что отмечен пункт «Reset after programming»;
- нажмите «Start», чтобы начать прошивку:

![Загрузка и запуск программы](images/NUCLEOH743_RAMBASED_run.png)

- После завершения прошивки прошивка будет запущена.
