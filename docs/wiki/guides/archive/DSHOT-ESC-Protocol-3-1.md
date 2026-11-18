# DShot и BetaFlight 3.1 {#dshot--betaflight-31}

:::note
Это устаревшая заметка, описывающая раннее появление DShot в 3.1.

DShot новый, и в настоящее время код разрабатывается и тестируется. Поскольку существует множество зависимостей и не всё текущее оборудование работает, это помогает отслеживать ситуацию.

Официальная тема по DShot: https://www.rcgroups.com/forums/showthread.php?t=2756129
Пожалуйста, прочитайте эту тему, чтобы узнать подробности о том, как это работает, и актуальную информацию. В первом сообщении темы есть все необходимые ссылки на код и другую информацию. Хорошая статья о DShot и протоколах ESC здесь:
https://blck.mn/2016/11/dshot-the-new-kid-on-the-block/

Видео о протоколах ESC от Joshua Bardwell:
https://www.rcgroups.com/forums/showpost.php?p=36552970&postcount=2765

В теме DShot есть это сообщение о том, как перепрошить ESC и FC:
https://www.rcgroups.com/forums/showpost.php?p=36200950&postcount=1468

Для KISS FC и ESC см. тему KISS DShot:
https://www.rcgroups.com/forums/showthread.php?t=2780055

[BetaFlight V3.1 выпущен](/docs/wiki/release/older/Betaflight-3-1-Release-Notes)
Просто помните, что это всё ещё экспериментальный код и у него могут быть серьёзные ограничения.
Прочитайте здесь, чтобы точно узнать, над какими проблемами прошивки и функциями ведётся работа:
https://github.com/betaflight/betaflight/issues?q=is%3Aissue+is%3Aclosed+sort%3Aupdated-desc

Рекомендуется последняя версия Configurator для разработки.

### Некоторые известные ограничения: {#some-known-limitations-are}

В 3.1, похоже, большинство проблем исправлено. О любых обнаруженных проблемах теперь следует писать на странице вики 3.1.X.

- Все таргеты STM32F1 не поддерживают DSHOT
- Некоторые ESC, имеющие конденсатор фильтра сигнала, могут не работать, пока конденсатор не будет удалён.
- У некоторых таргетов есть конфликт DMA между мотором и LEDs. Для некоторых есть обходные пути, для некоторых нет. Если обходной путь не указан, отключите LEDs и свяжитесь с разработчиком/поддержкой FC.
- Нет сообщений о работе DShot на гексакоптере.

### Быстрый способ определить, ПОДДЕРЖИВАЕТ ли прошивка, прошитая в FC, DShot: {#a-quick-way-to-determine-if-the-firmware-flashed-into-the-fc-supports-dshot}

Перейдите в CLI и введите "get pwm". Все настройки со словом 'pwm' в имени будут показаны со всеми опциями.
Если DSHOT150, DSHOT300, DSHOT600 НЕТ в списке для "motor_pwm_protocol", значит, эта прошивка НЕ поддерживает DShot.
Пример для таргета, который НЕ поддерживает DShot:

motor_pwm_protocol = ONESHOT42
Allowed values: OFF, ONESHOT125, ONESHOT42, MULTISHOT, BRUSHED

### Настройка минимального газа {#setting-minimum-throttle}

Примечание: в прошивке 3.1.1 и более ранних min_check и min_throttle влияют на значение DShot idle, поэтому настроить скорость холостого хода моторов не так просто. Если вы используете эти более ранние версии прошивки, попробуйте значения по умолчанию, а затем регулируйте 'digital_idle_percent', пока моторы не будут работать на холостом ходу с нужной скоростью.
Это было исправлено в 3.1.2 и выше, так что теперь digital_idle_percent задаёт только скорость холостого хода DShot.
Учтите, что ESC DShot могут вращать моторы на гораздо меньших скоростях, но если скорость холостого хода слишком низка, мотор может заглохнуть в полёте во время жёстких манёвров, и вы получите «death roll». Если это происходит, увеличьте значение digital_idle_percent.

##### Сообщение от Cheredanine о настройке IDLE в ßF 3.1.2 и выше: {#post-by-cheredanine-on-setting-up-idle-in-ßf-312-and-up}

Хорошо, первый момент — dshot не использует min и max throttle, вам не нужно это делать.
Второй момент — когда вы не используете min и max throttle, вам следует калибровать из bf, а не задавать вручную в blheli.
Кто-нибудь может объяснить, нужно ли мне вводить команду "digital_idle_offset"?
Итак, давайте разберёмся с вашим вопросом.
Чтобы проверить, на какое значение следует задать digital idle, подключитесь к configurator, перейдите на вкладку motor, снимите пропеллеры. Установите флажок чуть ниже середины страницы, что вы сняли пропеллеры, знаете, что делаете, берёте на себя полную ответственность за свои действия и вообще считаете пальцы бесполезными придатками.

Затем подключите липо к кваду (ВСЕГДА используйте ограничитель тока). Щёлкните по главному ползунку и используйте стрелку вверх на клавиатуре, чтобы увеличивать главный ползунок на один пункт за раз, пока не дойдёте до точки, где все 4 мотора только начали вращаться; я не имею в виду дёрганье, заикание или пуск-стоп, я имею в виду наименьшее значение, при котором они вращаются, вероятно, это около 1010, не беспокойтесь, если это не так, но я буду использовать это число для примера.

Теперь вы можете вернуть главный ползунок к нулю и отключить липо.

Возьмите это число (для примера 1010) и добавьте к нему тридцать пунктов (так что в примере мы теперь на 1040).
Теперь нам нужно вычислить, какой процент диапазона газа это составляет; я не знаю ваших математических навыков, так что извините, если это немного разжёвано.
Вычтите из него 1000, затем разделите на 10

Итак, в примере:
1040-1000=40
40/10=4

Перейдите на вкладку cli в configurator
Щёлкните в поле внизу и введите:

set digital_idle_percent = 4

(Замените 4 на то digital idle, которое вы получили в расчёте)
Нажмите Enter, вы увидите, как команда выполнилась в области выше,
Затем снова щёлкните в поле и введите

save

Нажмите Enter — готово

### Калибровка ESC и min/max throttle {#esc-cal-and-minmax-throttle}

Прошивка ßF с DShot НЕ использует настройки min_throttle или max_throttle, они игнорируются.
Просто убедитесь, что в ESC (BLHeli Suite) PPM_MIN_THROTTLE установлен в 1000, а PPM_MAX_THROTTLE — в 2000.
Примечание: это не требуется в BLHeli_S 16.43 и выше, поскольку значения PPM_MIN и MAX не используются для DShot.

**Это значит, что при использовании DSHOT калибровка ESC НЕ требуется. Просто выберите DSHOT.**

#### Максимальная скорость обновления ESC, поддерживаемая разными версиями dshot: {#max-esc-update-speed-supported-by-different-dshot-versions}

##### ВНИМАНИЕ: из-за задач процессора, FC и/или ESC максимальная скорость обновления может не работать- {#warning-due-to-processor-tasks-fc-andor-esc-the-maximum-update-rate-may-not-work-}

##### ТЕСТИРУЙТЕ без пропеллеров и с ограничителем тока. {#test-without-props-and-a-current-limiter}

Теоретические скорости намного выше. Скорость ограничена в прошивке, чтобы обеспечить большее расхождение между сигналами.

- DSHOT150: максимум 4 кГц
- DSHOT300: максимум 10,6 кГц (10,6 кГц доступно только на платах с гироскопом 32 кГц)
- DSHOT600: максимум 16 кГц
- DSHOT1200: максимум >32 кГц (сейчас DSHOT1200 поддерживает только KISS24)

Примечание: при включённом DSHOT несинхронизированный PWM отключён. DSHOT всегда работает на частоте PID-цикла.

#### Цифровые значения DShot: {#dshot-digital-values}

0 = разармирован.
1 до 47 = зарезервировано для специальных команд.
48 до 2047 = активное управление газом.

### Оригинальное сообщение от airmaxx23 {#originally-posted-by-airmaxx23}

Я недавно закончил сборку нового квада с контроллером BFF3 и ESC Armattan 20a с включённым DShot 300. Первое, что я заметил, — тона ESC не синхронизированы, когда я подключаю батарею, и время от времени у меня случается переворот/бочка смерти. Что мне проверить в первую очередь?

#### Ответ от AILERON8 {#answer-from-aileron8}

Я перезагружал конфигуратор BLHeli и перепрошивал ESC, затем устанавливал ESC в MS, синхронизировал цикл FC/ESC и калибровал. Затем я возвращался к DShot и настраивал всё как обычно. Не спрашивайте меня, почему или как это работает, но мне приходилось делать это не один раз, иначе я получал отдалённую песню ESC или две, играющие не по порядку на фоне, как у вас сейчас. Это срабатывало каждый раз, но не говорю, что это точно сработает у вас.

### Работает ли DShot на других моделях помимо Quad-X, например на гексакоптерах и трикоптерах? {#does-dshot-work-on-other-models-besides-the-quad-x-like-hex-and-tri-copters}

Они безусловно должны работать, если FC был спроектирован для них.
Для трикоптера вам нужно будет переназначить мотор на сервопривод. См. страницу вики SERVO_TILT для помощи.
Также есть информация по настройке трикоптера на странице MOTOLAB.

### Всё началось с темы DShot (ссылка выше): {#it-all-start-with-the-dshot-thread-link-above}

Информация, размещённая здесь, предоставляется на условиях «КАК ЕСТЬ».
Она получена из сообщений на этом форуме (RCGroups/темы Boris' Betaflight, FC, DSHOT и ESC) и из прямой переписки с пользователями.

ИСПОЛЬЗУЙТЕ СЛЕДУЮЩУЮ ИНФОРМАЦИЮ НА СВОЙ РИСК

BETAFLIGHT И DSHOT -

Betaflight может быть не в состоянии поддерживать все таргеты (или конкретные платы) из-за того, что дизайн каждого из них отличается по распиновке DMA. Смотрите ниже, чтобы узнать, что может, а что не может работать.

### Полётные контроллеры, протестированные как поддерживающие DShot на Betaflight 3.1 без модификаций или переназначения: {#flight-controllers-tested-to-support-dshot-on-betaflight-31-without-mods-or-remapping}

- AIORACERF3
- Airbot F3 (SPRACINGF3)
- ALIENFLIGHTF3
- ALIENFLIGHTNGF7
- BETAFLIGHTF3
- BLUEJAYF4
- BrainFPV RE1 (нужна сборка из репозитория BrainFPV)
- Colibri Race v2.0
- Dodo (RMDO)
- Dodo (SPRACINGF3)
- DTFc - сборка #389 - работает на стенде
- DTFC (DOGE)
- FLIP32F4
- FURY F3
- FURY F4
- HGLRC AIO F3 v3 (SPRACINGF3)
- IMPULSERCF3
- KISSFC
  Примечание от sskaug: KISS FC используют резистор для подтягивания сигнала газа к высокому уровню (pull-up). Поэтому он довольно чувствителен к ёмкости на сигнале ESC.
- LUX_RACE
- LUXV2_RACE
- MRM Mantis F3 (SPRACINGF3) - DShot300
- OMNIBUS (А как насчёт Omnibus F4? F3 и F4 — это одно и то же с разным процессором?)
- OMNIBUSPRO (Blheli Configurator зависает при чтении в 3.1, сбой прошивки в 3.01)
- RACEBASE FC
- REVO (и клоны)
- Rotorgeeks RG SSD
- SIRINFPV
- SOULF4 - (SOULF4) - работает с REVO.hex
- SPRacingF3 (Acro/Deluxe)
- SPRacingF3NEO - Полная аппаратная поддержка на всех стандартных выходах моторов - протестировано разработчиком платы.
- YuPi F4
- X-Racer V2.1 (SPRACINGF3)
- X-Racer F303 (X_RACERSPI) -

### Таргеты FC, которые работают с DShot, но требуют аппаратных модификаций и переназначения контактов командой Resource: {#fc-targets-that-work-with-dshot-but-require-hardware-mods-and-re-mapping-pins-with-the-resource-command}

Комментарий Boris:
У меня было много запросов по MOTOLAB (и другим FC), но у него DMA доступен не на всех моторах. Возможно, мы назначим один из моторов на контакт PPM, чтобы вы могли его перепаять. Не здорово, но лучше, чем ничего, я полагаю?

##### Общие инструкции по переназначению контактов: {#general-instructions-for-re-mapping-pins}

1- Все FC, которым требуется использовать входной контакт PPM FC как выход мотора, поэтому НЕ МОГУТ использовать приёмник PPM. Любой из последовательных RX, использующих UART, работает. Настройте Serial RX как обычно, как требуется для платы FC.
2- Проверьте ниже контакты платы FC, чтобы узнать, какие контакты STM32 нужно переназначить. Хорошая идея — сначала ввести в CLI:

```
resource
resource list
```

и скопировать/вставить их в текстовый файл и сохранить для справки о назначениях контактов по умолчанию.
3- На вкладке config выберите OneShot (42 или 125). Нажмите Save. Оставьте этот выбор, пока контакты не будут переназначены.
4- В CLI введите (x = номер мотора, yyy = номер контакта STM32):

```
resource ppm none
resource motor x yyy
save
```

5- Теперь выберите нужный вам протокол DSHOT.

См.: [команда CLI resource](/docs/wiki/guides/current/Resource-remapping)

##### ALIENFLIGHTF4 {#alienflightf4}

Переместите провод мотора 2 на пад PPM в нижней части платы. Вы также можете напрямую соединить пад сигнала мотора 2 с падом PPM. Доступны обновлённые дизайны плат с добавленной внизу перемычкой DSHOT, которая выполняет это соединение. В этом случае вы можете оставить мотор 2 припаянным к выходу #2. Примечание: приёмник PPM в этой конфигурации использоваться не может.
Если у вашего контроллера есть слот SDCard (V2.0), вам также нужно дополнительно использовать следующую команду, чтобы мотор 4 заработал с DSHOT: `set sdcard_dma=off `.
Введите следующие команды в окно CLI, чтобы переназначить выход:

```
resource ppm none
resource motor 2 A08
save
```

##### MOTOLAB - (MotoF3, Cyclone & Tempest) {#motolab---motof3-cyclone--tempest}

Переместите мотор 1 с контакта разъёма Output #1 на контакт разъёма входа PPM.
[См. плату MOTOLAB для деталей подключения ](/docs/wiki/boards/legacy/MOTOLAB)
Следуйте вышесказанному и переназначьте тип выхода в CLI:

```
resource ppm none
resource motor 1 A07
save
```

Другую информацию о переназначении см. на странице вики [MOTOLAB](/docs/wiki/boards/legacy/MOTOLAB).

##### PIKOBLX - Переназначьте мотор 1 на контакт PPM (так же, как MotoLab). Припаяйте сигнал мотора 1 к паду PPM, оставив перемычку SBUS «замкнутой». {#pikoblx---re-map-motor-1-to-the-ppm-pin-same-as-motolab-solder-motor-1-signal-to-the-ppm-pad-leaving-the-sbus-jumper-shorted}

Чтобы можно было использовать контакт LED, переназначьте мотор 4 на выход сигнала мотора 5 a01, к которому также нужно припаяться соответствующим образом.

Примечание: RX должен использовать SBUS, поскольку контакт PPM теперь переназначен на мотор 1.

Ссылка на подробности модификации: https://www.rcgroups.com/forums/showpost.php?p=36608148&postcount=43149
Следуйте вышесказанному и переназначьте тип выхода в CLI:

```
resource ppm none
resource motor 1 A07
save
```

Начиная с BetaFlight 3.3 аппаратный режим или переназначение больше не нужны.

##### SPRACINGF3EVO - Нужно переместить MOTOR 4 на новое назначение контакта (CLI = resource MOTOR 4 A06). Затем припаяйте ESC для мотора #4 к выходу мотора #5, это исправляет конфликт DMA с выходами моторов 2 и 4. {#spracingf3evo---must-move-motor-4-to-new-pin-assignment-cli--resource-motor-4-a06-then-solder-esc-for-motor-4-to-motor-output-5-fixes-dma-conflict-with-motor-outputs-2-and-4}

Следуйте вышесказанному и переназначьте тип выхода в CLI:

```
resource ppm none
resource motor 1 A06
save
```

Также, похоже, есть конфликт DMA с логированием BB. [см. issue Github #2162](https://github.com/betaflight/betaflight/issues/2162), решение, похоже, в отключении DMA логирования BB в CLI:
`set sdcard_dma = OFF  `
Примечание: DMA SD-карты по умолчанию установлен в OFF на 3.1.6+

Начиная с Betaflight 3.3.x с включённым DMA burst на чипах F3 у нас есть ещё один конфликт DMA с ledstrip, если включён dshot.
Переместите ledstrip на выход мотора #8, затем введите следующее в CLI, чтобы переназначить выход ledstrip:

```
resource ppm none
resource motor 1 B01
save
```

##### SPRACINGF3MINI - Переместите мотор #4 на контакт PPM. Затем используйте команду resource, чтобы отключить PPM и назначить выход мотора 4 на B04. {#spracingf3mini---move-motor-4-to-the-ppm-pin-then-use-resource-command-to-disable-ppm-and-map-motor-4-output-to-b04}

Следуйте вышесказанному и переназначьте тип выхода в CLI:

```
resource ppm none
resource motor 1 B04
save
```

Ограничение: BlackBox на внутренней SDCard работает с MultiShot, но не с DShot.

##### KOMBINI V1 - Переместите мотор #1 с контакта разъёма Output #1 на контакт разъёма входа PPM. {#kombini-v1---move-motor-1-from-output-1-header-pin-to-the-ppm-input-header-pin}

Следуйте вышесказанному и переназначьте тип выхода в CLI:

```
resource ppm none
resource motor 1 A07
save
```

Ограничение: функциональность LED с DShot не разрешена.
Видео о том, как заставить этот FC работать: https://www.rcgroups.com/forums/showpost.php?p=36269451&postcount=1966

Начиная с BetaFlight 3.3 аппаратный режим или переназначение больше не нужны. LED-лента также будет работать.

##### AIORACERF3 {#aioracerf3}

Переместите MOTOR 2 на новое назначение контакта, поскольку у него конфликт DMA с MOTOR 1:

Подключите ESC для мотора 2 к контакту 'LED' на плате.
Затем переназначьте выход мотора 2: введите в CLI:

```
resource motor 1 A08
save
```

Новое назначение для мотора 2 конфликтует с `LED_STRIP` и `TRANSPONDER`, поэтому обязательно отключите эти две функции в configurator.

##### EMAX FEMTO F3 {#emax-femto-f3}

Мотор 4 нужно переместить на пад LED на нижней стороне fc.

`LED_STRIP` нужно отключить, после чего мотор 4 переназначается на этот пад.

```
resource LED_STRIP none
resource motor 4 A08
save
```

Daryoon добился, чтобы и выходы DShot, и LED Strip работали одновременно:

Подключите мотор 4 к паду PPM и введите следующее в CLI.
`resource ppm none  `
`resource motor 4 A15 `
`save  `

Подробности см. в Github Issue #2282 [Emax Femto (SPRACING F3EVO) - DSHOT 600 Motor 4 not spinning BF 3.1](https://github.com/betaflight/betaflight/issues/2282).

##### BeeRotor F4 - (для использования с гексакоптером) Мотор 6 нужно переместить на контакт LED на разъёме 'SC'. {#beerotor-f4---for-use-with-a-hexacopter-motor-6-needs-to-be-moved-to-the-led-pin-on-the-sc-connector}

`LED_STRIP` нужно отключить, после чего мотор 6 переназначается на этот контакт:
`feature -LED_STRIP`
`resource motor 6 B08`
`save`

##### AIR32 - [инструкции](/docs/wiki/boards/legacy/AIR32#faq-and-known-issues) {#air32---instructions}

#### Таргеты FC, о которых сообщается, что они НЕ работают {#fc-target-reported-not-working}

- SPARKY2 - Oz сообщает: я попробовал DS600, и вращаются только моторы 2 и 4, 1 и 3 не вращаются; предполагаю, у выходов моторов 1 и 3 нет dma, или что?

#### Таргеты FC с добавленным кодом DSHOT, но нуждающиеся в тестировании: {#fc-targets-with-dshot-code-added-but-in-need-of-testing}

- Все остальные таргеты, не перечисленные выше.

### ESC, поддерживающие DShot: {#escs-supporting-dshot}

#### BLHeli_32 {#blheli_32}

Анонсировано 3 апреля 2017:
https://www.rcgroups.com/forums/showthread.php?2864611-BLHeli_32-Power-to-perform#post37240208

#### KISS 24 {#kiss-24}

https://www.rcgroups.com/forums/showthread.php?2555162-KISS-ESC-24A-Race-Edition-Flyduino-32bit-ESC

- 150, 300, 600, 900, 1200. Код ESC см. в теме DShot (ссылка выше).
  Звуковые коды ESC KISS24:
- 1 писк/секунду = слишком много ошибок dshot (более 10 % плохих), но он не разармируется, просто сообщает
- 2 писка/секунду = нет допустимого сигнала в течение последней 1/3 секунды, он разармировался и остановил мотор (failsafe ESC)
- 3 писка/секунду = не смог запустить мотор или мотор остановился, потому что был заблокирован

- ПРИМЕЧАНИЕ: Похоже, есть проблема с прошивкой KISS24 при более высоких частотах цикла.
  Rossbow сообщает: мы проводили некоторые тесты ESC Kiss 24a на BF, и похоже, что они не будут безопасно работать на 4 или 8 кГц с DShot.
  Если хотите проверить, снимите пропеллеры, армируйте квад в режиме air mode и просто дайте ему работать на холостом ходу на стенде.
  На 8 кГц мы видим от 1 до 6 минут до того, как ESC начинают отключаться; похоже, они могут получать слишком много ошибок crc на 8 кГц.
  На 1 и 2 кГц мы получаем 15 минут и более. Так что будьте предупреждены: на 8 кГц вы, скорее всего, получите dead duck.
  Я тестировал 1.08a, 1.08f и 110b RC7 — всё с той же проблемой. Oneshot 42 и 125 в порядке.
  Кстати, это не связано с Betaflight; похоже, причина, по которой Kiss FC работает с ESC 24a, в том, что он работает только на 1 кГц с прошивкой Kiss и до 4 кГц на Betaflight. Чем выше вы поднимаетесь в кГц, тем короче время до того, как ESC начинают отключаться.
  Так что Kiss FC на прошивке BF может не показывать проблему, потому что в холодную погоду полёты короткие, а на 4 кГц вы можете получить полный полёт 2–2,5 минуты без проблем.
  Мой совет по использованию этих ESC 24a на BF — либо запускать oneshot42, либо не более 2 кГц на DShot. Это не гарантия, но лучшее решение, пока не будет найдено постоянное исправление. Аппаратное обеспечение Kiss более чем способно работать на 8+ кГц, так что я бы сказал, что это просто проблема прошивки ESC.
  juuuut: Не спешите, я над этим работаю. Я поговорил с Boris, и у меня здесь есть конфигурация 8k, где я могу это воспроизвести. Похоже, это какое-то неправильное поведение watchdog в некоторых ситуациях с газом. Но думаю, скоро у меня будет новая версия, которая это исправит!
  с уважением, Felix
  Альфа-исправление: https://www.rcgroups.com/forums/showpost.php?p=37048819&postcount=3510

#### BLheli-S: {#blheli-s}

DSHOT на ESC BLHELI_S поддерживается начиная с v16.43 и официально поддерживается в v16.5 и выше.
Более старые ESC с процессором BB1, вероятно, будут поддерживать только DShot150 и 300.
Вот почему: https://www.rcgroups.com/forums/showpost.php?p=36025232&postcount=376
Теперь обнаружено, что все ESC BLHeli_S будут работать на DSHOT150, 300 и 600, если используется процессор BB2 и удалена любая фильтрация входного сигнала. Подробности об удалении конденсатора фильтра см. в списке ниже.
[Осциллограммы DSHOT](https://www.rcgroups.com/forums/showpost.php?p=36490579&postcount=2631) до и после типичного RC-фильтра.

BLHeli_S Rev16.6 опубликован на github (10 января 2017 г.).
[Скачать прошивку с Github здесь](https://github.com/bitdump/BLHeli). Проверьте последнюю прошивку ESC в BLHeli Github, а также в BLHeli Suite и документах.

О том, какой HEX использовать, см. [BLHeli_S Knowledge Base](https://github.com/blheli-configurator/blheli-configurator/wiki/BLHeli_S-Firmware-Knowledge-Base).

Примечание: у многих из этих ESC есть RC-фильтр на линии входного сигнала управления. Конденсатор этого RC-фильтра необходимо удалить, чтобы использовать DShot, согласно списку ниже. Рекомендуется удалять конденсатор с любого ESC, даже если DShot, кажется, работает. Все другие протоколы будут работать и без этого конденсатора фильтра.
Многие ESC теперь выпускаются и поставляются без конденсатора фильтра сигнала, но лучше проверить самому, чтобы убедиться, что конденсатор не установлен.

Сообщение о тестировании DShot до и после добавления больших конденсаторов с низким ESR в систему питания:
https://www.rcgroups.com/forums/showpost.php?p=36713066&postcount=3133
https://www.rcgroups.com/forums/showpost.php?p=36718584&postcount=3144
https://www.rcgroups.com/forums/showpost.php?p=36720323&postcount=3157

#### Обзор от Cheredanine: {#an-over-view-from-cheredanine}

Народ, есть разные люди, публикующие вещи, которые явно не понимают или не читали вики. Так что давайте проясним:

Min и max throttle
D shot их не использует. «Я изменил min throttle» — ну, это мило, но бессмысленно

##### Калибровка {#calibration}

Вам не нужно её делать, она ничего не меняет для dshot; калибровка — это калибровка длины импульса PWM, dshot — последовательный протокол, а не PWM, не тратьте время

И самое важное —

##### Конденсаторы включены или выключены, и вики {#caps-on-or-off-and-the-wiki}

Конденсаторы на линии сигнала сглаживают сигнал, убирая дрожание. DShot — это быстрое изменение сигнала, оно выглядит как дрожание; чем быстрее сигнал, тем больше вероятность, что конденсаторы его сгладят, уничтожив сигнал. Поскольку dshot — 16-битный, некоторые значения сигнала выглядят больше похожими на дрожание, чем другие. На сигнал также влияют другие факторы, помимо конденсаторов.

Так что удаление конденсаторов делает работу dshot более вероятной, НО записи в вики не чёрно-белые, это запись того, что люди утверждали, что работает; ваш квад с теми же ESC может вести себя иначе. (У меня 2 квада с абсолютно одинаковыми ESC: один нормально работает до dshot300 с конденсаторами, другому нужны конденсаторы снятыми вообще для любого dshot)

##### Что если моего ESC нет в списке или картинка не совпадает? {#what-if-the-esc-i-have-is-not-listed-or-the-picture-does-not-match}

Тогда вы — экспериментальный тестировщик для этого ESC. Вот ссылка на общие инструкции о том, как найти вход сигнала и конденсатор на любом ESC BLHeli:
https://www.rcgroups.com/forums/showpost.php?p=36216745&postcount=1645
Ещё одно сообщение о поиске конденсатора фильтра сигнала:
https://www.rcgroups.com/forums/showpost.php?p=36897835&postcount=3488

##### С конденсаторами снятыми моторы плавные со вкладки motor, но на стиках дрожание {#with-caps-off-motors-are-smooth-from-the-motor-tab-but-i-get-jitter-on-sticks}

Тогда с dshot всё в порядке: когда вы используете стики, радио, приёмник, проводка к приёмнику, гироскоп, физические компоненты квада и PID-циклы — всё объединяется, что-то где-то заставляет полётный контроллер командовать теми трясками, которые вы видите. Исправьте проблему и перестаньте беспокоиться о dshot

##### Будет ли dshot работать с этими esc ...... {#will-dshot-work-with-these-escs-}

DShot будет работать на esc blheli_s (и, конечно, kiss, но теперь для kiss есть отдельная тема), если esc прошиты версией blheli_s, которая его поддерживает, и конденсаторы не мешают сигналу. Процессоры Bb1 не выдадут более высокие скорости, но bb2 выдаст до dshot600. Только потому, что esc явно не написано в документации — dshot появился после многих blheli_s esc — или потому что он 4 в 1, 2 в 1 или 0.5 в 1, ну, возможно, не последнее; но если это blheli_s bb2, убедитесь, что конденсаторы удалены с линии сигнала, и он будет работать на dshot

Так что если хотите запустить dshot — СНИМАЙТЕ КОНДЕНСАТОРЫ (производители начинают поставлять без конденсаторов)
Если не снимете и у вас будут проблемы, то что ж?

#### Протестированные ESC BLheli: {#tested-blheli-escs}

**Примечание: есть ESC, которые абсолютно одинаковы, но продаются под разными именами.
Полезно проверить картинки в ссылках по удалению конденсатора и сравнить с ESC в вашей руке.**

- Aikon 20A/Spedix 20A
  Удаление конденсатора для обоих: https://www.rcgroups.com/forums/showpost.php?p=36182572&postcount=1319
- Aikon SEFM v2 30A - (C-H-25)
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36214609&postcount=1614
- Aikon SEFM v1 30A - (C-H-15)
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36213821&postcount=1611
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36214609&postcount=1614
- AIKON SEFM 20A - с удалённым конденсатором
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36214609&postcount=1614
- Armattan 20A и 30A - у 2v1 нужно удалить конденсатор, v2 (сейчас поставляется Armattan) работают без модификации
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36416316&postcount=2432
- BeeRotor BLS20A - с удалённым конденсатором
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36217144&postcount=1654
- BumpBee_S - с удалённым конденсатором
  Удаление конденсатора: https://nathan.vertile.com/blog/2016/11/14/flash-blheli_s-with-dshot/#flashing
- Cicada BB2 10A -
- Cicada v1 20A -
- Cicada v2 20A -
- Cicada v1 30A -
- Cicada v2 30A - с удалённым конденсатором
  Удаление конденсатора: https://www.electricwingman.com/guides/building-fpv-racing-quadcopter.aspx
- Cicada 4n1 20a V2 - с удалёнными конденсаторами
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36286446&postcount=2036
- Cicada 35Ax4 35A - с удалёнными конденсаторами
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36384215&postcount=2337
- Cobra CP30A ESC 30A BLheli_S -
- DALRC BS25A 16.5 - с удалённым конденсатором
  Удаление конденсатора: https://www.rcgroups.com/forums/showthread.php?t=2777858#post36223562
  https://www.rcgroups.com/forums/showthread.php?t=2777858
- DYS XS20 v1.x
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36297135&postcount=2068
- DYS XS20A v2 или XSC20A
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36253268&postcount=1878
- DYS XS30A - с удалённым конденсатором
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36133930&postcount=836
  https://www.rcgroups.com/forums/showpost.php?p=36245544&postcount=1848
- DYS XSD20A | XSD30A - анонс нового продукта:
  https://www.rcgroups.com/forums/showthread.php?t=2784634#post36278564
- Emax Lightning S 35A -
- Flycolor Raptor BLS-02 -
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=37070719&postcount=10
- FVT Littlebee 20A-S
- FVT LittleBee-Spring 20Ax4 - заявлен DShot, но неизвестно
  Тема: https://www.rcgroups.com/forums/showthread.php?2800280-Favourite-FVT-LittleBee-Spring-20Ax4-4-in-1-Blheli_S-ESC-w-built-in-5V-12V-BEC
- LB30a 4 in 1 spring edition - работает с dshot600 «из коробки».
- LittleBee_S 20A (A-H-15)-
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36181966&postcount=40934
- Littlebee_S 30A
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36230015&postcount=1745
- Lumenier 30A
- Maverick 24A - анонс нового продукта:
  https://www.rcgroups.com/forums/showthread.php?2795245-Fully-compatible-with-DShot-New-upgraded-32-bit-Maverick-24A-ESC#post36408093
- MRM ZEUS-S 20A - с УДАЛЁННЫМ конденсатором (см. удаление конденсатора FVT littlebee-s 20a)
- Multistar BLHeli_S 20A - поставляется без конденсатора фильтра сигнала
- Multistar BLHeli_S 30A -
- Racerstar v2 6a -
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36268041&postcount=1961
- Racerstar v1 20A -
- Racerstar v1 30A -
- Racerstar v2 30a -
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36209787&postcount=1569
- Racerstar v2 12A -
- Racerstar v2 20A -
- Racerstar 25a -
- Racerstar v2 35A -
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36654973&postcount=3006
- Racerstar MS15A -
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36426101&postcount=336
- Racerstar MS25A - (A_H_20) - нужно удалить конденсатор сигнала, тот же конденсатор, что у Racerstar MS35A
- Racerstar MS35A -
  Удаление конденсатора с осциллограммами до и после: https://www.rcgroups.com/forums/showpost.php?p=36588994&postcount=2834
- Racerstar 4in1 20A V1 - нужно удалить конденсатор(ы) сигнала.
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36550495&postcount=178
- Racerstar RS20Ax4 V2 Blheli_S 20A 2-4S 4 in 1 ESC -
  Ссылка: https://www.rcgroups.com/forums/showthread.php?t=2782732#post36254434
  Удаление конденсатора:https://www.rcgroups.com/forums/showpost.php?p=36654973&postcount=3006
- Racerstar RS20A v2 - с удалённым конденсатором
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36503849&postcount=2672
- Racerstar RS30A LiteS - с удалённым конденсатором.
  Удаление конденсатора: https://www.rcgroups.com/forums/showthread.php?2690769-Racerstar-Blheli_S-ESCs-%28v2-just-released%29-10-for-20a-12-for-30a-30-4in1-20a/page38
- Racerstar RS30Ax4 v2 (4in1) -
  Дополнительная информация: https://www.rcgroups.com/forums/showthread.php?2790572-DShot-bench-test-super-smooth-motor-spining-at-1011-REVO-and-Racerstar-BLHeli_S
- Schubkraft 35A 4in1 (SCHUBKRAFT X4 BB21, 45A Burst) V2 - работает «из коробки»
- Spedix ES 20 lite - с удалённым конденсатором
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36203466&postcount=1509
- Spedix 25a - с удалённым конденсатором сигнала
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36324412&postcount=2157
- Spedix ES30 HV 16.43 - с удалённым конденсатором сигнала
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36205800&postcount=1527
- TBS 25 - с удалённым конденсатором
  Удаление конденсатора: https://www.rcgroups.com/forums/showpost.php?p=36209076&postcount=1548
- Xrotor mini 30A BL_S - нужно удалить конденсатор сигнала
- XRotor Micro BLHeli-S 30A - нужно удалить конденсатор сигнала
- ZTW polaris 30A (A_H_20 16.42) -

#### Способы удаления конденсатора: {#cap-removal-methods}

**Осторожно — при неправильном выполнении можно сделать ESC непригодным и получить возможность сжечь ESC при подаче питания.**

- Способ 1. Кусачки — использовал, когда достаточно места: просто откусил конденсатор пополам, затем откусил каждый конец с платы
- Способ 2. Модельный нож — используется, когда другие компоненты слишком близко для кусачек, например ESC tbs: ведите лезвие так, чтобы оно скользило по поверхности платы и в направлении от других компонентов, и приложите усилие, срезая конденсатор с esc
- Способ 3. Паяльник — нагрейте оба конца конденсатора паяльником с припоем. Затем смахните конденсатор с падов кончиком паяльника. Будьте осторожны, чтобы НЕ отпаять другие детали, и осмотрите плату с хорошей лупой на предмет брызг припоя.
- Видео BeeRotor BS20A - http://scontent.cdninstagram.com/t50.2886-16/15378420_376830535984172_2316137375807307776_n.mp4

#### Компоненты, которые пробовали и которые сейчас не работают: {#components-tried-and-are-not-currently-working}

Нет информации

#### Компоненты, которые, вероятно, НИКОГДА не будут работать: {#components-that-will-not-likely-ever-work}

- Naze32 и клоны
- Все FC с процессором STM32F1
- Все ESC, которые не могут работать с прошивкой BLHeli_S (кроме KISS24A)
