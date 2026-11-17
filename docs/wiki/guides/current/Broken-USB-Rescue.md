# Спасение FC со сломанным USB {#broken-usb-rescue}

Прошивать FC через UART можно без каких-либо дополнительных требований — это полезно, чтобы продолжать пользоваться FC со сломанным USB-портом.

> ## Важно
>
> Только для процессоров STM32! Похожая процедура возможна и для AT32 (через IAP_Programmer for AT32), но не проверена.

## Что понадобится {#prerequisites}

- Адаптер USB/UART (FT232, CP2102 и т. п.)
- STM32CubeProgrammer (https://www.st.com/en/development-tools/stm32cubeprog.html)

Чтобы получить доступ к FC через конфигуратор, MSP стандартной прошивки должен быть активирован на каком-либо UART.

## Пользовательская прошивка {#custom-firmware}

Нужно собрать пользовательскую «спасательную» прошивку, в которой MSP активирован на UART. Если в стандартной прошивке MSP уже активирован на UART (не VCP), этот шаг можно пропустить.

### Ручная сборка {#manual-build}

Прочитайте раздел [Сборка](/docs/category/building) и следуйте инструкциям.
В качестве EXTRA_FLAG добавьте `-DMSP_UART=[UART]`.
Вместо `[UART]` подставьте значение из таблицы ниже.

### Облачная сборка {#cloud-build}

В конфигураторе перейдите в Firmware Flasher, включите Expert mode, выберите свою плату и версию и добавьте следующий Custom define: `MSP_UART=[UART]`
Вместо `[UART]` подставьте значение из таблицы ниже.

После сборки прошивки нажмите «Loaded Online Firmware [filename]», чтобы сохранить hex-файл на компьютер.

Значения для `[UART]`
| UART | Значение |
|-----------| ----------- |
| 1 | SERIAL_PORT_USART1 |
| 2 | SERIAL_PORT_USART2 |
| 3 | SERIAL_PORT_USART3 |
| 4 | SERIAL_PORT_UART4 |
| 5 | SERIAL_PORT_UART5 |
| 6 | SERIAL_PORT_USART6 |
| 7 | SERIAL_PORT_USART7 |
| 8 | SERIAL_PORT_USART8 |
| 9 | SERIAL_PORT_UART9 |
| 10 | SERIAL_PORT_USART10 |

Пример для UART 3:

- Ручная сборка: `-DMSP_UART=SERIAL_PORT_USART3`
- Облачная сборка: `MSP_UART=SERIAL_PORT_USART3`

## Прошивка через UART {#flashing-via-uart}

1. Отключите от FC ВСЮ периферию и USB-кабель. Для питания FC используйте аккумулятор или питание 5 В от USB/Serial-адаптера.
2. Подключите UART 1 или 3 (другие UART не подойдут) и GND к USB/Serial-адаптеру (RX -> TX, TX -> RX)
3. Зажмите кнопку boot/dfu
4. Включите FC / подайте питание
5. Запустите STM32 CubeProgrammer и откройте «Erasing & Programming» — второй пункт меню.
6. Выберите UART (синее выпадающее поле), укажите COM-порт USB/Serial-адаптера и нажмите «Connect». Ниже должен отобразиться соответствующий процессор.
7. Нажмите «Full flash erase». Это необходимо и при прошивке той же версии, что была на FC раньше, иначе MSP может не активироваться на UART.
8. В разделе «Download» загрузите ранее созданный файл прошивки (`betaflight_X.X.X_[PROCESSOR]_[TARGET].hex`). Опция «Verify programming» необязательна, но рекомендуется. Убедитесь, что «Skip flash erase while programming» НЕ включена.
9. Нажмите «Start Programming»

После завершения процесса выключите и снова включите FC, после чего конфигуратор сможет подключиться к FC через USB/serial-адаптер и ранее настроенный UART.
