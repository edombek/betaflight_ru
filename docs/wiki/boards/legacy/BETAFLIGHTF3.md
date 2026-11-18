# AIO Betaflight F3 Flight Controller {#aio-betaflight-f3-flight-controller}

## Обновления {#updates}

### Сопоставление таймеров изменено (3.2), 2017-07-16 {#timer-mapping-is-modified-32-2017-07-16}

- Программный последовательный порт больше не конфликтует с моторами 1-4.
- Площадки/TH программного последовательного порта можно использовать для моторов 5-6 (DShot включён; hexa-dshot).
- В конфигурации hexa-dshot LED-лента конфликтует по DMA с мотором 5. Рекомендуется использовать другой ресурс таймера, предположительно PPM.

## Описание {#description}

- OSD + PDB + адаптер SD-карты

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

_(заполните характеристики аппаратного обеспечения и добавьте всё, чего нет в списке)_

- MCU: STM32F303CCT6
- IMU: MPU-6000
- Прерывание IMU:
- BARO: нет
- USB: STM32 VCP
- Аппаратные UART: 3
- OSD: используется микросхема AB7456
- Blackbox: SD-карта
- PPM/UART общий:
- Датчик напряжения батареи: да
- Датчик тока: 0.5 мОм
- Встроенный стабилизатор напряжения: 3A, 5V или 3V для RX и VBAT или 5V для VTX/камеры с фильтрованным AGND
- Кнопки: кнопка BOOT
- Программный последовательный порт выведен наружу
- Вес: 5.4 грамма

### Возможности {#features}

_(добавьте список возможностей)_

## Производители и дистрибьюторы {#manufacturers-and-distributors}

http://www.fpvmodel.com/-pre-order-betaflight-f3-flight-controller_g1231.html
https://strictlyracingdrones.com/shop/electronics/betaflightf3-flight-controller/

## Разработчики {#designers}

- FPVModel
- Boris B

## Сопровождающие {#maintainers}

_(добавьте своё имя, если вы помогаете тестировать или пишете код для этой платы)_

## Похожие таргеты {#similar-targets}

_(добавьте здесь ссылки на описания плат, похожих по возможностям или функциям, но с отдельным таргетом)_

## Варианты {#variants}

## FAQ и известные проблемы {#faq--known-issues}

_(добавьте часто задаваемые вопросы, известные проблемы и обходные пути, относящиеся именно к этой плате. Ссылайтесь на связанные issue или pull request в GitHub)_

_формат: автор [имя], (статус): содержание проблемы_

- Площадка DSM2/SBUS подключена к RX2
- LED_STRIP конфликтует с мотором 2 в Betaflight 3.1.0. Обновитесь до версии 3.1.6+, чтобы исправить это.
- Земляной слой работает как радиатор, из-за чего площадки земли (-) трудно паять. Прогрейте обрабатываемую область феном при 100°C - 150°C (200°F - 300°F), чтобы пайка шла быстрее и проще
- SD-карту нужно отформатировать с определёнными параметрами
- Датчик тока нужно откалибровать в ПО BF
- Фильтрованная шина питания (RAM) слабая
- OSD и камеры 16/9 вызывают мерцание в OSD
- Питание USB 5V подключено к основной шине 5V. Если подключено много устройств (бипер, LED-лента, RX и т. п.), USB может отключиться. В таких случаях включайте питание от батареи до подключения USB.
- Светодиод статуса инвертирован и подключён параллельно биперу (PC15). Поэтому свет горит, когда бипер молчит, и наоборот. Немного странно.

## Другие ресурсы {#other-resources}

## Исправления проблем {#issue-fixes}

### SD-карта: {#sd-card}

Карты Samsung Evo class 10 на 16 ГБ или 32 ГБ, похоже, работают лучше других (может помочь, а может и нет)

1. Отформатируйте карту в SDcardformatter v4
2. Вставьте карту, прошейте BF 3.1.3 (только по USB, без дополнительного питания)
3. Сразу перейдите в CLI и установите sdcard_dma=on
4. Карта должна инициализироваться, а значок на вкладке Blackbox в BF GUI должен стать зелёным
5. Вернитесь в CLI и установите sdcard_dma=off

### Датчик тока: {#current-sensor}

Есть резистор, который можно измерить, и по его значению вычислить масштабный коэффициент.

фотография резистора по ссылке ниже
он может находиться в другом месте, но должен быть где-то рядом
https://static.rcgroups.net/forums/attachments/5/9/3/2/6/3/a9650746-128-EDB2C10E-33D3-40BA-988A-6029EA696B4F.jpg

вот процедура вычисления значения
https://www.rcgroups.com/forums/showthread.php?2798055-Understanding-Current-Meters

### Проблемы с драйверами {#driver-related-problems}

Некоторые пользователи жаловались, что компьютер (Windows PC) не видит плату.
В режиме загрузчика стандартный драйвер STM USB-dfu нужно заменить на универсальный драйвер WinUSB, который может использовать прошивальщик в конфигураторе. Zadig или IRCDF справятся с этой задачей.
Zadig http://zadig.akeo.ie/
исправление драйверов impulserc https://impulserc.blob.core.windows.net/utilities/ImpulseRC_Driver_Fixer.exe (ссылка на официальный сайт IRC)
В обычном режиме нужно установить драйвер STM VCP. http://www.st.com/en/development-tools/stsw-stm32102.html

Это совершенно не особенность данной платы. Все FC с портом STM USB-VCP ведут себя так же. Подробнее см. [Установка прошивки](/docs/wiki/getting-started/firmware-installation).

### Переназначение моторов {#remapping-for-motors}

http://i.imgur.com/Mh41SmG.jpg

## Руководство по настройке: {#setup-guide}

Пример:
Tramp HV или Unify Pro HV:
Телеметрия на контакт TX UART 3
Видео на видеовыход
Питание от VBAT и AGND

Камера:
Видео на видеовход
Питание от VBAT и AGND

X4R-SB:
Телеметрия SmartPort на контакт TX UART 1
SBUS на UART 2
Питание от шины 5V

Rcgroups Thread: https://www.rcgroups.com/forums/showthread.php?2795213-NEW-Betaflight-F3-Flight-Controller-OSD-PDB-SD-card-BEC-current-sensor

Вероятно, первое видео о BFF3: https://www.youtube.com/watch?v=kr16b45Lhw4

Полезно тем, кто начинает сборку с FC Betaflight F3... (Примечание: это сборка ARMATTAN CHAMELEON с FC BFF3). https://www.youtube.com/watch?v=wmbRVg3stoE

https://www.rcgroups.com/forums/showthread.php?2795213-NEW-Betaflight-F3-Flight-Controller-OSD-PDB-SD-card-BEC-current-sensor

## Изображение {#image}

http://www.fpvmodel.com/-pre-order-betaflight-f3-flight-controller_g1231.html
