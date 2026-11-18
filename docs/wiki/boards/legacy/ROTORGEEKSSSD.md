# RG SSD {#rg-ssd}

## Описание {#description}

Rotorgeeks SSD — полётный контроллер на базе F3 с компонентами лучшего класса, продуманной компоновкой и отличной ценой.

Он поддерживает нативный DSHOT, MPU6000 (SPI), 5 UART, встроенные низкопрофильные ИК-светодиоды для интеграции в системы хронометража, мощное питание 5V, прямое подключение батареи до 6S и слот MicroSD для blackbox.

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

- MCU: STM32F303RCT6
- IMU: MPU6000 (SPI)
- Прерывание IMU: Да
- BARO: Нет
- VCP: Да
- Аппаратные UART: 5
- OSD: Нет
- Blackbox: Да, micro SD
- PPM/UART общий: UART2
- Датчик напряжения батареи: Да, встроенный
- Встроенный стабилизатор напряжения: Да, до 6S
- Кнопки: нет

### Возможности {#features}

- ИК-светодиоды для системы хронометража
- Датчик тока: есть входной контакт
- Passthrough BLHeli: Да
- LED-лента WS2811: Да, с питанием 5V
- Транспондер: см. ИК-светодиоды

## Аппаратные проекты (если доступны) {#hardware-designs-if-available}

## Производители и дистрибьюторы {#manufacturers-and-distributors}

[Rotorgeeks](http://rotorgeeks.com)

Доступно здесь: http://rotorgeeks.com/index.php?route=product/product&product_id=676

## FAQ и известные проблемы {#faq--known-issues}

_(добавьте часто задаваемые вопросы, известные проблемы и обходные пути, относящиеся именно к этой плате. Ссылайтесь на связанные issue или pull request в GitHub)_

- Масштаб напряжения нужно установить в 119

- Сообщение на RCGroup о подключении бипера: https://www.rcgroups.com/forums/showpost.php?p=36610466&postcount=14

- iLap и Easy Race Lap Timer
  В работе над ИК-транспондером есть некоторый прогресс. Один из знакомых запустил его на тестовой плате и работает над реализацией. Рассматривается поддержка нескольких протоколов.
  iLap и Easy Race Lap Timer (и ещё один, о котором я не смог найти много информации). ERLT — тот, который мне действительно хотелось запустить.
  https://github.com/betaflight/betaflight/issues/2131

Работа продвигается через GitHub. Думаю, сначала это может появиться в Cleanflight.
https://github.com/cleanflight/cleanflight/blob/master/docs/Transponder.md

## Другие ресурсы {#other-resources}

[Руководство](http://rotorgeeks.com/download/RG_SSD_Manual.pdf)

Тема на RCG:
https://www.rcgroups.com/forums/showthread.php?2805794-Rotorgeeks-SSD-F3-flight-controller

## Изображение {#image}

![](http://rotorgeeks.com/image/cache/data/electronics/FC/RG-SSD-top.800-800x600.jpg)
![](http://rotorgeeks.com/image/cache/data/electronics/FC/RG-SSD-bottom.800-800x600.jpg)
![](http://rotorgeeks.com/image/cache/data/electronics/FC/RG-SSD-top.labels.800-800x600.jpg)
![](http://rotorgeeks.com/image/cache/data/electronics/FC/RG-SSD-bottom.labels.800-800x600.jpg)
