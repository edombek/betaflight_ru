---
sidebar_position: 1
sidebar_label: Сборка в Ubuntu
title: Сборка в Ubuntu
---

# Сборка в Ubuntu {#building-in-ubuntu}

Сборка для платформы Ubuntu на удивление проста.
Этот документ проверен на выпуске Ubuntu 26.04 LTS и основан на нём; его также можно использовать для WSL.

### Клонирование репозитория Betaflight и установка инструментов {#clone-betaflight-repository-and-install-toolchain}

Клонирование репозитория Betaflight создаст папку `betaflight` в текущем каталоге и скачает копию для локального использования. Начать можно в папке проекта, например `~/Git/`, `~/Github/` или `~/My-Projects/`. Ваш локальный клон не будет синхронизироваться автоматически при обновлении репозитория Betaflight на GitHub — синхронизацию нужно выполнять вручную. Если планируется разработка и pull request, см. раздел «[Git и GitHub](../Git)». Следующие команды установят необходимые компоненты, клонируют и настроят Betaflight.

```
sudo apt update && sudo apt upgrade
sudo apt -y install build-essential git curl clang-18 python3 python-is-python3
git clone https://github.com/betaflight/betaflight.git
cd betaflight
make arm_sdk_install
make configs
```

### Обновление и пересборка прошивки {#updating-and-rebuilding-firmware}

Перейдите в локальный репозиторий betaflight и выполните следующие шаги, чтобы получить последние изменения и пересобрать свою версию betaflight:

```
git pull
make MATEKF405 [EXTRA_FLAGS="-DUSE_RANGEFINDER"] [DEBUG=DBG]
```

- С помощью необязательных параметров EXTRA_FLAGS можно указать опции, например `USE_RANGEFINDER`.
- С помощью необязательного параметра DEBUG можно указать отладчик.

Вы увидите, как набор файлов компилируется и в конце компонуется, в результате получаются ELF, а затем HEX.
Файл `obj/betaflight_MATEKF405.hex` можно прошить с помощью Betaflight-Configurator.
Перед повторной сборкой обязательно удалите `obj/` и выполните `make clean`.

### Сборка приложения Betaflight {#building-the-betaflight-app}

При желании перейдите в свою папку проекта (например, `cd ~/Git`).

```
sudo apt update && sudo apt upgrade
sudo apt install libatomic1 npm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.4/install.sh | bash
source ~/.bashrc
git clone https://github.com/betaflight/betaflight-configurator.git
cd betaflight-configurator
nvm install 24 --lts
npm install
npm run build
npm run dev
```

Так запускается локальный сервер приложения Betaflight.

- Откройте `http://localhost:8080/` в браузере с поддержкой Web Serial.
- Нажмите `Ctrl+C` в терминале, чтобы выйти.
- Дополнительные сведения: https://github.com/betaflight/betaflight-configurator?tab=readme-ov-file#betaflight-configurator.

О том, как собрать приложение Betaflight, см. [Разработка приложения Betaflight](https://github.com/betaflight/betaflight-configurator#development).

### Сборка приложения Betaflight для Android {#building-the-betaflight-app-for-android}

Приложение Betaflight можно также собрать для Android с помощью [Capacitor](https://capacitorjs.com/) и Android SDK. Сначала установите [Android Studio](https://developer.android.com/studio), затем настройте переменные окружения:

```bash
echo '
# Android development (Betaflight Configurator)
export JAVA_HOME=/opt/android-studio/jbr
export ANDROID_HOME="$HOME/Android/Sdk"
export NDK_HOME="$ANDROID_HOME/ndk/$(ls -1 $ANDROID_HOME/ndk 2>/dev/null | head -1)"
export PATH="$PATH:$ANDROID_HOME/platform-tools:$NDK_HOME"
' >> ~/.bashrc
source ~/.bashrc
```

Теперь можно собрать и запустить приложение Android из репозитория [betaflight-configurator](https://github.com/betaflight/betaflight-configurator):

```bash
cd betaflight-configurator
npm run android:dev
```

Чтобы открыть проект в Android Studio для отладки:

```bash
npm run android:open
```

### Установка GitHub CLI {#installing-github-cli}

Инструмент [GitHub CLI](https://cli.github.com/) (`gh`) — официальная утилита командной строки от GitHub. Если `git` отвечает за контроль версий, то `gh` делает всё на стороне GitHub — создаёт PR, просматривает diff, проверяет статус CI, управляет задачами и запускает workflow — не выходя из терминала. Аутентификация выполняется через OAuth, поэтому не нужно вручную управлять personal access token.

```bash
curl -fsSL https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo dd of=/usr/share/keyrings/githubcli-archive-keyring.gpg
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null
sudo apt update && sudo apt install gh
gh auth login
```

Типичные примеры использования:

```bash
gh pr create --title "fix: description" --body "summary of changes"
gh pr list
gh pr checks
gh issue list --repo betaflight/betaflight
gh run list
```

### Прошивка таргета с помощью приложения Betaflight {#flashing-a-target-with-the-betaflight-app}

В большинстве дистрибутивов Linux у пользователя по умолчанию нет доступа к последовательным интерфейсам. Для прошивки таргета нужна настройка USB для режима DFU. Чтобы добавить это право, введите в терминале следующие команды:

```
sudo usermod -a -G dialout $USER
sudo usermod -a -G plugdev $USER
sudo apt-get remove modemmanager
sudo tee -a /etc/udev/rules.d/46-stdfu-permissions.rules <<EOF
# USB bootloaders (DFU for STM32, GD32, AT32, APM32, X32 and UM32; BOOTSEL for RP2350)

# STM32
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="0483", ATTRS{idProduct}=="df11", MODE="0664", GROUP="plugdev"
# GD32
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="28e9", ATTRS{idProduct}=="0189", MODE="0664", GROUP="plugdev"
# AT32
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="2e3c", ATTRS{idProduct}=="df11", MODE="0664", GROUP="plugdev"
# RP2350 BOOTSEL (Raspberry Pi Pico)
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="2e8a", ATTRS{idProduct}=="000f", MODE="0664", GROUP="plugdev"
# APM32
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="314b", ATTRS{idProduct}=="0106", MODE="0664", GROUP="plugdev"
# X32
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="3997", ATTRS{idProduct}=="df11", MODE="0664", GROUP="plugdev"
# UM32
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="396a", ATTRS{idProduct}=="df00", MODE="0664", GROUP="plugdev"

# FTDI USB-to-Serial

# FT232R
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="0403", ATTRS{idProduct}=="6001", MODE="0664", GROUP="plugdev"
# FT2232H (also ESP-Prog)
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="0403", ATTRS{idProduct}=="6010", MODE="0664", GROUP="plugdev"
# FT4232H
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="0403", ATTRS{idProduct}=="6011", MODE="0664", GROUP="plugdev"
# FT232H
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="0403", ATTRS{idProduct}=="6014", MODE="0664", GROUP="plugdev"
# FT230X/FT231X
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="0403", ATTRS{idProduct}=="6015", MODE="0664", GROUP="plugdev"

# Silicon Labs CP210x USB-to-Serial

# CP210x
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="10c4", ATTRS{idProduct}=="ea60", MODE="0664", GROUP="plugdev"
# CP210x
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="10c4", ATTRS{idProduct}=="ea61", MODE="0664", GROUP="plugdev"
# CP210x
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="10c4", ATTRS{idProduct}=="ea62", MODE="0664", GROUP="plugdev"
# CP2105
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="10c4", ATTRS{idProduct}=="ea70", MODE="0664", GROUP="plugdev"
# CP2108
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="10c4", ATTRS{idProduct}=="ea71", MODE="0664", GROUP="plugdev"

# WCH CH34x/CH9102 USB-to-Serial

# CH341
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="1a86", ATTRS{idProduct}=="5523", MODE="0664", GROUP="plugdev"
# CH340 (variant)
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="1a86", ATTRS{idProduct}=="7522", MODE="0664", GROUP="plugdev"
# CH340
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="1a86", ATTRS{idProduct}=="7523", MODE="0664", GROUP="plugdev"
# CH340S
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="1a86", ATTRS{idProduct}=="7584", MODE="0664", GROUP="plugdev"
# CH343
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="1a86", ATTRS{idProduct}=="55d3", MODE="0664", GROUP="plugdev"
# CH9102
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="1a86", ATTRS{idProduct}=="55d4", MODE="0664", GROUP="plugdev"

# Prolific USB-to-Serial

# PL2303
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="067b", ATTRS{idProduct}=="2303", MODE="0664", GROUP="plugdev"
# PL2303GC
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="067b", ATTRS{idProduct}=="23a3", MODE="0664", GROUP="plugdev"

# Microchip USB-to-Serial

# MCP2221
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="04d8", ATTRS{idProduct}=="00dd", MODE="0664", GROUP="plugdev"
# MCP2200
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="04d8", ATTRS{idProduct}=="00df", MODE="0664", GROUP="plugdev"

# Espressif native USB

# ESP32-S3/C3 USB-Serial/JTAG
ACTION=="add", SUBSYSTEM=="usb", ATTRS{idVendor}=="303a", ATTRS{idProduct}=="1001", MODE="0664", GROUP="plugdev"
EOF
sudo udevadm control --reload-rules
sudo udevadm trigger --action=add --subsystem-match=usb
```

Собственный USB-порт полётного контроллера (VCP) отображается как `/dev/ttyACM*` и принадлежит группе `dialout`, поэтому отдельного правила для него не нужно.

Каждая метка находится на отдельной строке, потому что udev отвергает строку правила, заканчивающуюся комментарием (`Invalid key/value pair, ignoring`), и правило молча отключается. После редактирования проверьте файл командой `udevadm verify /etc/udev/rules.d/46-stdfu-permissions.rules`.

Войдите в систему заново, чтобы настройки вступили в силу. Теперь вы сможете прошивать таргет с помощью приложения Betaflight.

Благодарность K.C. Budd, AKfreak за тестирование и pulsar за огромную работу, результатом которой стало исходное содержимое этого документа.
