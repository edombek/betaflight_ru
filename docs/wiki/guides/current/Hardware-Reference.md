# Справочник по оборудованию {#hardware-reference}

## Введение {#introduction}

Эта страница содержит сведения для разработчиков оборудования — для будущих плат, чтобы обеспечить максимальную совместимость с Betaflight.

## Поддержка Target {#target-maintenance}

Производитель отвечает за поддержку своего оборудования: его конфигурации и документации, неисправностей, гарантии и поддержки пользователей, а также за то, чтобы его target продолжал работать по мере развития Betaflight. Файлы target по возможности отделяются от основного кода, чтобы облегчить эту задачу. Команда Betaflight исправляет ошибки в прошивке, Betaflight App и облачной сборке и не обеспечивает поддержку оборудования для конечных пользователей. См. [Политика по оборудованию](/docs/development/manufacturer/hardware-policy).

## Добавление новых target {#adding-new-targets}

Если вы добавляете новый полётный контроллер, то:

1. Делайте PR в `master`.
2. Не меняйте файлы `travis.yml` и `fake_travis_build.sh` — они нужны только для подмножества всех сборок при проверке PR
3. Добавьте страницу в раздел boards в поддержке с описанием полётного контроллера и ссылкой хотя бы на одного поставщика.

## Оборудование {#hardware}

### MPU (SPI или I2C) {#mpu-spi-versus-i2c}

### Прерывание MPU {#mpu-interrupt}

### Флеш-память чёрного ящика {#blackbox-flash}

### MCU {#mcu}

Выдержки из даташитов и справочных руководств, описывающие возможные назначения пинов, таймеров и DMA:

- [STM32F3](/reference/stm/stm32f3_pins_timers_dma.pdf)
- [STM32F405](/reference/stm/stm32f405_pins_timers_dma.pdf)
- [STM32F411](/reference/stm/stm32f411_pins_timers_dma.pdf)
- [STM32F722](/reference/stm/stm32f722_pins_timers_dma.pdf)
- [STM32F745](/reference/stm/stm32f745_pins_timers_dma.pdf)
- [STM32H743](/reference/stm/stm32h743_pins.pdf) (только пины)

## Протоколы {#protocols}

### Телеметрия {#telemetry}

#### IBus {#ibus}

[Спецификация телеметрии IBus](/docs/wiki/guides/current/IBus-telemetry)
