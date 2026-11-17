# Прошивка через USB {#usb-flashing}

Некоторые более новые платы с полной поддержкой USB нужно прошивать в режиме USB DFU. В конфигураторе версий 0.67 и новее это простой процесс. Стандартная процедура прошивки должна работать успешно, с оговоркой о некоторых проблемах, специфичных для платформы, о которых сказано ниже. Флажок «No reboot sequence» не действует, так как устройство будет автоматически обнаружено, если оно уже в режиме загрузчика (в этом случае устройство DFU появится в выпадающем списке подключения). Флажок Full chip erase работает как обычно. Флажок baudrate игнорируется, так как к USB он не относится.

### Кабели только для зарядки {#charging-only-cables}

Если при подключении платы на компьютере нет никаких признаков жизни, проверьте кабель на мобильном телефоне или другом USB-устройстве: у некоторых зарядных кабелей подключены только контакты питания. Они подадут питание на плату, поэтому светодиоды загорятся, но компьютер вообще не будет реагировать на устройство. Чтобы подключить плату к Betaflight App, нужен нормальный USB-кабель.

### Вход в режим DFU {#entering-dfu-mode}

Чтобы принудительно перевести плату в режим DFU, просто зажмите кнопку boot при подключении USB-кабеля. Кнопку можно отпустить, когда USB-кабель подключён. Если после этого USB-устройство не распознаётся — например, Windows показывает его как Unknown USB Device (Device Descriptor Failed), — возможно, придётся отпаять линии данных UART1, так как они могут мешать плате правильно войти в режим DFU. Подробнее см. [видео](https://www.youtube.com/watch?v=Zj24aEOyTWs) Джошуа Бардвелла.

## Особенности платформ: Linux {#platform-specific-linux}

Чтобы Betaflight App мог обращаться к последовательным портам, ваша учётная запись должна входить в группу `dialout`. Добавить себя в неё можно так:

```sh
sudo usermod -a -G dialout $USER
```

Если в логах есть `unable to open serial port`, возможно, вы пропустили этот шаг.

### Ubuntu {#ubuntu}

В Linux нужны правила udev, разрешающие пользователям запись в USB-устройства. Пример команды для Ubuntu:

```sh
sudo tee /etc/udev/rules.d/45-stdfu-permissions.rules > /dev/null <<'EOF'
# USB bootloaders (DFU for STM32, GD32, AT32, APM32, X32 and UM32; BOOTSEL for RP2350)
# STM32
SUBSYSTEM=="usb", ATTRS{idVendor}=="0483", ATTRS{idProduct}=="df11", MODE="0664", GROUP="plugdev"
# GD32
SUBSYSTEM=="usb", ATTRS{idVendor}=="28e9", ATTRS{idProduct}=="0189", MODE="0664", GROUP="plugdev"
# AT32
SUBSYSTEM=="usb", ATTRS{idVendor}=="2e3c", ATTRS{idProduct}=="df11", MODE="0664", GROUP="plugdev"
# APM32
SUBSYSTEM=="usb", ATTRS{idVendor}=="314b", ATTRS{idProduct}=="0106", MODE="0664", GROUP="plugdev"
# X32
SUBSYSTEM=="usb", ATTRS{idVendor}=="3997", ATTRS{idProduct}=="df11", MODE="0664", GROUP="plugdev"
# UM32
SUBSYSTEM=="usb", ATTRS{idVendor}=="396a", ATTRS{idProduct}=="df00", MODE="0664", GROUP="plugdev"
# RP2350 BOOTSEL (Raspberry Pi Pico)
SUBSYSTEM=="usb", ATTRS{idVendor}=="2e8a", ATTRS{idProduct}=="000f", MODE="0664", GROUP="plugdev"
EOF
sudo udevadm control --reload-rules
sudo udevadm trigger --action=add --subsystem-match=usb
```

Так устройство назначается группе plugdev (стандартная группа в Ubuntu). Чтобы проверить, что ваша учётная запись входит в группу plugdev, введите в оболочке `groups` и убедитесь, что plugdev в списке. Если нет, добавьте себя, как показано ниже (`$USER` автоматически означает вашу текущую учётную запись, поэтому ничего заменять не нужно):

```sh
sudo usermod -a -G plugdev $USER
```

### Fedora {#fedora}

Если вы используете Fedora, добавлять учётную запись в группу plugdev не нужно.
Вместо этого используйте тег `uaccess` в правиле udev для dfu:

```sh
sudo tee /etc/udev/rules.d/45-stdfu-permissions.rules > /dev/null <<'EOF'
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
sudo udevadm control --reload-rules
sudo udevadm trigger --action=add --subsystem-match=usb
```

### Проблемы с подключением: Modem Manager {#connectivity-issues-modem-manager}

Если устройство ttyUSB исчезает сразу после подключения платы, скорее всего, служба ModemManager (которая отвечает за сетевое подключение) считает его GSM-модемом. В этом случае можно отключить службу командой:

```sh
sudo systemctl stop ModemManager.service
```

Если в системе нет команды systemctl, используйте любую эквивалентную команду для отключения служб. Скорее всего, можно добавить ID устройства в конфигурационный файл чёрного списка, чтобы ModemManager не трогал устройство, если он нужен вам для сотовой связи, но это выходит за рамки документации Betaflight.

Если при подключении полётного контроллера по USB устройство ttyUSB появляется и сразу исчезает из списка в Betaflight App, скорее всего, NetworkManager считает плату GSM-модемом и передаёт её демону ModemManager, так как полётные контроллеры не внесены в чёрный список.

## Особенности платформ: Windows {#platform-specific-windows}

У Chrome могут быть проблемы с доступом к USB-устройствам в Windows. Windows должна автоматически установить драйвер для устройства ST в режиме DFU, но это не всегда даёт Chrome доступ. Решение — заменить драйвер ST драйвером libusb. Проще всего скачать [Zadig](http://zadig.akeo.ie/).
Когда плата подключена и находится в режиме загрузчика (сбросьте её, отправив символ R по последовательному порту, или просто попробуйте прошить её с выбранным в конфигураторе правильным последовательным портом):

- Откройте Zadig
- Выберите Options > List All Devices
- Выберите `STM32 BOOTLOADER` в списке устройств
- Выберите `WinUSB (v6.x.x.x)` в поле справа
  ![Процедура с драйвером Zadig](assets/images/zadig-dfu.png)
- Нажмите Replace Driver
- Перезапустите Chrome (убедитесь, что он полностью закрыт; если не уверены — выйдите из системы и войдите снова)
- Теперь конфигуратор должен видеть устройство DFU

## См. также {#see-also}

- [Установка прошивки](/docs/wiki/getting-started/firmware-installation) — стандартная процедура прошивки
- [Спасение FC со сломанным USB](/docs/wiki/guides/current/Broken-USB-Rescue) — восстановление платы, которая не подключается по USB
- [Перехват DFU](/docs/wiki/guides/current/DFU-Hijacking) — продвинутые методы восстановления режима DFU
