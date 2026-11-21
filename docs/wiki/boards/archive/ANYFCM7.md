## Описание {#description}

Открытый (CC BY-SA 3.0) полётный контроллер на STM32F7, рассчитанный на BetaFlight и InavFlight.
Источник: https://github.com/sambas/hw/tree/master/AnyFCM7

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

- Размер: 36x36 мм (крепёжные отверстия 30.5x30.5)
- MCU: STM32F722RET6, 64-контактный LQFP, 216 МГц
- IMU: MPU6000 SPI
- Прерывание IMU: Да
- Барометр: MS5611
- VCP: Да
- Аппаратные UART: 4
- 10 выходов PWM
- 6 входов PWM (PPM на входе 1 и UART6 на входах 3/4)
- Blackbox: DataFlash 128 МБ
- Датчик напряжения батареи: да, делитель 10k/1k
- Площадки для пайки для загрузки в DFU
- Внешний I2C для компаса, трубки Пито и т. п.
- Внешний SPI на разъёме UART4/5 для будущих апгрейдов (OSD, IMU)

### Возможности {#features}

- Passthrough BLHeli: Да
- WS2811 Led Strip: да (назначено на выход 4)

## Производители и дистрибьюторы {#manufacturers-and-distributors}

## Разработчики {#designers}

Sambas

## Сопровождающие {#maintainers}

Sambas

## FAQ и известные проблемы {#faq--known-issues}

## Другие ресурсы {#other-resources}

Тема на RC Groups: https://www.rcgroups.com/forums/showpost.php?p=37189186&postcount=2
