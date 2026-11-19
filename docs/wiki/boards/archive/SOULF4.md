# Demon Soul F4 {#demon-soul-f4}

## Описание {#description}

Создана на основе REVO: есть инверторы для SBUS и SPORT, выведен только один полноценный UART3.

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

- MCU: STM32F405
- IMU: MPU-6000
- Выходы моторов: 4
- Прерывание IMU:
- BARO: Нет
- VCP: Да
- Аппаратные UART: UART1 для SBUS (только Rx), UART6 для SPORT, UART3 доступен для общего использования
- OSD: Нет
- Blackbox: SPI 2 МБ
- Общий PPM/UART: Да
- Датчик напряжения батареи: да
- Встроенный стабилизатор напряжения: Нет
- Мосфеты коллекторных моторов: Нет
- Кнопки: Нет

### Возможности {#features}

Инверсия телеметрии SmartPort. На этой плате используется следующая схема для инверсии SmartPort и разделения сигнала на компоненты Rx и Tx:

![Инвертор S.Port](/img/boards/soulf4/smartport-inverter-schematic.png)

Чтобы правильно настроить SmartPort, подключите соответствующий провод от приёмника к площадке `S.Port` на контроллере, затем введите в CLI:

```
set tlm_inverted = off
set tlm_halfduplex = off
save
```

Не забудьте включить функцию телеметрии SmartPort для UART6 (третий UART на вкладке **Ports**).

## Производители и дистрибьюторы {#manufacturers-and-distributors}

http://demonrc.eu/product/demon-soul-f4-high-performance-flight-controller/

## Разработчики {#designers}

Adam Tusk (?)

## Сопровождающие {#maintainers}

Andrey Mironov (@DieHertz)

## Похожие таргеты {#similar-targets}

REVO F4

## FAQ и известные проблемы {#faq--known-issues}

- Контакт PB2/BOOT1 на этой плате не заземлён (спасибо [Dominic Clifton aka hydra](https://github.com/hydra), что обратил на это внимание!), поэтому плата может не входить в режим DFU даже при замкнутых площадках загрузки. Проблему можно решить небольшим проводом-перемычкой от PB2 к GND, как показано на рисунке ниже.
  ![Заземление BOOT1](/img/boards/soulf4/soulf4-dfu-boot1-fix.png)
- Распиновка разъёма SWD: GND SWCLK SWD NRST VDD

## Изображение {#image}

![Вид спереди](http://demonrc.eu/wp-content/uploads/2017/01/Demon-Soul-F4-Flight-Controller-Connection-Diagram.jpg)
![Вид сзади](/img/boards/soulf4/soulf4-back-face.png)
