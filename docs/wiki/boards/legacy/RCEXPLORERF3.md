<!-- test -->

# RC Explorer F3 FC Racing {#rc-explorer-f3-fc-racing}

Создан с учётом двух вещей: производительности и цены

## Описание {#description}

RCExplorer F3FC Racing — недорогой FC на STM32F3 со встроенным стабилизатором напряжения, контролем напряжения, входом датчика тока, 3 UART, портом LED, обратной связью сервопривода/RSSI и гироскопом MPU6000

Имя HEX цели: RCEXPLORERF3

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

- MCU: STM32F303CC
- IMU: MPU6000 (SPI)
- Прерывание IMU: Да
- BARO: Нет
- VCP: Да
- Аппаратные UART: 3
- OSD: Нет
- Blackbox: Нет
- Общий PPM/UART: Нет — PWM6 используется для PPM
- Датчик напряжения батареи: Да, подключён напрямую, монтаж не требуется
- Встроенный стабилизатор напряжения: Да, максимум 6S
- Мосфеты коллекторных моторов: Нет
- Кнопки: 1 — DFU

### Возможности {#features}

- Датчик тока: Да, вход принимает 0-3.3V
- Passthrough BLHeli: Да
- LED-лента WS2811: Да, на выделенном выходе LED
- Транспондер: Нет

## Аппаратные решения {#hardware-designs}

Не опубликованы

## Производители и дистрибьюторы {#manufacturers-and-distributors}

RCExplorer.se
Доступно здесь: http://rcexplorer.se/product/f3fc-racing/

## Разработчики {#designers}

David Windestål

## Сопровождающие {#maintainers}

Jaakko Laurikainen

## Похожие таргеты {#similar-targets}

LUX_RACE
SPARKY

## Варианты {#variants}

Неизвестны

## FAQ и известные проблемы {#faq--known-issues}

Известных проблем пока нет.

Стандартное сопоставление ресурсов на всех платах рассчитано на квадрокоптер. Если вы хотите использовать плату в трикоптере, придётся вручную переназначить ресурсы, чтобы получить ресурс для сервопривода хвоста. Для F3FC (Rcexplorer FC) это должно работать.

```
resource MOTOR 1 A08
resource MOTOR 2 B00
resource MOTOR 3 A04
resource MOTOR 4 NONE
resource MOTOR 5 NONE
resource SERVO 1 A07
```

## Другие ресурсы {#other-resources}

Руководство по настройке и прочее доступно здесь: http://rcexplorer.se/product/f3fc-racing/
