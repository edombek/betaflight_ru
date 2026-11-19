# MICROSCISKY {#microscisky}

Полётный контроллер F1 для коллекторных моторов с различными встроенными приёмниками.

## Описание {#description}

Micro Scisky — компактный полётный контроллер со встроенным RC-приёмником.

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

- MCU: STM32F1
- IMU: MPU6050
- Прерывание IMU: Нет
- BARO: Нет
- VCP: CP210x (Silicon Labs)
- Аппаратные UART: 3
- OSD: Нет
- Blackbox: Нет
- PPM/UART общий: UART2
- Датчик напряжения батареи: нет
- Встроенный стабилизатор напряжения: встроенный преобразователь 5V DC/DC
- Мосфеты коллекторных моторов: Да
- Кнопки: в зависимости от варианта/ревизии может быть кнопка привязки

### Возможности {#features}

## Аппаратные проекты (если доступны) {#hardware-designs-if-available}

Нет

## Производители и дистрибьюторы {#manufacturers-and-distributors}

Конкретных дистрибьюторов см. в разделе _Варианты_ ниже.

## Похожие таргеты {#similar-targets}

Нет

## Варианты {#variants}

Сейчас (по состоянию на январь 2017 года) доступны три варианта с разными приёмниками. Кроме того, компоновка платы у них немного различается.

- Встроенный приёмник, совместимый с DSMX/DSM2

  Available here: [Banggood](http://www.banggood.com/Micro-Scisky-32bits-Brushed-Flight-Control-Board-Based-On-Naze-32-For-Quadcopters-p-1002341.html),
  [HobbyKing](http://www.hobbyking.com/hobbyking/store/__86503__Quanum_Pico_32bit_Brushed_Flight_Control_Board.html?strSearch=quanum%20micro),
  [overskyrc](http://www.overskyrc.com/micro-scisky-32-bits-brushed-flight-control-board-dsmxdsm2-rx-p-661.html)

- Встроенный приёмник, совместимый с Futaba SFHSS

  Available here: [Bangood](http://www.banggood.com/Micro-Scisky-32bits-Brushed-Flight-Control-Board-Built-in-Futaba-SFHSS-Compatible-RX-For-DIY-Frame-p-1092126.html?rmmds=search)

- Встроенный приёмник, совместимый с Flysky

  Available here: [Banggood](http://www.banggood.com/Micro-Scisky-32bits-Brushed-Flight-Control-Board-Built-in-FlySky-Compatible-RX-For-DIY-Micro-Frame-p-1093312.html?rmmds=search)
