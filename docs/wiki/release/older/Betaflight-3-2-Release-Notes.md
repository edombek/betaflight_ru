---
sidebar_position: 11
sidebar_label: Заметки о выпуске 3.2
---

# Заметки о выпуске 3.2 {#32-release-notes}

ВАЖНОЕ ОБЪЯВЛЕНИЕ

## Betaflight v3.2 — последняя версия с поддержкой полётных контроллеров на STM32F1. Начиная с v3.3 поддержка этих полётных контроллеров больше не предоставляется; это касается NAZE, CC3D (оригинальный), ALIENFLIGHTF1 и MICROSCISKY и их клонов. {#betaflight-v32-will-be-the-last-version-to-include-stm32f1-based-flight-controllers-from-v33-onwards-support-for-those-flight-controllers-will-no-longer-be-provided-this-includes-the-naze-cc3d-original-alienflightf1-and-microscisky-and-their-clones}

Если у вас есть вопросы или сомнения, напишите в [тему Boris' BetaFlight](http://www.rcgroups.com/forums/showthread.php?t=2464844). Объявляем заранее, чтобы было достаточно времени подготовиться. v3.2 выйдет в октябре, а v3.3 — только в следующем году.

Кое-какую информацию можно посмотреть здесь: https://github.com/betaflight/betaflight/projects/2, но она выглядит неполной.

От Boris (30 июня 2017 г.):
Итак, релиз-кандидат уже на подходе.
В основном множество фундаментальных изменений. Немногие из них затронут пользователя, но есть и довольно много новых функций.
Главной претензией к Betaflight были слишком частые обновления в прошлом. Поэтому мы это замедлили. Отсутствие давления из-за быстрых релизов даёт время подумать и исследовать новое.

Актуальные файлы V3.2 здесь: https://ci.betaflight.tech/job/Betaflight/lastSuccessfulBuild/artifact/obj/

### Примечание: обсуждая эту версию на форумах (тема Boris' BetaFlight) {#note-when-discussing-this-version-in-the-forums-boris-betaflight-thread}
## Указывайте: версию и номер сборки. {#please-state-version-and-build-number}

### При возникновении проблемы проверьте [ISSUES](https://github.com/betaflight/betaflight/issues): возможно, она уже описана и есть обходной путь. {#if-having-a-problem-check-issues-to-see-if-it-have-been-reported-and-a-possible-work-around}

### От Boris: {#from-boris}
Привет, ребята. Надеюсь, у всех всё хорошо.

Наконец у нас есть релиз-кандидат по графику, как и обещали!
https://github.com/betaflight/betaflight/releases

## Betaflight 3.2.1 {#betaflight-321}
### Обслуживающий выпуск {#maintenance-release}
Пожалуйста, прочитайте инструкции по обновлению.

Этот выпуск содержит только исправления ошибок и изменения таргетов. Полный список новых функций см. в 3.2.0.
### Исправления: {#fixes}

- Конфигурация не сбрасывается к значениям по умолчанию после обновления, а вместо этого повреждается (#4280);
- Не работает совместное использование порта MavLink с MSP (#4287);
- Телеметрия CRSF зависает при отключённом ACC (#4279);
- Неверное назначение таймера для PA14 (#4297);
- ESC GD32F350x6 не поддерживаются интерфейсом 4-way (#4329).
- При подключении батареи ESC инициализируются дважды подряд (#4322);
- Меню управления камерой перекрывается страницей статистики OSD, если управление камерой вызывается со страницы статистики (#4293);
- Неверные цвета диапазонов VTX для LED_STRIP (#4362);
- DShot beacon звучит, когда пищалка выключается (#4360);
- Информация об ESC DShot в CLI несогласована (#4308);
- Неверный тайминг DShot1200 на F4 и F7 (#4367);
- Команды стиком для управления камерой не повторяются при удержании стика (#4368);
- DShot на F7 не работает (#4165);
- Переключение Wi-Fi на RunCam Split выключает его в полёте (#4369);
- В некоторых случаях имена флагов армирования не используются в CLI, даже если они вкомпилированы (#4370).

### Обновления таргетов: {#target-updates}

- KIWIF4V2 / PLUMF4: пин LED_STRIP возвращён на VTX.DTA (#4285);
- Новый таргет: XRACERF4 (#4255).
- ALIENFLIGHT: исправлена проблема нестабильного определения оборудования (#4300).
- BEEBRAIN_V2: разделён на V2D и V2F (#4318).

## Выпуск Betaflight 3.2.0 {#betaflight-320-release}

### Новое: {#new}

- Полная поддержка F7 (@sambas @blckmn )
- Поддержка симулятора [SITL](http://ardupilot.org/dev/docs/sitl-simulator-software-in-the-loop.html) (@cs8425)
- Перекрестие добавлено в CMS (@lostcontrol)
- Улучшена обработка накопления ITerm для трикоптера (@martinbudden)
- Добавлена поддержка SP RACING F3 OSD/PDB (@hydra)
- Добавлена команда horizon_tilt_effect (@ethomas997)
- Повышена эффективность планировщика (@lilcw)
- Увеличено разрешение выхода моторов (@borisbstyle)
- Повышена точность таймеров PWM (@blckmn)
- Добавлен новый протокол моторов Proshot1000 (@TonyBazz)
- Улучшена архитектура конфигурации (реализация PG @martinbudden , @ledvinap)
- Улучшения OSD
- Поддержка новых таргетов
- Добавлен автоматический notch-фильтр на основе частоты шума (@rav-rav , @martinbudden)
- Исправлено и включено отключение сглаживания RC в режимах выравнивания
- Переворот лежащего вверх дном квада на земле (режим anti-turtle) (@brycedjohnson)
- Хранение blackbox стало компактнее. Это позволяет записывать с более высокой частотой и/или более длинные логи во flash-память (@martinbudden)
- Управление камерой
- Индикатор частоты на LED, совместимый с TBS
- индикация причины отказа в армировании через пищалку / OSD / CLI;
- Добавлен лимит Iterm для предотвращения сильного накопления

### Проблемы {#issues}
- Поддержка F7 довольно ранняя, и dshot сейчас сломан. Разработчики знают об этом и разбираются.
См. https://github.com/betaflight/betaflight/issues/4129

- Многие функции отключены для NAZE и других плат F1. BLHeli Pass-through — одна из отключённых. Была сделана пользовательская сборка, где убраны магнитометр и барометр и включён Pass-through. Возможно, так и будет выглядеть финальный код 3.2.0. См. этот пост про код для NAZE:
https://www.rcgroups.com/forums/showpost.php?p=38309374&postcount=51892

### Экспериментальное — используйте с осторожностью {#experimental---use-with-caution}

- Добавлены экспериментальные обнаружение и восстановление после краша (@martinbudden)
- Добавлены экспериментальные варианты разгона CPU для F4

### Исправления: {#fixes-1}

- Исправлено переполнение последовательного GPS (@mikeller)
- Исправлена дестабилизация на полном газу при отключённом Airmode
- Меньше вероятность раскрутки по рысканию с лимитом Iterm

### Известные проблемы: {#known-issues}
- После обновления с предыдущей версии прошивки конфигурация сбрасывается некорректно и, вероятно, повреждается. Чтобы это исправить, всегда делайте резервную копию CLI перед обновлением, затем после обновления выполняйте «Reset to defaults» / сброс CLI к значениям по умолчанию и восстанавливайте из копии ([#4280](https://github.com/betaflight/betaflight/pull/4280));
- Совместное использование порта MavLink с MSP не работает ([#4287](https://github.com/betaflight/betaflight/pull/4287));
- Меню управления камерой перекрывается страницей статистики OSD, если управление камерой вызывается со страницы статистики ([#4293](https://github.com/betaflight/betaflight/pull/4293));
- При подключении батареи ESC инициализируются дважды подряд (то есть звуки инициализации звучат дважды) ([#4257](https://github.com/betaflight/betaflight/issues/4257)).

### Изменения RC2: {#rc2-changes}
- Исправление новых делителей blackbox
- Улучшено масштабирование ACC в некоторых случаях

### Изменения RC3 {#rc3-changes}
- MATEKF405: включена привязка Spektrum follow me
- Исправление p_denom blackbox
- Экономия ROM
- Добавлена отсутствовавшая боковая полоса AHI в CLI
- Проверка notch 0 при инициализации фильтра
- переработка сопоставления пинов и таймеров
- Исправлена пищалка на alienwhoop v2.0
- Исправление телеметрии Spektrum для ёмкости полётной батареи
- Исправлено отображение Acc для некоторых гироскопов в configurator

### Изменения RC4 {#rc4-changes}
- Добавлен экспериментальный Slew-фильтр
- Исправлено зависание MSP при смене фильтра D-составляющей
- Улучшено логирование отладки гироскопа
- Проверка функций, когда они не поддерживаются
- Экспериментальная обработка переполнения рыскания
- Добавлено предупреждение OSD о неполной батарее
- Исправлены настройки CLI для таймеров OSD
- Добавлен лимит Iterm для предотвращения сильного накопления
- Сброс iterm после краша для обнаружения крашей

### Ошибки RC4 (подробности см. в Issues и Pull requests на GitHub) {#rc4-bugs-see-the-issues-and-pull-requests-in-github-for-details}
- отладка гироскопа и notch не работает. В анализаторе не отображаются данные. Исправлено в сборке #179.
- различные [проблемы](https://github.com/betaflight/betaflight/issues/4001) с DSHOT1200
- Таргет NAZE не может писать данные в Black Box
- Писки калибровки гироскопа [issue 4107](https://github.com/betaflight/betaflight/issues/4107)
- фактически setpoint weight вёл себя так, будто он равен нулю (что бы вы ни задавали), если переход setpoint был на значении по умолчанию 1.0. Исправлено в RC5.

### Изменения RC5 {#rc5-changes}
- Значение setpoint weight по умолчанию изменено на 0. Это должно дать поведение в полёте, идентичное предыдущим RC 3.2, если пользователь оставлял relax ratio по умолчанию 1, поскольку relax ratio 1 в тех RC отключал setpoint weight. В RC5 это исправлено, так что D weight активен даже при relax = 1. Пользователям, желающим поведение D weight как в 3.1, следует задать weight 0.6.
- Удалён экспериментальный Slew-фильтр
- Отключены писки при калибровке гироскопа во время загрузки
- Добавлена защита от переполнения для некоторых новых гироскопов (известно, что серия ICMxxx показывает инверсию из-за переполнения выше +/-2000 град/с)
- Добавлена регулировка внутреннего сопротивления для управления камерой
- Показ версии MSP в CLI

### Ошибки RC5 (подробности см. в Issues и Pull requests на GitHub) {#rc5-bugs-see-the-issues-and-pull-requests-in-github-for-details}
- использую полётный контроллер Cl Racing f4, сегодня обновился до 3.2 rc5 и потерял сигнал ppm. Это известная проблема, исправленная в
https://github.com/betaflight/betaflight/pull/4182

### Изменения RC6 {#rc6-changes}
- Отключение small angle во время crashflip
- Исправление микшера для dshot 3D
- Улучшен микшер для режима crashflip
- Исправление CCD для параллельного PWM
- Удалён pidsumlimit из режима crashflip

### Другие функции: {#other-features}

- Привязка Spektrum Satellite для 3.2
Spektrum-Satellite-Bind-for-3.2

- Переконфигурируемый барометр для 3.2
Barometer-Configuration-(3.2)

## Black Box Viewer {#black-box-viewer}
https://github.com/betaflight/blackbox-log-viewer/commits/master

## Инструкции по обновлению - {#instructions-for-upgrading--}

НЕ используйте копирование и вставку команд CLI, поскольку многие из них изменились — и имена, и появились новые.
Используйте последний Configurator для настройки, затем вкладку CLI и задавайте значения вручную.

[Betaflight 3.2 Ultimate Setup Guide](https://www.youtube.com/watch?v=JkggzZySIqs) от Joshua Bardwell

## Новые функции и изменения в работе старых функций {#new-features-and-changes-of-how-old-feature-work}

### Переход с 'tlm_inversion' на 'tlm_inverted' {#switching-from-tlm_inversion-to-tlm_inverted}

С заменой параметра конфигурации `tlm_inversion` на параметр `tlm_inverted` изменились область действия и функция параметра:

- `tlm_inverted` применяется **ко всем** протоколам телеметрии;
- `tlm_inverted = on` означает, что телеметрия ожидается инвертированной **по сравнению с тем, как это принято для выбранного протокола** (то есть при использовании SmartPort `tlm_inverted = off` означает, что полётный контроллер ожидает инвертированный последовательный сигнал телеметрии, поскольку это стандарт для SmartPort).

Это значит, что для всех протоколов при использовании немодифицированного оборудования `tlm_inverted = off` скорее всего будет правильной настройкой.

(Учтите также, что это работает только на платах на F3 / F7 или на платах F4 на портах с переключаемыми внешними инверторами.)

### Динамические фильтры {#dynamic-filters}

TO DO — вписать команды CLI и что они делают.

ПРИМЕЧАНИЕ: платы F1 не тянут динамические фильтры.. нет места, нет мощности для этого.

Текущий путь сигнала в виде ascii-схемы:

gyro -> dynamicNotch -> notch1 -> notch2 -> lpf -> P term
-> motors -> D term -> notchD -> lpfD -> setpointRelax&Weight

Динамический фильтр работает в цикле гироскопа, поэтому частота PID-цикла не важна.
Не запускайте 8k на процессорах F3, используйте на них 4/4. F4 / F7 должны нормально работать на более высокой частоте.

mjbudden написал в теме Boris' про скорость цикла гироскопа/PID и динамические фильтры:
Официальная рекомендация от меня и r.a.v. (мы вдвоём написали этот код) — _не использовать выше 4k/4k на процессорах F3 при динамической фильтрации_. При работе гироскопа на 8k у вас 125 микросекунд в каждом цикле, и этого просто недостаточно для расчётов. Так что PID-цикл всё равно будет работать медленнее 8k. Внешних признаков проблем может и не быть, но в PID-циклах будет дрожание, которое потенциально может вызвать проблемы.

### Восстановление после краша {#crash-recovery}

TO DO — вписать команды CLI и что они делают.

Кратко режим работает так:
1. Краш обнаруживается при превышении `crash_dthreshold` и `crash_gthreshold`.
2. Обнаружив краш, аппарат пытается выровняться, игнорируя вход RC по осям крена и тангажа.
3. Аппарат продолжает пытаться выровняться, пока не истечёт одно из условий:
1. прошло `crash_time` миллисекунд после краша, или
2. угол аппарата меньше `crash_recovery_angle` градусов по обеим осям крена и тангажа, а угловая скорость гироскопа меньше `crash_recovery_rate` градусов в секунду по обеим осям крена и тангажа.
4. Для тестирования восстановление после краша можно включить, включив пищалку (это будет убрано или изменено, если восстановление после краша окажется успешным).

TCHTHSKY написал в теме Boris' —
[Вот код для этого. В нём есть комментарии: ](https://github.com/kc10kevin/betaflight/blob/master/src/main/flight/pid.c)
[А вот запрос на функцию: ](https://github.com/betaflight/betaflight/issues/2731)
[Ещё один, из более раннего в этой теме:](https://www.rcgroups.com/forums/showpost.php?p=37951070&postcount=49982)

#### Важное замечание от mjbudden: {#important-note-from-mjbudden}
Сейчас процедура восстановления после краша не пытается ограничить раскрутку по рысканию — она просто пытается выровнять квад. Когда я писал её, я не предполагал проблемы «раскрутки по рысканию до луны». Сейчас работаю над решением. Текущее обсуждение вопроса см. в PR github.com/betaflight/betaflight/pull/3909 на GitHub. Присоединяйтесь к обсуждению. Также очень приветствуются логи black box «раскруток по рысканию до луны» — они помогут проанализировать и решить проблему.
От Yamaford:
Просто чтобы прояснить для тех, кто может прочитать это неправильно: я не думаю, что ваш код восстановления после краша виноват, поскольку безумная «YSTTM» (Yaw spin to the moon) случается и с включённым, и с отключённым acc или восстановлением после краша, верно?
От mjbudden:
Верно. Раскрутка по рысканию до луны случается и при включённом, и при отключённом восстановлении после краша, и её причина не в коде восстановления.
Есть новый PR, который пытается это исправить, см. [PR 3909](https://github.com/betaflight/betaflight/pull/3909). Если сможете это протестировать и предоставить логи blackbox, это будет очень полезно.

#### Восстановление после краша при активном failsafe {#crash-recovery-while-failsafe-is-active}

Если краш обнаружен, пока аппарат находится в режиме failsafe, он немедленно разarmируется. Это нужно, чтобы предотвратить повреждения или травмы, если аппарат ударится об объект или землю во время события failsafe (то есть потери сигнала RX). Это также должно разarmировать аппарат после того, как failsafe LANDING посадил его на землю.

Как только условие failsafe снимается (то есть сигнал RX восстановлен минимум на 30 секунд), аппарат снова готов к армированию.

### «Режим переворота после краша» (раньше назывался Turtle Mode) {#flip-after-crash-mode-was-called-turtle-mode}

TO DO — описать, что это делает, как настроить и какая прошивка ESC это поддерживает.

#### ПРИМЕЧАНИЕ: убедитесь, что прошивка ESC поддерживает команды DSHOT для реверса моторов. НЕ вся последняя прошивка ESC это поддерживает. Уточните у разработчиков прошивки ESC или в документации для ваших ESC. {#note-ensure-the-esc-firmware-supports-dshot-commands-to-reverse-the-motors-not-all-latest-esc-firmware-has-this-support-check-with-the-esc-firmware-developersdocs-for-the-escs-you-are-using}

Описание от brycej:
В текущем виде (на прошлой неделе, примерно 8 августа 2017 г.). Нужно переключить тумблер режима, а затем заarmироваться. Стики газа и рыскания ничего не делают. Тангаж и крен управляют тем, какие пропеллеры вращаются, в зависимости от отклонения стика. При центрированных тангаже и крене пропеллеры не двигаются.
Хорошенько прикиньте, с какой стороны пропеллеры свободны, и попробуйте перевернуть. Если не переворачивается, попробуйте другой тангаж или крен. Не зажимайте стик и не бросайте, если аппарат застрял. За довольно много тестов я не сжёг ни одного ESC, но кто-нибудь обязательно умудрится при некотором старании....
Разarmируйтесь после переворота. Отключите режим flipaftercrash и заarmируйтесь заново, чтобы улететь.
Другие советы: хорошо помогало вытаскивать меня с деревьев.

Сначала попробуйте на столе без пропеллеров. У 16.63 от официального blheli есть некоторые проблемы с реверсом всех моторов, потому что она чуть строже, чем 16.67 из неофициального форка blheli. В более новых версиях betaflight есть исправления, которые помогают.
Также попробуйте на короткой траве в прямой видимости, чтобы видеть, как это работает...
Сломанные пропеллеры не починит и вас не спасёт, а в высокой траве не сработает, так что помогает не всегда.

В RC 4 и ниже микшер был инвертирован, и все 4 пропеллера вращались в реверсе. Это тоже работает, но на земле получается грязнее и требует некоторой сноровки.

### Настройка прыжка по рысканию {#yaw-jump-tuning}
Пост от ctzsnooze:
Прыжок вверх при резкой остановке или реверсе сильной раскрутки по рысканию происходит потому, что два мотора должны включиться на полную, чтобы создать максимальный момент рыскания. Это как дать 50 % газа.
acc_limit_yaw задерживает скорость, с которой может накапливаться рыскание, но не максимальную величину, так что, как вы и говорите, он вроде как задерживает начало прыжка, но если нужна большая коррекция, он всё равно прыгнет с той же скоростью. Как вы и говорите, замедление нарастания движений рыскания с помощью меньшего acc_limit_yaw снизит отзывчивость рыскания на отклонения стиков.
pid_sum_yaw косвенно ограничивает максимальную скорость, которую моторы должны будут достичь во время движения рыскания. Это ограничит максимально возможную скорость рыскания и в той же степени снизит скорость набора высоты. В общем, прыжок и рыскание неразрывно связаны. Но при этом должна сохраняться чёткая отзывчивость рыскания на отклонения, не доходящие до предела.
В RC5 есть ряд мер для уменьшения проблем раскрутки по рысканию до луны. С момента перехода на RC5 у меня не было ни одного плохого случая.

Мне также кажется, что реверс вращения пропеллеров уменьшает раскрутку при задевании ворот внешней стороной переднего пропеллера. Это снижает шанс сильной раскрутки и сильного набора высоты после удара о ворота.
Учтите, что если задеть ворота и раскрутиться с большой угловой скоростью, а у вас большой yaw P, два мотора включатся на полную, чтобы противодействовать этой раскрутке, и могут оставаться включёнными некоторое время, прежде чем вы восстановите контроль.
Я настраиваю стики так, чтобы равные отклонения стиков рыскания и крена давали правильный разворот с креном 45 градусов. Поэтому я задаю одинаковые rates для рыскания и крена. Однако поскольку отзывчивость рыскания по своей природе слабее крена, мне приходится использовать довольно большой yaw P, что и вызывает быстрый набор высоты по рысканию после задевания ворот.

### Управление FPV-камерой через OSD {#fpv-camera-control-via-osd}

Посмотрите в теме поддержки и на RCG, требует ли ваша камера особого подхода.
См.: [Управление камерой](/docs/wiki/guides/current/FPV-Camera-Control-Joystick-Emulation)

### Экспериментальный Slew-фильтр — удалён в RC5 {#experimental-slew-filter--removed-in-rc5}
https://github.com/betaflight/betaflight/pull/3983
Подробнее здесь:
https://github.com/betaflight/betaflight/pull/3909
https://github.com/betaflight/betaflight/issues/3959#issuecomment-326430286
https://github.com/betaflight/betaflight/pull/3950
https://github.com/betaflight/betaflight/issues/3893

### Флаги армирования {#arming-flags}
Теперь отображаются в CLI через STATUS. Пример: `Arming disable flags: RX LOSS CLI`
На STM32 F4/F7 статус армирования выводится именами, тогда как на STM32 F1/F3 это простое битовое поле.
Подробности см. в [Последовательность армирования и безопасность](/docs/wiki/guides/current/Arming-Sequence-And-Safety).

### Профиль rates и профили {#rate-profile-and-profiles}
Из опыта Woody_99:
Поделюсь тем, что узнал, а также тем, что 3.2 в паре моментов отличается от предыдущих версий.

- в 3.2 профили rates определённо отделены от обычных профилей
- в 3.2, если я включаю выбор профиля rates на трёхпозиционном переключателе, BF будет использовать все три профиля rates независимо от положения ползунка на экране adjustments. Раньше, если я хотел привязать два профиля rates к одному профилю, ползунок управлял тем, выбирается ли профиль rates по положению переключателя. Не плохо, просто изменение, о котором стоит знать.
- Теперь также нужно использовать другой слот. Раньше я мог использовать один слот для разных корректировок с разными вспомогательными каналами, но теперь для разных корректировок нужен и разный слот.
[Пост со скриншотом вкладки Adjustment](https://www.rcgroups.com/forums/showpost.php?p=38456811&postcount=52308)

## Изменения команд CLI в 3.2 {#cli-command-changes-in-32}

### Удалённые команды CLI {#removed-cli-commands}

feature -VBAT
feature -FAILSAFE
feature -CURRENT_METER
feature -BLACKBOX
feature -SDCARD
feature -VTX

set align_mag
set bat_detect_thresh
set blackbox_rate_num
set fixedwing_althold_dir
set frsky_vfas_cell_voltage
set gyro_use_32khz
set mwii_ibat_output
set servo_lowpass

### Новые команды CLI {#new-cli-commands}

TO DO — перечислить все новые команды CLI с описанием того, что они делают и как их использовать (ссылки приветствуются), а также значения по умолчанию и допустимые значения.

#### feature -DYNAMIC_FILTER {#feature--dynamic_filter}
#### beeper BLACKBOX_ERASE {#beeper-blackbox_erase}

GLOBAL SET
#### set beeper_frequency = 0 {#set-beeper_frequency--0}
[0..16000]

#### set blackbox_record_acc = ON {#set-blackbox_record_acc--on}
[OFF..ON]

#### set camera_control_key_delay = 150 {#set-camera_control_key_delay--150}
[100..500]

#### set camera_control_mode = HARDWARE_PWM {#set-camera_control_mode--hardware_pwm}
[HARDWARE_PWM, SOFTWARE_PWM, DAC]

#### set camera_control_ref_voltage = 330 {#set-camera_control_ref_voltage--330}
[100..400]

#### set dashboard_i2c_addr = 60 {#set-dashboard_i2c_addr--60}
[8..119]
#### set dashboard_i2c_bus = 1 {#set-dashboard_i2c_bus--1}
[0..2]
#### set esc_sensor_halfduplex = OFF {#set-esc_sensor_halfduplex--off}
[OFF, ON]

#### set ibatv_offset = 0 {#set-ibatv_offset--0}
[-16000..16000]
#### set ibatv_scale = 0 {#set-ibatv_scale--0}
[-16000..16000]
#### set led_inversion = 0 {#set-led_inversion--0}
[0..7]
#### set motor_pwm_inversion = OFF {#set-motor_pwm_inversion--off}
[OFF, ON]
#### set report_cell_voltage = OFF {#set-report_cell_voltage--off}
[OFF, ON]
#### set vbat_detect_cell_voltage = 30 {#set-vbat_detect_cell_voltage--30}
[10..50]
#### set motor_pwm_protocol = ONESHOT125 {#set-motor_pwm_protocol--oneshot125}
[OFF, ONESHOT125, ONESHOT42, MULTISHOT, BRUSHED, DSHOT150, DSHOT300, DSHOT600, DSHOT1200, PROSHOT1000]

Per PROFILE:
#### set crash_delay = 0 {#set-crash_delay--0}
[0..500]
#### set crash_dthreshold = 50 :degrees/second/second {#set-crash_dthreshold--50-degreessecondsecond}
[0..2000]
значение краша по dterm, по умолчанию ноль (выключено), задайте не меньше 1, чтобы включить обнаружение крашей
#### set crash_gthreshold = 400 :degrees/second {#set-crash_gthreshold--400-degreessecond}
[0..2000]
значение краша по гироскопу
#### set crash_recovery = OFF {#set-crash_recovery--off}
[OFF, ON, BEEP]
#### set crash_recovery_angle = 10 :degrees {#set-crash_recovery_angle--10-degrees}
[0..30]
#### set crash_recovery_rate = 100 :degrees/second {#set-crash_recovery_rate--100-degreessecond}
[0..255]
#### set crash_setpoint_threshold = 350 :degrees/second {#set-crash_setpoint_threshold--350-degreessecond}
[0..2000]
#### set crash_time = 500 :ms {#set-crash_time--500-ms}
[0..500]
#### set horizon_tilt_effect = 75 {#set-horizon_tilt_effect--75}
[0..250]
#### set horizon_tilt_expert_mode = OFF {#set-horizon_tilt_expert_mode--off}
[OFF, ON]

### Изменения имён {#name-changes}

#### yaw_motor_direction [1, -1] ==> yaw_motors_reversed [OFF, ON] {#yaw_motor_direction-1--1--yaw_motors_reversed-off-on}
#### sport_halfduplex ==> set tlm_halfduplex {#sport_halfduplex--set-tlm_halfduplex}
#### tlm_inversion' ==> tlm_inverted {#tlm_inversion--tlm_inverted}
#### spektrum_sat_bind_autorst ==> spektrum_sat_bind_autoreset {#spektrum_sat_bind_autorst--spektrum_sat_bind_autoreset}
#### dfu ==> bl {#dfu--bl}
#### current_meter_type = ADC ==> current_meter = VIRTUAL {#current_meter_type--adc--current_meter--virtual}
#### d_lowpass ==> dterm_lowpass {#d_lowpass--dterm_lowpass}
#### d_lowpass_type ==> dterm_lowpass_type {#d_lowpass_type--dterm_lowpass_type}
#### d_notch_cut ==> dterm_notch_cutoff {#d_notch_cut--dterm_notch_cutoff}
#### d_notch_hz ==> dterm_notch_hz {#d_notch_hz--dterm_notch_hz}
#### digital_idle_percent [7.00] ==> dshot_idle_value [450] {#digital_idle_percent-700--dshot_idle_value-450}
#### yaw_accel_limit ==> acc_limit_yaw {#yaw_accel_limit--acc_limit_yaw}
#### yaw_control_direction [1] ==> yaw_control_reversed [OFF] {#yaw_control_direction-1--yaw_control_reversed-off}
#### anti_gravity_thresh ==> anti_gravity_threshold {#anti_gravity_thresh--anti_gravity_threshold}
#### battery_meter_type ==> battery_meter {#battery_meter_type--battery_meter}
#### blackbox_rate_denom [4] ==> blackbox_p_denom [32] {#blackbox_rate_denom-4--blackbox_p_denom-32}
#### ibat_offset [0] ==> ibata_offset [0] {#ibat_offset-0--ibata_offset-0}
#### ibat_scale [400] ==> ibata_scale [400] {#ibat_scale-400--ibata_scale-400}

## Изменения в новом интерфейсе Configurator (V3.2.2) {#changes-in-the-new-configurator-gui-v322}

### Вкладка Receiver {#receiver-tab}
 Добавлены «Stick Min», «Stick Center» и «Stick Max» — это просто MIN_CHECK, MID_RC, MAX_CHECK.
