---
sidebar_position: 4
sidebar_label: Сборка в Fedora
title: Сборка в Fedora
---

# Сборка в Fedora 44 {#building-in-fedora-44}

Это руководство описывает сборку прошивки и конфигуратора Betaflight в Fedora 44.

## Клонирование репозитория Betaflight и установка инструментов {#clone-betaflight-repository-and-install-toolchain}

Установите зависимости сборки (`clang` и `libblocksruntime-devel` нужны для юнит-тестов через `make test`):

```bash
$ sudo dnf check-update
$ sudo dnf install git clang libblocksruntime-devel
$ sudo dnf group install "C Development Tools and Libraries"
```

Клонируйте репозиторий, установите инструменты ARM и соберите:

```bash
$ git clone https://github.com/betaflight/betaflight.git
$ cd betaflight
$ make arm_sdk_install
$ make configs
$ make MATEKH743
```

## Обновление и пересборка прошивки {#updating-and-rebuilding-firmware}

```bash
$ cd betaflight
$ git pull
$ make clean
$ make configs
$ make MATEKH743
```

## Сборка конфигуратора Betaflight {#building-the-betaflight-configurator}

Установите Node.js 24 с помощью [nvm](https://github.com/nvm-sh/nvm):

```bash
$ curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
$ source ~/.bashrc
$ nvm install 24
```

Либо, если предпочитаете системные пакеты:

```bash
$ sudo dnf install nodejs24-bin
```

Установите системные зависимости, клонируйте репозиторий и соберите:

```bash
$ sudo dnf install libatomic rpm-build dpkg
$ git clone https://github.com/betaflight/betaflight-configurator.git
$ cd betaflight-configurator
$ npm install
$ npm run dev
```

Так запускается сервер разработки на `http://localhost:8080/`.

Примечание: актуальную требуемую версию Node.js см. в файле [.nvmrc](https://github.com/betaflight/betaflight-configurator/blob/master/.nvmrc).

## Установка Chromium {#installing-chromium}

Конфигуратору Betaflight нужен браузер на основе Chromium для поддержки [WebSerial API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Serial_API) (Firefox не поддерживает WebSerial). Установите Chromium через dnf:

```bash
$ sudo dnf install chromium
```

Откройте `http://localhost:8080/` в Chromium, чтобы использовать сборку конфигуратора для разработки с доступом к последовательным устройствам.

## Права доступа к последовательным портам {#serial-permissions}

Если ModemManager установлен, удалите его, чтобы он не мешал подключению полётного контроллера:

```bash
$ sudo dnf remove ModemManager
```

Добавьте себя в группу `dialout`:

```bash
$ sudo usermod -aG dialout $(whoami)
```

Создайте файл правил udev для доступа к устройствам DFU и USB-последовательным адаптерам. Сохраните и перезагрузитесь после добавления следующего содержимого:

```bash
$ sudo nano /etc/udev/rules.d/45-stdfu-permissions.rules

# Notify ModemManager this device should be ignored
ACTION!="add|change|move", GOTO="mm_usb_device_blacklist_end"
SUBSYSTEM!="usb", GOTO="mm_usb_device_blacklist_end"
ENV{DEVTYPE}!="usb_device", GOTO="mm_usb_device_blacklist_end"

# STM32 DFU
ATTRS{idVendor}=="0483", ATTRS{idProduct}=="df11", ENV{ID_MM_DEVICE_IGNORE}="1"
# GD32 DFU
ATTRS{idVendor}=="28e9", ATTRS{idProduct}=="0189", ENV{ID_MM_DEVICE_IGNORE}="1"
# AT32 DFU
ATTRS{idVendor}=="2e3c", ATTRS{idProduct}=="df11", ENV{ID_MM_DEVICE_IGNORE}="1"
# APM32 DFU
ATTRS{idVendor}=="314b", ATTRS{idProduct}=="0106", ENV{ID_MM_DEVICE_IGNORE}="1"
# X32 DFU
ATTRS{idVendor}=="3997", ATTRS{idProduct}=="df11", ENV{ID_MM_DEVICE_IGNORE}="1"
# UM32 DFU
ATTRS{idVendor}=="396a", ATTRS{idProduct}=="df00", ENV{ID_MM_DEVICE_IGNORE}="1"
# RP2350 (Raspberry Pi Pico) Bootloader
ATTRS{idVendor}=="2e8a", ATTRS{idProduct}=="000f", ENV{ID_MM_DEVICE_IGNORE}="1"

# Flight controller USB (VCP)
# STM32 VCP
ATTRS{idVendor}=="0483", ATTRS{idProduct}=="5740", ENV{ID_MM_DEVICE_IGNORE}="1"
# STM32 ST-Link VCP (NUCLEO boards)
ATTRS{idVendor}=="0483", ATTRS{idProduct}=="374e", ENV{ID_MM_DEVICE_IGNORE}="1"
# STM32 in HID mode
ATTRS{idVendor}=="0483", ATTRS{idProduct}=="3256", ENV{ID_MM_DEVICE_IGNORE}="1"
# GD32 VCP
ATTRS{idVendor}=="28e9", ATTRS{idProduct}=="018a", ENV{ID_MM_DEVICE_IGNORE}="1"
# AT32 VCP
ATTRS{idVendor}=="2e3c", ATTRS{idProduct}=="5740", ENV{ID_MM_DEVICE_IGNORE}="1"
# APM32 VCP
ATTRS{idVendor}=="314b", ATTRS{idProduct}=="5740", ENV{ID_MM_DEVICE_IGNORE}="1"
# X32 VCP
ATTRS{idVendor}=="3997", ATTRS{idProduct}=="5740", ENV{ID_MM_DEVICE_IGNORE}="1"
# UM32 VCP
ATTRS{idVendor}=="396a", ATTRS{idProduct}=="1000", ENV{ID_MM_DEVICE_IGNORE}="1"
# RP2350 (Raspberry Pi Pico) VCP
ATTRS{idVendor}=="2e8a", ATTRS{idProduct}=="0009", ENV{ID_MM_DEVICE_IGNORE}="1"

# USB-to-Serial
# FTDI FT232R
ATTRS{idVendor}=="0403", ATTRS{idProduct}=="6001", ENV{ID_MM_DEVICE_IGNORE}="1"
# FTDI FT2232H (also ESP-Prog)
ATTRS{idVendor}=="0403", ATTRS{idProduct}=="6010", ENV{ID_MM_DEVICE_IGNORE}="1"
# FTDI FT4232H
ATTRS{idVendor}=="0403", ATTRS{idProduct}=="6011", ENV{ID_MM_DEVICE_IGNORE}="1"
# FTDI FT232H
ATTRS{idVendor}=="0403", ATTRS{idProduct}=="6014", ENV{ID_MM_DEVICE_IGNORE}="1"
# FTDI FT230X/FT231X
ATTRS{idVendor}=="0403", ATTRS{idProduct}=="6015", ENV{ID_MM_DEVICE_IGNORE}="1"
# Silicon Labs CP210x
ATTRS{idVendor}=="10c4", ATTRS{idProduct}=="ea60", ENV{ID_MM_DEVICE_IGNORE}="1"
# Silicon Labs CP210x
ATTRS{idVendor}=="10c4", ATTRS{idProduct}=="ea61", ENV{ID_MM_DEVICE_IGNORE}="1"
# Silicon Labs CP210x
ATTRS{idVendor}=="10c4", ATTRS{idProduct}=="ea62", ENV{ID_MM_DEVICE_IGNORE}="1"
# Silicon Labs CP2105
ATTRS{idVendor}=="10c4", ATTRS{idProduct}=="ea70", ENV{ID_MM_DEVICE_IGNORE}="1"
# Silicon Labs CP2108
ATTRS{idVendor}=="10c4", ATTRS{idProduct}=="ea71", ENV{ID_MM_DEVICE_IGNORE}="1"
# WCH CH341
ATTRS{idVendor}=="1a86", ATTRS{idProduct}=="5523", ENV{ID_MM_DEVICE_IGNORE}="1"
# WCH CH340 (variant)
ATTRS{idVendor}=="1a86", ATTRS{idProduct}=="7522", ENV{ID_MM_DEVICE_IGNORE}="1"
# WCH CH340
ATTRS{idVendor}=="1a86", ATTRS{idProduct}=="7523", ENV{ID_MM_DEVICE_IGNORE}="1"
# WCH CH340S
ATTRS{idVendor}=="1a86", ATTRS{idProduct}=="7584", ENV{ID_MM_DEVICE_IGNORE}="1"
# WCH CH343
ATTRS{idVendor}=="1a86", ATTRS{idProduct}=="55d3", ENV{ID_MM_DEVICE_IGNORE}="1"
# WCH CH9102
ATTRS{idVendor}=="1a86", ATTRS{idProduct}=="55d4", ENV{ID_MM_DEVICE_IGNORE}="1"
# Prolific PL2303
ATTRS{idVendor}=="067b", ATTRS{idProduct}=="2303", ENV{ID_MM_DEVICE_IGNORE}="1"
# Prolific PL2303GC
ATTRS{idVendor}=="067b", ATTRS{idProduct}=="23a3", ENV{ID_MM_DEVICE_IGNORE}="1"
# Microchip MCP2221
ATTRS{idVendor}=="04d8", ATTRS{idProduct}=="00dd", ENV{ID_MM_DEVICE_IGNORE}="1"
# Microchip MCP2200
ATTRS{idVendor}=="04d8", ATTRS{idProduct}=="00df", ENV{ID_MM_DEVICE_IGNORE}="1"
# Espressif ESP32-S3/C3 USB-Serial/JTAG
ATTRS{idVendor}=="303a", ATTRS{idProduct}=="1001", ENV{ID_MM_DEVICE_IGNORE}="1"

LABEL="mm_usb_device_blacklist_end"

# STM32 DFU Access
SUBSYSTEM=="usb", ATTRS{idVendor}=="0483", ATTRS{idProduct}=="df11", TAG+="uaccess"
# GD32 DFU Access
SUBSYSTEM=="usb", ATTRS{idVendor}=="28e9", ATTRS{idProduct}=="0189", TAG+="uaccess"
# AT32 DFU Access
SUBSYSTEM=="usb", ATTRS{idVendor}=="2e3c", ATTRS{idProduct}=="df11", TAG+="uaccess"
# APM32 DFU Access
SUBSYSTEM=="usb", ATTRS{idVendor}=="314b", ATTRS{idProduct}=="0106", TAG+="uaccess"
# X32 DFU Access
SUBSYSTEM=="usb", ATTRS{idVendor}=="3997", ATTRS{idProduct}=="df11", TAG+="uaccess"
# UM32 DFU Access
SUBSYSTEM=="usb", ATTRS{idVendor}=="396a", ATTRS{idProduct}=="df00", TAG+="uaccess"
# RP2350 (Raspberry Pi Pico) Bootloader Access
SUBSYSTEM=="usb", ATTRS{idVendor}=="2e8a", ATTRS{idProduct}=="000f", TAG+="uaccess"

# USB-to-Serial Access
# FTDI FT232R
SUBSYSTEM=="usb", ATTRS{idVendor}=="0403", ATTRS{idProduct}=="6001", TAG+="uaccess"
# FTDI FT2232H (also ESP-Prog)
SUBSYSTEM=="usb", ATTRS{idVendor}=="0403", ATTRS{idProduct}=="6010", TAG+="uaccess"
# FTDI FT4232H
SUBSYSTEM=="usb", ATTRS{idVendor}=="0403", ATTRS{idProduct}=="6011", TAG+="uaccess"
# FTDI FT232H
SUBSYSTEM=="usb", ATTRS{idVendor}=="0403", ATTRS{idProduct}=="6014", TAG+="uaccess"
# FTDI FT230X/FT231X
SUBSYSTEM=="usb", ATTRS{idVendor}=="0403", ATTRS{idProduct}=="6015", TAG+="uaccess"
# Silicon Labs CP210x
SUBSYSTEM=="usb", ATTRS{idVendor}=="10c4", ATTRS{idProduct}=="ea60", TAG+="uaccess"
# Silicon Labs CP210x
SUBSYSTEM=="usb", ATTRS{idVendor}=="10c4", ATTRS{idProduct}=="ea61", TAG+="uaccess"
# Silicon Labs CP210x
SUBSYSTEM=="usb", ATTRS{idVendor}=="10c4", ATTRS{idProduct}=="ea62", TAG+="uaccess"
# Silicon Labs CP2105
SUBSYSTEM=="usb", ATTRS{idVendor}=="10c4", ATTRS{idProduct}=="ea70", TAG+="uaccess"
# Silicon Labs CP2108
SUBSYSTEM=="usb", ATTRS{idVendor}=="10c4", ATTRS{idProduct}=="ea71", TAG+="uaccess"
# WCH CH341
SUBSYSTEM=="usb", ATTRS{idVendor}=="1a86", ATTRS{idProduct}=="5523", TAG+="uaccess"
# WCH CH340 (variant)
SUBSYSTEM=="usb", ATTRS{idVendor}=="1a86", ATTRS{idProduct}=="7522", TAG+="uaccess"
# WCH CH340
SUBSYSTEM=="usb", ATTRS{idVendor}=="1a86", ATTRS{idProduct}=="7523", TAG+="uaccess"
# WCH CH340S
SUBSYSTEM=="usb", ATTRS{idVendor}=="1a86", ATTRS{idProduct}=="7584", TAG+="uaccess"
# WCH CH343
SUBSYSTEM=="usb", ATTRS{idVendor}=="1a86", ATTRS{idProduct}=="55d3", TAG+="uaccess"
# WCH CH9102
SUBSYSTEM=="usb", ATTRS{idVendor}=="1a86", ATTRS{idProduct}=="55d4", TAG+="uaccess"
# Prolific PL2303
SUBSYSTEM=="usb", ATTRS{idVendor}=="067b", ATTRS{idProduct}=="2303", TAG+="uaccess"
# Prolific PL2303GC
SUBSYSTEM=="usb", ATTRS{idVendor}=="067b", ATTRS{idProduct}=="23a3", TAG+="uaccess"
# Microchip MCP2221
SUBSYSTEM=="usb", ATTRS{idVendor}=="04d8", ATTRS{idProduct}=="00dd", TAG+="uaccess"
# Microchip MCP2200
SUBSYSTEM=="usb", ATTRS{idVendor}=="04d8", ATTRS{idProduct}=="00df", TAG+="uaccess"
# Espressif ESP32-S3/C3 USB-Serial/JTAG
SUBSYSTEM=="usb", ATTRS{idVendor}=="303a", ATTRS{idProduct}=="1001", TAG+="uaccess"
```

## Использование devcontainer {#using-devcontainers}

Оба репозитория — [betaflight](https://github.com/betaflight/betaflight) и [betaflight-configurator](https://github.com/betaflight/betaflight-configurator) — содержат конфигурации `.devcontainer/`, соответствующие открытой [спецификации Development Container](https://containers.dev/). Они предоставляют полностью готовую среду сборки.

Devcontainer работают с любым редактором или инструментом, поддерживающим спецификацию:

- **VS Code** — через [расширение Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)
- **devpod** — обёртка с открытым исходным кодом, поддерживающая CLion, IntelliJ, WebStorm, Zed, Cursor и [многие другие](https://devpod.sh/)
- **Docker / Podman** — прямо из командной строки, IDE не требуется

Установите Podman (среда выполнения контейнеров по умолчанию в Fedora), если он ещё не установлен:

```bash
$ sudo dnf install podman
```

Подробности см. в руководстве [Сборка с Docker](./Building-with-Docker).

## Использование контейнеров Toolbox {#using-toolbox-containers}

[Toolbox](https://containertoolbx.org/) предоставляет изолированные контейнеры разработки в Fedora с общим домашним каталогом. Это удобно, чтобы держать зависимости сборки отдельно от хост-системы.

Создайте toolbox с Fedora 44:

```bash
$ toolbox create betaflight
$ toolbox enter betaflight
```

Внутри toolbox выполните инструкции по сборке выше. Для доступа к последовательным устройствам из контейнеров toolbox нужно настроить правила udev хоста, как описано в разделе «Права доступа к последовательным портам» выше.

Для сборки только прошивки отдельный toolbox изолирует инструменты ARM:

```bash
$ toolbox create --image registry.fedoraproject.org/fedora-toolbox:44 bf-firmware
$ toolbox enter bf-firmware
$ sudo dnf install git clang libblocksruntime-devel
$ sudo dnf group install "C Development Tools and Libraries"
```
