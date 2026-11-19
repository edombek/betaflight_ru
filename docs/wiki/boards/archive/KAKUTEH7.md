# KakuteH7 {#kakuteh7}

## Описание {#description}

Полётный контроллер Holybro Kakute H7 богат возможностями: встроенный Bluetooth, два разъёма plug-and-play для 4-in-1 ESC, разъём HD-камеры, барометр, OSD, 6 UART, полноценный слот microSD для Blackbox, BEC 5V и 9V, удобная компоновка для пайки и многое другое.

Kakute H7 развивает лучшие черты предшественника на F7 и дополнительно улучшает компоненты и компоновку. Благодаря встроенному чипу Bluetooth можно настраивать и тюнить Betaflight по беспроводной связи с телефона в приложении SpeedyBee для Android и iOS. Kakute H7 готов к DJI HD. Есть удобный разъём plug-and-play со встроенным стабилизатором 9V, рассчитанным на питание HD-видеопередатчика вроде DJI/Caddx FPV Air Unit и Caddx Vista, при этом поддерживаются и аналоговые системы.

На плате 6 выделенных портов UART со встроенной инверсией для периферии (UART2 используется для телеметрии Bluetooth), а также полноценный слот microSD для практически неограниченного логирования Blackbox. Два разъёма plug-and-play для 4-in-1 ESC позволяют просто и чисто подключить конфигурацию октокоптера x8. Встроенный OSD BetaFlight упрощает вывод важной информации на FPV-экран: напряжения батареи, времени полёта, предупреждений, RSSI, функций SmartAudio и другого. Благодаря встроенному барометру плата готова и к автономному полёту. Есть площадки LED и бипера, площадка I2C (SDA и SCL) для внешних GPS/магнитометров

## Преимущества KakuteH7 по сравнению с KakuteF7 {#benefits-of-kakuteh7-compared-to-kakutef7}

`•H7 is a faster processor (400Mhz vs 216MHz F7), the faster speed H7 processor allows for faster looptime`

`•H7 offers Bluetooth onboard, given ability to configure with connected to pc`

`•H7 offers more UART’s with built-in hardware inversion`

`•H7 has superscalar pipeline and DSP capabilities – basically that means the H7 is a even better platform for future development that allows the developers to further optimize the flight controller algorithms`

`•Onboard Baro BMP280, Support more flight mode`

`•Support SD card for Blackbox logging`

`•I2C1 Pads for external compass connection`

## Изображение {#image}

Вид сверху
![](/img/boards/kakuteh7/kakuteh7_top.jpg?raw=true)

Вид снизу
![](/img/boards/kakuteh7/kakuteh7_bottom.jpg?raw=true)

## Спецификации {#specifications}

• MCU — 32-битный процессор STM32H743 с частотой 480 МГц
• IMU - MPU6000
• Барометр — BMP280
• OSD — AT7456E
• Встроенный чип Bluetooth — ESP32-C3
o Совместимость с приложением SpeedyBee для iOS и Android
o Примечание: встроенный Bluetooth автоматически отключается при взведении (arm) и автоматически включается при снятии с охраны (disarm).
• 6 UART (1, 2, 3, 4, 6, 7; UART2 используется для телеметрии Bluetooth)
• 9 выходов PWM (8 выходов моторов, 1 LED)
• 2 разъёма JST-SH1.0 на 8 контактов (4-in-1 ESC, совместимы с x8/октокоптером)
• 1 разъём JST-GH1.25 на 6 контактов (для HD-систем вроде Caddx Vista и Air Unit)
• Входное напряжение батареи: от 7V до 42V
• BEC 5V 2A (длительно)
• BEC 9V 1.5A (длительно)
• Крепление — 30.5 x 30.5 мм, отверстия Φ4 мм с демпферами Φ3 мм
• Размеры — 35x35 мм
• Вес — 8 г

## Схема распиновки {#pinout-diagram}

`Top View`
![](/img/boards/kakuteh7/kakuteh7_pin_diagram.jpg?raw=true)

## Код таргета {#target-code}

`KAKUTEH7`

## Производители и дистрибьюторы {#manufacturers-and-distributors}

www.holybro.com (производитель и разработчик)

Дистрибьюторы:

## FAQ и известные проблемы {#faq--known-issues}

`“Board Align” Feature Documentation`

## Другие ресурсы {#other-resources}

`Contact us at:`

`•Email: productservice@holybro.com`

`•Facebook Page: Holybro`

`•Facebook Group: Holybro Hobby Official Group`
