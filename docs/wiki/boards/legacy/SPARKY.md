# Sparky {#sparky}

Sparky — очень недорогая и очень мощная плата.

- 3 аппаратных последовательных порта.
- Встроенные инверторы последовательных портов, позволяющие использовать приёмники S.BUS без внешних инверторов.
- USB (можно использовать одновременно с последовательными портами).
- 10 выходов PWM.
- Выделенный контакт входа PPM/SerialRX.
- Акселерометр/гироскоп/магнитометр MPU9150 по I2C
- Барометр

Проверено на платах ревизий 1 и 2.

## Список задач {#todo}

- Дисплей (через порт Flex)
- SoftSerial — правда, при наличии 3 аппаратных последовательных портов это несколько избыточно.
- Сопоставления PWM для самолёта.

# Контроль напряжения и тока (поддержка ADC) {#voltage-and-current-monitoring-adc-support}

Контроль напряжения возможен при включении через контакт PWM9, а ток можно измерять через контакт PWM8. Делитель напряжения и датчик тока нужно подключить внешне. Параметр CLI vbatscale нужно настроить под характеристики датчика. Подробнее об оборудовании датчика см. здесь: https://github.com/TauLabs/TauLabs/wiki/User-Guide:-Battery-Configuration

# Прошивка {#flashing}

## Через загрузку прошивки устройства (DFU, USB) — Windows {#via-device-firmware-upload-dfu-usb---windows}

Эта инструкция описывает прошивку платы Sparky в Windows с помощью DfuSE.
Спасибо Thomas Shue (полное видео шагов ниже доступно здесь: https://www.youtube.com/watch?v=I4yHiRVRY94)

Необходимое ПО:
DfuSE версии 3.0.2 (последняя версия 3.0.4 вызывает ошибки): http://code.google.com/p/multipilot32/downloads/detail?name=DfuSe.rar
Драйвер STM VCP 1.4.0: http://www.st.com/web/en/catalog/tools/PF257938

Для DFU нужен бинарный файл, а не .hex. Если его нет в релизе, соберите его так, как описано ниже.

```
Unpack DfuSE and the STM VCP Drivers into a folder on your Hardrive
Download the latest Sparky release (cleanflight_SPARKY.hex) from:
https://github.com/cleanflight/cleanflight/releases and store it on your Hardrive

In your DfuSE folder go to BIN and start DfuFileMgr.exe
Select: "I want to GENERATE a DFUfile from S19,HEX or BIN files" press OK
Press: "S19 or Hex.."
Go to the folder where you saved the cleanflight_SPARKY.hex file, select it  and press open
(you might need to change the filetype in the DfuSE explorer window to "hex Files (*.hex)" to be able to see the file)
Press: "Generate" and select the .dfu output file and location
If all worked well you should see " Success for 'Image for lternate Setting 00 (ST..)'!"

```

Переведите устройство в режим DFU, включив sparky с временно замкнутыми контактами загрузчика. Должен гореть только синий светодиод PWR.

Проверьте в диспетчере устройств Windows, что плата распознана правильно.
Она должна отображаться как «STM Device in DFU mode» в разделе «Universal Serial Bus Controllers».

Если вместо этого она отображается как «STMicroelectronics Virtual COM» в разделе «Ports (COM & LPT)», значит плата не в режиме DFU. Отключите плату и снова замкните контакты загрузчика при подключении платы.

Если плата отображается в диспетчере устройств как «STM 32 Bootloader», драйверы нужно обновить вручную.
Выберите устройство в диспетчере устройств, нажмите «обновить драйверы», выберите «установить драйверы вручную» и укажите папку, куда вы распаковали драйверы STM VCP, затем выберите «выбрать драйвер для установки из списка». Теперь вы должны увидеть драйвер STM32 Bootloader и драйвер STM in DFU mode. Выберите последний и установите.

Затем прошейте бинарный файл, как описано ниже.

```
In your DfuSE folder go to BIN and start DfuSeDemo.exe
Select the Sparky Board (STM in DFU Mode) from the Available DFU and compatible HID Devices drop down list
Press "Choose.." at the bootom of the window and select the .dfu file created in the previous step
"File correctly loaded" should appear in the status bar
Press "Upgrade" and confirm with "Yes"
The status bar will show the upload progress and confirm that the upload is complete at the end

```

Отключите и снова подключите плату по USB и продолжайте настраивать её через конфигуратор Cleanflight как обычно

## Через загрузку прошивки устройства (DFU, USB) — Mac OS X / Linux {#via-device-firmware-upload-dfu-usb---mac-os-x--linux}

Эта инструкция для dfu-util, проверено на dfu-util 0.7 для OSX из проекта OpenTX.

http://www.open-tx.org/2013/07/15/dfu-util-07-for-mac-taranis-flashing-utility/

Для DFU нужен бинарный файл, а не .hex. Если его нет в релизе, соберите его так, как описано ниже.

```
make TARGET=SPARKY clean
make TARGET=SPARKY binary
```

Переведите устройство в режим DFU, включив sparky с временно замкнутыми контактами загрузчика. Должен гореть только синий светодиод PWR.

Запустите 'dfu-util -l', чтобы убедиться, что устройство в списке, как показано ниже.

```
$ dfu-util -l
dfu-util 0.7

Copyright 2005-2008 Weston Schmidt, Harald Welte and OpenMoko Inc.
Copyright 2010-2012 Tormod Volden and Stefan Schmidt
This program is Free Software and has ABSOLUTELY NO WARRANTY
Please report bugs to dfu-util@lists.gnumonks.org

Found DFU: [0483:df11] devnum=0, cfg=1, intf=0, alt=0, name="@Internal Flash  /0x08000000/128*0002Kg"
Found DFU: [0483:df11] devnum=0, cfg=1, intf=0, alt=1, name="@Option Bytes  /0x1FFFF800/01*016 e"
```

Затем прошейте бинарный файл, как описано ниже.

```
dfu-util -D obj/cleanflight_SPARKY.bin --alt 0 -R -s 0x08000000
```

Вывод должен быть примерно таким:

```
dfu-util 0.7

Copyright 2005-2008 Weston Schmidt, Harald Welte and OpenMoko Inc.
Copyright 2010-2012 Tormod Volden and Stefan Schmidt
This program is Free Software and has ABSOLUTELY NO WARRANTY
Please report bugs to dfu-util@lists.gnumonks.org

Opening DFU capable USB device... ID 0483:df11
Run-time device DFU version 011a
Found DFU: [0483:df11] devnum=0, cfg=1, intf=0, alt=0, name="@Internal Flash  /0x08000000/128*0002Kg"
Claiming USB DFU Interface...
Setting Alternate Setting #0 ...
Determining device status: state = dfuERROR, status = 10
dfuERROR, clearing status
Determining device status: state = dfuIDLE, status = 0
dfuIDLE, continuing
DFU mode device DFU version 011a
Device returned transfer size 2048
No valid DFU suffix signature
Warning: File has no DFU suffix
DfuSe interface name: "Internal Flash  "
Downloading to address = 0x08000000, size = 76764
......................................
File downloaded successfully
can't detach
Resetting USB to switch back to runtime mode

```

В Linux стоит позаботиться о том, чтобы modemmanager не пытался использовать ваш sparky как модем и тем самым не переводил его в режим загрузчика. Если сомневаетесь — лучше удалите его. Также не помешает исправить udev. Похоже, teensy сделал именно это -> http://www.pjrc.com/teensy/49-teensy.rules (не проверялось)

Чтобы выполнить полное стирание чипа, можно использовать файл, созданный командой

```
dd if=/dev/zero of=zero.bin bs=1 count=262144
```

Его можно использовать в dfu-util.

## Через SWD {#via-swd}

На обратной стороне платы есть гнездо SWD, к которому можно припаять разъём JST-SH.
После подключения SWD можно использовать инструменты st-link или j-link для прошивки бинарного файла.

Распиновка CONN2 приведена в схеме Sparky.

## Загрузчик TauLabs {#taulabs-bootloader}

Прошивка Cleanflight сотрёт загрузчик TauLabs; это не проблема, его легко восстановить с помощью инструмента st flashloader.

# Последовательные порты {#serial-ports}

| Значение | Идентификатор | RX        | TX         | Примечания                                                      |
| -------- | ------------- | --------- | ---------- | --------------------------------------------------------------- |
| 1        | USB VCP       | RX (USB)  | TX (USB)   |                                                                 |
| 2        | USART1        | RX / PB7  | TX / PB6   | Conn1 / Flexi Port.                                             |
| 3        | USART2        | RX / PA3  | PWM6 / PA2 | RX на штырьковом разъёме INPUT. Лучший порт для входа Serial RX |
| 4        | USART3        | RX / PB11 | TX / PB10  | RX/TX на одном конце 6-контактного разъёма над выходами PWM.    |

USB VCP _можно_ использовать одновременно с другими последовательными портами (в отличие от Naze32).

Все порты USART поддерживают автоматическую аппаратную инверсию, что позволяет напрямую подключать последовательные приёмники RX, такие как FrSky X4RSB, без внешнего инвертора.

# Подключение сонара {#sonar-connections}

| Контакт | Сигнал | Функция          | Резистор |
| ------- | ------ | ---------------- | -------- |
| PWM6    | PA2    | Контакт триггера | 1 кОм    |
| PWM7    | PB1    | Контакт эха      | 1 кОм    |

ВНИМАНИЕ: контакты PWM6 и PWM7 НЕ выдерживают 5 вольт, поэтому между датчиком и контактами FC нужен резистор 1 кОм.

# Подключение контроля батареи {#battery-monitoring-connections}

| Контакт | Сигнал | Функция            |
| ------- | ------ | ------------------ |
| PWM9    | PA4    | Напряжение батареи |
| PWM8    | PA7    | Измеритель тока    |

## Контроль напряжения {#voltage-monitoring}

У Sparky нет схемы делителя батареи: на PWM9 стоит последовательный резистор 10 кОм, который нужно учесть в расчёте резисторов.
Схема делителя должна в итоге выдавать напряжение от 0v до 3.3v (МАКС.) на входном контакте MCU.

ВНИМАНИЕ: обязательно проверьте выход своего делителя напряжения вольтметром, _прежде чем_ подключать его к FC.

### Пример схемы {#example-circuit}

Для делителя под батарею 3S работает следующая схема:

`Battery (+) ---< R1 >--- PWM9 ---< R2 >--- Battery (-)`

- R1 = 8k2 (серый, красный, красный)
- R2 = 2k0 (красный, чёрный, красный)

Это даёт 2.2k для батареи 11.2v. Параметр `vbat_scale` для такого делителя следует установить около `52`.

## Контроль тока {#current-monitoring}

Подключите датчик тока к PWM8/PA7, выдающий диапазон от 0v до 3.3v (МАКС.).
