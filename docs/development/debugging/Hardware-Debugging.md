# Отладка аппаратного обеспечения {#hardware-debugging}

Код можно скомпилировать с отладочной информацией, затем загрузить отладочную версию в плату через адаптер JLink/St-Link и пошагово выполнять код в своей IDE.

Подробнее о необходимом оборудовании и настройке IDE Eclipse — [здесь](/docs/development/debugging/Hardware-Debugging-in-Eclipse)

Руководство для Visual Studio находится здесь:
http://visualgdb.com/tutorials/arm/st-link/

Это видео также помогает понять процесс:
https://www.youtube.com/watch?v=kjvqySyNw20

## Оборудование {#hardware}

Существуют разные решения для отладки; клоны Segger J-Link дешевы и, как известно, работают в Windows с платформами Naze и Olimexino.

### Устройства J-Link {#j-link-devices}

Segger выпускает превосходные отладчики и отладочное ПО.

Сервер Segger J-Link GDB можно получить здесь.

http://www.segger.com/jlink-software.html

#### Версия Segger J-Link EDU для хобби и обучения {#segger-j-link-edu-version-for-hobbyists-and-educational-use}

![Segger J-Link EDU](../assets/hardware/j-link-edu.jpg)

https://www.segger.com/j-link-edu.html

#### Отладчик/эмулятор USB-MiniJTAG J-Link JTAG/SWD {#usb-minijtag-j-link-jtagswd-debuggeremulator}

http://www.hotmcu.com/usbminijtag-jlink-jtagswd-debuggeremula%E2%80%8Btor-p-29.html?cPath=3_25&zenid=fdefvpnod186umrhsek225dc10

![THAOYU USB-MiniJTAG](../assets/hardware/THAOYU-USB-MiniJTAG.jpg)

##### Адаптер ARM-JTAG-20-10 {#arm-jtag-20-10-adapter}

https://www.olimex.com/Products/ARM/JTAG/ARM-JTAG-20-10/
http://uk.farnell.com/jsp/search/productdetail.jsp?sku=2144328

![OLIMEX ARM JTAG ADAPTER](../assets/hardware/OLIMEX-ARM-JTAG-ADAPTER-2144328-40.jpg)

#### Отладочная плата CJMCU-STM32 с загрузчиком Jlink, программатор Jlink ARM {#cjmcu-stm32-singlechip-development-board-jlink-downloader-jlink-arm-programmer}

![Программатор CJMCU-STM32 Jlink ARM, вид спереди](../assets/hardware/cjmcu-jlink-front.jpg)

![Программатор CJMCU-STM32 Jlink ARM, вид сзади](../assets/hardware/cjmcu-jlink-back.jpg)

http://www.goodluckbuy.com/cjmcu-stm32-singlechip-development-board-jlink-downloader-jlink-arm-programmer.html

### Устройства STLink V2 {#stlink-v2-devices}

Устройства STLink V2 тоже можно использовать — через OpenOCD.

#### CEPark STLink V2 {#cepark-stlink-v2}

![CEPark STLink V2](../assets/hardware/cepark-stlink-v2-front.jpg)

http://www.goodluckbuy.com/cepark-stlink-st-link-v2-emulator-programmer-stm8-stm32-downloader.html

## Параметры компиляции {#compilation-options}

используйте аргумент make `DEBUG=GDB`.

Может оказаться, что при компиляции всех файлов с отладочной информацией программа слишком велика для целевого устройства. В этом случае есть варианты:

- Скомпилируйте все файлы без отладочной информации (`make clean`, `make ...`), затем пересохраните или выполните `touch` для файлов, которые хотите отлаживать по шагам, и запустите `make DEBUG=GDB`. Интересующие вас файлы перекомпилируются с отладочными символами, и вы получите меньший двоичный файл, который должен поместиться на устройство.
- Можно использовать отладочную плату вроде PORT103R — у отладочных плат часто больше флеш-памяти.

## OSX {#osx}

### Установка OpenOCD через Brew {#install-openocd-via-brew}

ruby -e "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/master/install)"

brew install openocd

### Отладочный сервер GDB {#gdb-debug-server}

#### J-Link {#j-link}

##### Windows {#windows}

Запустите программу J-Link GDB Server и настройте её через интерфейс.

#### OpenOCD {#openocd}

##### Windows {#windows-1}

Таргеты STM32F103

```
"C:\Program Files (x86)\UTILS\openocd-0.8.0\bin-x64\openocd-x64-0.8.0.exe" -f interface/stlink-v2.cfg -f target/stm32f1x_stlink.cfg
```

Таргеты STM32F30x

```
"C:\Program Files (x86)\UTILS\openocd-0.8.0\bin-x64\openocd-x64-0.8.0.exe" -f scripts\board\stm32f3discovery.cfg
```

##### OSX/Linux {#osxlinux}

Таргеты STM32F30x

```
	openocd -f /usr/share/openocd/scripts/board/stm32vldiscovery.cfg
```
