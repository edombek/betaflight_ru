# MATEKSYS F722-OSD {#mateksys-f722-osd}

![MATEKF722](/img/boards/matekf722/MATEKF722-OSD.JPG)

## Описание {#description}

F722 + ICM20602, с OSD Betaflight и слотом SD-карты

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

- MCU: STM32F722
- IMU: ICM-20602(SPI)
- OSD: BetaFlight OSD с микросхемой AT7456E
- Компас и баро: нет
- VCP: Да
- Аппаратные UART: 1, 2, 3, 4
- Blackbox: microSD-карта
- PPM/UART общий: UART2-RX
- Датчик напряжения батареи: Да, 1:10
- Датчик тока: нет (опция FCHUB-6S)
- Встроенный стабилизатор напряжения: нет (опция FCHUB-6S)
- Мосфеты коллекторных моторов: Нет
- Кнопки: кнопка BOOT
- 6 выходов PWM / DShot
- LED-лента WS2812: Да
- Бипер: Да

### Возможности {#features}

- Гироскоп ICM-20602 на 32K
- Поддержка частоты выборки гироскопа 32K и цикла PID 32K
- Слот SD-карты
- VCP, UART1, UART2, UART3 и UART4
- с антивибрационными стойками

## Производители и дистрибьюторы {#manufacturers-and-distributors}

Matek Systems http://www.mateksys.com/?portfolio=f722-osd

## Разработчики {#designers}

Matek Systems www.mateksys.com

## Сопровождающие {#maintainers}

- Аппаратное обеспечение: Matek Systems

## FAQ и известные проблемы {#faq--known-issues}

Руководство по настройке:

Тема на Rcgroups:
