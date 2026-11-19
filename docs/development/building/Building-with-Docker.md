---
sidebar_position: 1
sidebar_label: Сборка с Docker
title: Сборка с Docker
---

# Сборка с Docker / Devcontainers {#building-with-docker--devcontainers}

Репозиторий Betaflight включает преднастроенный devcontainer, который обеспечивает одинаковую среду сборки на всех платформах.

## Требования {#prerequisites}

### Docker Desktop (Windows/macOS) {#docker-desktop-windowsmacos}

1. Скачайте и установите Docker Desktop:
   - [Windows](https://docs.docker.com/desktop/setup/install/windows-install/)
   - [macOS](https://docs.docker.com/desktop/setup/install/mac-install/)
2. Убедитесь, что Docker запущен (проверьте значок в системном лотке)

### Docker Engine (Linux) {#docker-engine-linux}

Следуйте [официальному руководству по установке](https://docs.docker.com/engine/install/) для вашего дистрибутива.

```bash
# After installation, add your user to the docker group
sudo usermod -aG docker $USER
# Log out and back in for changes to take effect
```

## Вариант 1: VS Code с Dev Containers (рекомендуется) {#option-1-vs-code-with-dev-containers-recommended}

Это даёт лучший опыт разработки с полной интеграцией в IDE.

### Настройка {#setup}

1. Установите [Visual Studio Code](https://code.visualstudio.com/)
2. Установите [расширение Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers)
3. Сделайте форк и склонируйте репозиторий Betaflight:
   ```bash
   # Fork betaflight/betaflight on GitHub first, then:
   git clone https://github.com/YOUR_USERNAME/betaflight.git
   cd betaflight
   ```
4. Откройте папку в VS Code
5. Когда появится предложение «Reopen in Container», нажмите **Yes**
   - Или нажмите `Ctrl+Shift+P` → «Dev Containers: Reopen in Container»

VS Code соберёт контейнер и откроет в нём терминал. В первый раз это может занять несколько минут.

### Сборка прошивки {#building-firmware}

Попав в контейнер, используйте встроенный терминал:

```bash
# Build a specific target
make TARGET=SPEEDYBEEF405WING

# Build all targets
make all

# Clean build artifacts
make clean

# See available targets and options
make help
```

## Вариант 2: только командная строка {#option-2-command-line-only}

Если вы не хотите использовать VS Code, можно собирать прямо из командной строки.

### Сборка образа контейнера {#build-the-container-image}

```bash
cd betaflight
docker build -t betaflight-dev -f .devcontainer/containerfile .devcontainer/
```

### Сборка прошивки {#build-firmware}

```bash
# Build a specific target
docker run --rm -v ${PWD}:/workspace -w /workspace betaflight-dev make TARGET=SPEEDYBEEF405WING

# Interactive shell for multiple builds
docker run --rm -it -v ${PWD}:/workspace -w /workspace betaflight-dev bash
```

:::tip Windows PowerShell
В Windows PowerShell для текущего каталога используйте `${PWD}`. В CMD вместо этого используйте `%cd%`.
:::

## Вариант 3: Podman (альтернатива без root) {#option-3-podman-rootless-alternative}

[Podman](https://podman.io/) — альтернатива Docker без root и без демона.

```bash
# Install Podman (see https://podman.io/docs/installation)

# Build the container
podman build -t betaflight-dev -f .devcontainer/containerfile .devcontainer/

# Build firmware
podman run --rm -v ${PWD}:/workspace:Z -w /workspace betaflight-dev make TARGET=SPEEDYBEEF405WING
```

## Доступ к оборудованию (прошивка через DFU или UART) {#hardware-access-flashing-via-dfu-or-uart}

Devcontainer включает `dfu-util` для прошивки через USB DFU и `stm32flash` для прошивки STM32 через его UART-загрузчик с USB-переходником (FTDI, CP210x, CH340 и подобными). Контейнер запускается с привилегиями и смонтированным `/dev` хоста, поэтому доступ к этим устройствам предоставляется правилами udev на хосте.

### Хост Linux {#linux-host}

Настройте правила udev на хост-системе для доступа к устройствам:

1. Создайте `/etc/udev/rules.d/70-betaflight.rules`:

   ```bash
   # Flight controller USB (VCP)
   # STM32
   SUBSYSTEM=="tty", ATTRS{idVendor}=="0483", ATTRS{idProduct}=="5740", TAG+="uaccess"
   # STM32 ST-Link (NUCLEO boards)
   SUBSYSTEM=="tty", ATTRS{idVendor}=="0483", ATTRS{idProduct}=="374e", TAG+="uaccess"
   # GD32
   SUBSYSTEM=="tty", ATTRS{idVendor}=="28e9", ATTRS{idProduct}=="018a", TAG+="uaccess"
   # AT32
   SUBSYSTEM=="tty", ATTRS{idVendor}=="2e3c", ATTRS{idProduct}=="5740", TAG+="uaccess"
   # APM32
   SUBSYSTEM=="tty", ATTRS{idVendor}=="314b", ATTRS{idProduct}=="5740", TAG+="uaccess"
   # X32
   SUBSYSTEM=="tty", ATTRS{idVendor}=="3997", ATTRS{idProduct}=="5740", TAG+="uaccess"
   # UM32
   SUBSYSTEM=="tty", ATTRS{idVendor}=="396a", ATTRS{idProduct}=="1000", TAG+="uaccess"
   # RP2350 (Raspberry Pi Pico)
   SUBSYSTEM=="tty", ATTRS{idVendor}=="2e8a", ATTRS{idProduct}=="0009", TAG+="uaccess"

   # USB bootloaders (DFU; BOOTSEL for RP2350)
   # STM32
   SUBSYSTEM=="usb", ATTR{idVendor}=="0483", ATTR{idProduct}=="df11", TAG+="uaccess"
   # GD32
   SUBSYSTEM=="usb", ATTR{idVendor}=="28e9", ATTR{idProduct}=="0189", TAG+="uaccess"
   # AT32
   SUBSYSTEM=="usb", ATTR{idVendor}=="2e3c", ATTR{idProduct}=="df11", TAG+="uaccess"
   # APM32
   SUBSYSTEM=="usb", ATTR{idVendor}=="314b", ATTR{idProduct}=="0106", TAG+="uaccess"
   # X32
   SUBSYSTEM=="usb", ATTR{idVendor}=="3997", ATTR{idProduct}=="df11", TAG+="uaccess"
   # UM32
   SUBSYSTEM=="usb", ATTR{idVendor}=="396a", ATTR{idProduct}=="df00", TAG+="uaccess"
   # RP2350 BOOTSEL (Raspberry Pi Pico)
   SUBSYSTEM=="usb", ATTR{idVendor}=="2e8a", ATTR{idProduct}=="000f", TAG+="uaccess"

   # USB-to-serial adapters for stm32flash (these vendors make only bridge chips, so all products match)
   # FTDI
   SUBSYSTEM=="tty", ATTRS{idVendor}=="0403", TAG+="uaccess"
   # Silicon Labs CP210x
   SUBSYSTEM=="tty", ATTRS{idVendor}=="10c4", TAG+="uaccess"
   # WCH CH34x / CH343 / CH9102
   SUBSYSTEM=="tty", ATTRS{idVendor}=="1a86", TAG+="uaccess"
   # Prolific PL2303
   SUBSYSTEM=="tty", ATTRS{idVendor}=="067b", TAG+="uaccess"

   # Vendors that also make other USB devices, so only their bridge products match
   # Microchip MCP2221
   SUBSYSTEM=="tty", ATTRS{idVendor}=="04d8", ATTRS{idProduct}=="00dd", TAG+="uaccess"
   # Microchip MCP2200
   SUBSYSTEM=="tty", ATTRS{idVendor}=="04d8", ATTRS{idProduct}=="00df", TAG+="uaccess"
   # Espressif ESP32-S3/C3 USB-Serial/JTAG
   SUBSYSTEM=="tty", ATTRS{idVendor}=="303a", ATTRS{idProduct}=="1001", TAG+="uaccess"
   ```

   Каждый комментарий должен быть на отдельной строке: udev отвергает строку правила, заканчивающуюся комментарием, и молча пропускает такое правило.

   Номер файла должен быть меньше 73: systemd применяет `uaccess` в `73-seat-late.rules`, поэтому тег, добавленный более поздним файлом, игнорируется.

   Правила не задают `MODE`, поэтому каждое устройство сохраняет значение дистрибутива по умолчанию (последовательные порты `root:dialout` или `root:uucp` в Arch, режим `0660`; устройства DFU `root:root`, режим `0664`), а `uaccess` добавляет доступ только пользователю, вошедшему за машиной. Пользователь контейнера имеет тот же uid (1000), что и обычный первый пользователь рабочего стола, поэтому доступ переносится в контейнер. На хосте без локального сеанса входа, например по SSH, `uaccess` ничего не даёт: запускайте инструмент прошивки с `sudo` внутри контейнера Docker (`sudo stm32flash`, `sudo dfu-util`). В Podman добавьте пользователя хоста в `dialout` (`uucp` в Arch) и добавьте `--group-add=keep-groups` в `runArgs` файла `.devcontainer/devcontainer.json`; это касается только последовательных портов, но не DFU.

2. Перезагрузите правила udev:

   ```bash
   sudo udevadm control --reload-rules
   sudo udevadm trigger
   ```

3. Отключите и снова подключите полётный контроллер или USB-переходник

Для прошивки через UART подключите переходник к UART1 полётного контроллера (TX к RX, RX к TX, GND к GND), удерживайте кнопку BOOT при подаче питания, чтобы MCU запустился в загрузчике, затем выполните внутри контейнера:

```bash
stm32flash -w obj/betaflight_*_SPEEDYBEEF405WING.hex -v -g 0x0 /dev/ttyUSB0
```

Замените `SPEEDYBEEF405WING` на собранный вами таргет, а `/dev/ttyUSB0` — на порт вашего переходника (его покажет `ls /dev/ttyUSB*`).

### Хост Windows {#windows-host}

Для прошивки через DFU из контейнера в Windows требуется дополнительная настройка. Рекомендуется:

- собирать в контейнере;
- прошивать через [Betaflight Configurator](https://app.betaflight.com) на хосте Windows.

## Устранение неполадок {#troubleshooting}

### Сборка контейнера завершается ошибкой {#container-build-fails}

Убедитесь, что Docker выделено достаточно ресурсов:

- **Память**: не менее 4 ГБ (для таргетов H7 рекомендуется 8 ГБ)
- **Диск**: не менее 10 ГБ свободного места

### Ошибки «Permission denied» {#permission-denied-errors}

В Linux убедитесь, что ваш пользователь входит в группу `docker`:

```bash
sudo usermod -aG docker $USER
# Log out and back in
```

### Медленная сборка в Windows/macOS {#slow-builds-on-windowsmacos}

Docker в Windows и macOS работает в виртуальной машине, что может замедлять файловые операции. Для лучшей производительности:

- клонируйте репозиторий в файловую систему контейнера;
- убедитесь, что Docker Desktop использует backend WSL2 (по умолчанию в современных установках).

## Дополнительные материалы {#further-reading}

- [README devcontainer](https://github.com/betaflight/betaflight/blob/master/.devcontainer/README.md) — подробная документация devcontainer
- [Спецификация Development Container](https://containers.dev/) — официальная спецификация devcontainer
