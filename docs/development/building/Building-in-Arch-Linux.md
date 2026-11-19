# Сборка в Arch Linux {#building-in-arch-linux}

Чтобы собрать BetaFlight, сначала нужно установить инструментарий ARM:

## Установка инструментария GNU ARM {#setup-gnu-arm-toolchain}

```bash
pacman -S arm-none-eabi-gcc arm-none-eabi-newlib arm-none-eabi-binutils
```

Для запуска тестов также нужно установить пакет `libblocksruntime` из AUR:

```bash
trizen -S libblocksruntime
```

На момент написания версия GCC в репозитории — 9.2.0, тогда как BetaFlight ожидает 9.2.1.
Если вы получаете следующую ошибку, перед продолжением можно переопределить версию GCC в `make/locak.mk`:

```bash
$ make
make/tools.mk:301: *** **ERROR** your arm-none-eabi-gcc is '9.2.0', but '9.2.1' is expected. Override with 'GCC_REQUIRED_VERSION' in make/local.mk or run 'make arm_sdk_install' to install the right version automatically in the tools folder of this repo.  Stop.
$ echo "GCC_REQUIRED_VERSION = 9.2.0" >> make/local.mk
```

## Сборка {#building}

После установки инструментария ARM вы сможете собирать проект из исходников.

```bash
cd src
git clone git@github.com:betaflight/betaflight.git
cd betaflight
make configs
make MATEKF411
```

Вы увидите, как компилируется набор файлов и выполняется компоновка, в результате которой получаются ELF и затем HEX:

```
...
$ ls -l obj/
total 1516
-rwxr-xr-x 1 s-ol s-ol  428584 Jan 11 12:04 betaflight_4.4.2_MATEKF411.bin*
-rw-r--r-- 1 s-ol s-ol 1136991 Jan 11 12:04 betaflight_4.4.2_MATEKF411.hex
drwxr-xr-x 3 s-ol s-ol    4096 Jan 11 12:04 main/
```

Прошить файл `obj/betaflight_4.4.2_MATEKF411.hex` можно через Betaflight-Configurator.

## Разрешения для последовательных портов и DFU {#serial-and-dfu-permissions}

Чтобы прошить таргет через приложение Betaflight, ваш пользователь должен иметь доступ к последовательному порту полётного контроллера и к его DFU-загрузчику.

Последовательные порты (`/dev/ttyACM*` для собственного USB-порта полётного контроллера, `/dev/ttyUSB*` для USB-переходников) в Arch принадлежат группе `uucp`. Добавьте себя в неё:

```bash
sudo usermod -aG uucp $USER
```

Если установлен ModemManager, он может захватить последовательный порт полётного контроллера сразу после подключения. Остановите его или удалите, если он не нужен для сотового модема:

```bash
sudo systemctl disable --now ModemManager.service
```

Устройствам DFU нужно правило udev. Тег `uaccess` даёт доступ пользователю, вошедшему за машиной, поэтому дополнительная группа не нужна:

```bash
sudo tee /etc/udev/rules.d/70-betaflight-dfu.rules > /dev/null <<'EOF'
# USB bootloaders (DFU for STM32, GD32, AT32, APM32, X32 and UM32; BOOTSEL for RP2350)
# STM32
SUBSYSTEM=="usb", ATTRS{idVendor}=="0483", ATTRS{idProduct}=="df11", TAG+="uaccess"
# GD32
SUBSYSTEM=="usb", ATTRS{idVendor}=="28e9", ATTRS{idProduct}=="0189", TAG+="uaccess"
# AT32
SUBSYSTEM=="usb", ATTRS{idVendor}=="2e3c", ATTRS{idProduct}=="df11", TAG+="uaccess"
# APM32
SUBSYSTEM=="usb", ATTRS{idVendor}=="314b", ATTRS{idProduct}=="0106", TAG+="uaccess"
# X32
SUBSYSTEM=="usb", ATTRS{idVendor}=="3997", ATTRS{idProduct}=="df11", TAG+="uaccess"
# UM32
SUBSYSTEM=="usb", ATTRS{idVendor}=="396a", ATTRS{idProduct}=="df00", TAG+="uaccess"
# RP2350 BOOTSEL (Raspberry Pi Pico)
SUBSYSTEM=="usb", ATTRS{idVendor}=="2e8a", ATTRS{idProduct}=="000f", TAG+="uaccess"
EOF
```

Каждый комментарий должен быть на отдельной строке: udev отвергает строку правила, заканчивающуюся комментарием, и молча пропускает такое правило. Номер файла должен быть меньше 73, потому что systemd применяет `uaccess` в `73-seat-late.rules` и игнорирует тег, добавленный более поздним файлом.

Перезагрузите правила, затем выйдите из системы и войдите снова, чтобы изменение группы вступило в силу:

```bash
sudo udevadm control --reload-rules
sudo udevadm trigger
```

## Обновление и пересборка {#updating-and-rebuilding}

Перейдите в локальный репозиторий betaflight и выполните следующие шаги, чтобы получить последние изменения и пересобрать свою версию betaflight:

```bash
cd src/betaflight
git reset --hard
git pull
make clean
make
```
