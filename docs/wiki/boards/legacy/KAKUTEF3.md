# KAKUTE F3 {#kakute-f3}

## HEX-код цели: SPRACINGF3 {#target-hex-code-spracingf3}

## Описание {#description}

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

- Процессор STM32F303CCT6 (256 КБ флеш-памяти), 32-битный
- Гироскоп/акселерометр MPU6050
- Качественная PCB с золочением
- Разъём micro USB для программирования
- Размеры: 36x36x6 мм (с учётом USB по высоте)
- Крепёжные отверстия: 30.5 мм по квадрату между центрами отверстий
- Вес: 4.2 г

### Возможности {#features}

- Утопленные боковые штырьковые разъёмы. Также позволяют припаивать все провода прямо к площадкам без использования штырьковых разъёмов.
- Отдельная кнопка Boot для простой прошивки.
- Усиленные контактные площадки для беспроблемной прямой пайки.
- Чрезвычайно низкопрофильный дизайн.
- Входное напряжение от 7 до 42 В. Питание платы напрямую от полётной батареи до 6S (только на площадке "BAT"!).
- VIN + VBAT объединены: один провод питания платы обеспечивает вход напряжения и данные напряжения для телеметрии/OSD.
- Фильтрованный выход напряжения: 5V 800 мА (и 3.3V 150 мА, где применимо) для питания периферии, такой как GPS, RX, BLACKBOX, OSD. Выбор RX 5V/3.3V.
- Поддержка Cleanflight (цель RACE).
- Прошивка BLHeli поддерживается аппаратно
- Готов к Raceflight
- Готов к Betaflight

### Дополнительные назначения площадок Kakute FC в Betaflight {#kakute-fc-betaflight-additional-features-pad-assignments}

| Площадка на Kakute FC | Функция      |
| --------------------- | ------------ |
| PPM                   | Softserial 1 |
| LED                   | Softserial 2 |

Назначение площадок Softserial можно включить командой resource.
Эти площадки можно использовать для подключения SmartAudio на Unify или телеметрии на Tramp.
**Примечание: необходимо использовать Betaflight 3.1.6 или новее.**
В CLI введите следующие команды:
resource ppm none
resource serial_tx 11 a00
resource led 1 none
resource serial_tx 12 A08
save

## Производители и дистрибьюторы {#manufacturers-and-distributors}

https://www.nextfpv.com.au/products/full-metal-racing-kakute-f3-flight-controller-v1-0

## Руководство {#manual}

https://cdn.shopify.com/s/files/1/0412/2761/files/FMR_Kakute_Flight_Controller_Manual_v2.pdf?2155904968756041300

## Сопровождающие {#maintainers}

## Похожие таргеты {#similar-targets}

## Варианты {#variants}

Отличия:

## FAQ и известные проблемы {#faq--known-issues}

## Другие ресурсы {#other-resources}

Руководство по настройке:

Тема на Rcgroups:

## Изображение {#image}

![](http://www.fpvwarehouse.com.au/image/cache/product_images/fmr/kakute/KAKUTE-BOT_large-1008x800.png)
