---
sidebar_position: 7
sidebar_label: Заметки о выпуске 4.0
---

# Заметки о выпуске 4.0 {#40-release-notes}
  
**Это заняло много времени, но вот он здесь, и в нём столько нового!**

Когда мы выпустили 3.5 в августе прошлого года, число поддерживаемых Betaflight таргетов достигло 150, и их поддержка требовала огромных усилий и отнимала у нас много времени. Стало ясно, что нужно что-то делать. Некоторое время мы работали над изменением архитектуры Betaflight, чтобы одну и ту же прошивку можно было использовать для разных полётных контроллеров, и поэтому решили завершить это изменение до выпуска следующей версии, а из-за такого принципиального изменения следующей версией стала 4.0.

Когда мы приблизились к изначально назначенной дате выпуска Betaflight 4.0, мы поняли, что ещё не совсем готовы, и решили взять ещё три месяца, чтобы завершить начатую работу.

И вот теперь «унифицированные таргеты» — как мы назвали новую технологию «одна прошивка для многих полётных контроллеров» — стали реальностью в Betaflight 4.0. Ещё осталось немного работы, чтобы добавить в Betaflight App поддержку прошивки унифицированных таргетов вместе с их конфигурациями, но как только это будет сделано, мы сможем позволить производителям публиковать прошивки для любого количества плат или RTF-продуктов прямо в configurator.

Как вы и привыкли ожидать от Betaflight, мы включили ряд новых и интересных улучшений лётных характеристик: фильтрацию по RPM от ESC, управление D-составляющей с D\_min и динамическую фильтрацию гироскопа и D-составляющей в зависимости от газа.

И, как и следовало ожидать, мы добавили ещё несколько новых функций, не связанных с полётом: launch control, профили OSD и поддержку встроенного RX, подключённого по SPI.

Расширенный список новых функций см. ниже.


Чтобы получить максимум от улучшений лётных характеристик, прочитайте эти [советы по настройке](/docs/wiki/tuning/4-0-Tuning-Notes).

Если вы обновляетесь с более ранней версии Betaflight, прочитайте следующий раздел со списком того, что, возможно, придётся изменить в конфигурации.

Мы постарались сделать этот выпуск максимально свободным от ошибок. Если вы всё же нашли **баг**, сообщите нам, открыв **issue [здесь](https://github.com/betaflight/betaflight/issues)**.

_Kia kaha_ (держаться стойко)


## Важная информация при обновлении {#important-information-when-upgrading}

- Ряд изменений и улучшений в этом выпуске требует изменений в Betaflight App. Они добавлены в [Betaflight configurator 10.5.1](https://github.com/betaflight/betaflight-configurator/releases/tag/10.5.1) (инструкции по установке [здесь](https://github.com/betaflight/betaflight-configurator#installation)); обновите Betaflight App хотя бы до этой версии;
- если вы используете Blackbox Log Viewer, для Betaflight 4.0 есть обновлённая [версия 3.3.1](https://github.com/betaflight/blackbox-log-viewer/releases/tag/3.3.1) (инструкции по установке [здесь](https://github.com/betaflight/blackbox-log-viewer#installation)). Обновитесь хотя бы до этой версии;
- если вы используете OpenTX и Betaflight TX Lua scripts, обновите их хотя бы до [версии 1.2.0](https://github.com/betaflight/betaflight-tx-lua-scripts/releases/tag/1.2.0), чтобы получить поддержку последних функций, появившихся в Betaflight 4.0;
- в Betaflight 4.0 есть ряд улучшений, связанных с лётными характеристиками. Поэтому **вставка резервных копий настроек для старых версий Betaflight в Betaflight 4.0, скорее всего, приведёт к плохим лётным характеристикам**! Значения по умолчанию в Betaflight 4.0 должны давать приемлемо управляемый аппарат на большинстве конфигураций оборудования, но пользователям, желающим настроить лётные качества своего аппарата, стоит прочитать [заметки по настройке 4.0](/docs/wiki/tuning/4-0-Tuning-Notes), где есть всё необходимое о настройке Betaflight 4.0 ([#6432](https://github.com/betaflight/betaflight/pull/6432), [#6943](https://github.com/betaflight/betaflight/pull/6943), [#7078](https://github.com/betaflight/betaflight/pull/7078), [#7264](https://github.com/betaflight/betaflight/pull/7264), [#7271](https://github.com/betaflight/betaflight/pull/7271), [#7304](https://github.com/betaflight/betaflight/pull/7304), [#7373](https://github.com/betaflight/betaflight/pull/7373), [#7538](https://github.com/betaflight/betaflight/pull/7538));
- исправлено применение «нулевого газа» мёртвой зоны `min_check`. До исправления над диапазоном `min_check` существовала дополнительная недокументированная мёртвая зона того же размера, что и диапазон `min_check`. Исправление не изменило поведение армирования: газ по-прежнему должен быть ниже `min_check`, чтобы армирование стало возможным. Однако лишняя непреднамеренная мёртвая зона газа выше `min_check` устранена. Это даёт более отзывчивый газ вблизи минимума и немного повышает разрешение газа. Если хотите сохранить тот же диапазон «нулевого газа» мёртвой зоны, нужно удвоить величину мёртвой зоны, заданную в `min_check` (смещение от 1000). Учтите, что это также удвоит диапазон газа, в пределах которого аппарат можно армировать ([#7463](https://github.com/betaflight/betaflight/pull/7463));
- появился новый элемент OSD «Stick Overlay», показывающий наложение текущих положений стиков. Чтобы использовать его, загруженный в OSD шрифт нужно обновить до последней версии (доступна в configurator 10.5.0 или новее) ([#7476](https://github.com/betaflight/betaflight/pull/7476));
- функциональность элемента OSD «crash flip arrow» расширена: он также активируется, когда аппарат не в режиме crash flip, но задан `small_angle`, а аппарат не армирован и наклонён сильнее `small_angle`. Это показывает пилотам, что они не смогут армироваться из текущей ориентации, и позволяет им включить режим crash flip и затем выровнять аппарат ([#7250](https://github.com/betaflight/betaflight/pull/7250));
- в рамках появления унифицированных таргетов существующая команда `resource` была дополнена двумя новыми командами управления ресурсами: `timer` и `dma`. Как `resource` назначает пины функциям, так `timer` назначает таймеры пинам, а `dma` назначает потоки DMA подсистемам и пинам (если у них есть назначенный таймер). **Важно:** поскольку потоки DMA связаны с пинами через таймеры, сначала нужно выполнить назначения `timer` для пинов, и только потом можно делать назначения `dma` для этих пинов ([#5824](https://github.com/betaflight/betaflight/pull/5824), [#6837](https://github.com/betaflight/betaflight/pull/6837), [#7620](https://github.com/betaflight/betaflight/pull/7620));
- синтаксис команд `resource`, `timer` и `dma` приведён к единому виду, и в рамках этого подкоманда `resource list` переименована в `resource show`. Это приводит её в соответствие с новыми подкомандами `dma show` и `timer show` ([#7712](https://github.com/betaflight/betaflight/pull/7712));
- следующие параметры переименованы, чтобы точнее отражать их функцию: `p_level` => `angle_level_strength`, `i_level` => `horizon_level_strength`, `d_level` => `horizon_transition` ([#6673](https://github.com/betaflight/betaflight/pull/6673));
- конфигурация гироскопа унифицирована: вместо настройки под конкретную модель гироскопа она стала общей для всех моделей. Это значит, что для некоторых таргетов, используемых на нескольких разных платах с разными моделями гироскопов _и с разной ориентацией их установки_, начиная с Betaflight 4.0 необходимо вручную задать `gyro_1_sensor_align` (и/или `gyro_2_sensor_align` для плат со вторым гироскопом), чтобы она соответствовала ориентации гироскопа на используемой плате. Пояснения и инструкции для отдельных плат см. в примечании [#6761](https://github.com/betaflight/betaflight/pull/6761). Это временное решение; конфигурации для отдельных плат с правильной ориентацией гироскопа будут выпущены как конфигурации унифицированных таргетов ([#5868](https://github.com/betaflight/betaflight/pull/5868));
- к сожалению, исправления ошибок в ядре полётного контроллера увеличили размер прошивки, из-за чего она перестала помещаться в доступное место почти на всех полётных контроллерах на базе F3. В результате на всех, кроме нескольких, поддерживаемых платах F3 пришлось убрать часть функций. Некоторые из затронутых таргетов: AIORACERF3, BETAFLIGHTF3, CHEBUZZF3, CRAZYBEEF3FR, FURYF3, FURYF3OSD, IMPULSERCF3, LUX\_RACE, LUXV2\_RACE, MIDELICF3, OMNIBUS, RACEBASE, RMDO, SIRINFPV, SPRACINGF3, SPRACINGF3MINI, SPRACINGF3NEO, STM32F3DISCOVERY ([#6900](https://github.com/betaflight/betaflight/pull/6900), [#6955](https://github.com/betaflight/betaflight/pull/6955), [#7037](https://github.com/betaflight/betaflight/pull/7037), [#7038](https://github.com/betaflight/betaflight/pull/7038), [#7045](https://github.com/betaflight/betaflight/pull/7045), [#7306](https://github.com/betaflight/betaflight/pull/7306), [#7381](https://github.com/betaflight/betaflight/pull/7381), [#7392](https://github.com/betaflight/betaflight/pull/7392), [#7402](https://github.com/betaflight/betaflight/pull/7402), [#7421](https://github.com/betaflight/betaflight/pull/7421), [#7501](https://github.com/betaflight/betaflight/pull/7501), [#7508](https://github.com/betaflight/betaflight/pull/7508), [#7518](https://github.com/betaflight/betaflight/pull/7518), [#7829](https://github.com/betaflight/betaflight/pull/7829), [#7842](https://github.com/betaflight/betaflight/pull/7842));
- в дополнение к предыдущему пункту, чтобы прошивка влезла во flash, со всех плат F3 пришлось убрать следующие функции: Smart Feedforward, поддержку прошивки и настройки ESC на базе SimonK ([#7272](https://github.com/betaflight/betaflight/pull/7272), [#7274](https://github.com/betaflight/betaflight/pull/7274), [#7391](https://github.com/betaflight/betaflight/pull/7391));
- с плат F3 убрана поддержка отображения статуса через светодиодные ленты, чтобы вернуть немного места во flash. Вместо неё можно использовать [профили светодиодной ленты](/docs/wiki/guides/current/LED-Strip-Functionality#betaflight-led-strip-profiles) (кроме профиля «Status», который не поддерживается на F3), чтобы задавать ленте фиксированные цвета. Профили светодиодной ленты доступны и на F4 / F7, что позволяет просто настраивать ленту в OSD ([#7485](https://github.com/betaflight/betaflight/pull/7485));
- поскольку трёх вышеперечисленных мер оказалось недостаточно, чтобы flash не переполнялся на платах F3, была введена система классификации плат F3 по нескольким уровням «урезания функций» и удаления функций в соответствии с уровнем. Это позволило ещё сильнее сократить число функций, встроенных в большинство плат F3 ([#7429](https://github.com/betaflight/betaflight/pull/7429)).


## Основные возможности: {#major-features}

- обратная связь ESC по RPM в реальном времени и notch-фильтрация по RPM моторов ([#7264](https://github.com/betaflight/betaflight/pull/7264), [#7271](https://github.com/betaflight/betaflight/pull/7271));
- управление D-составляющей с D\_min ([#7373](https://github.com/betaflight/betaflight/pull/7373), [#7538](https://github.com/betaflight/betaflight/pull/7538));
- динамическая фильтрация гироскопа и D-составляющей в зависимости от газа ([#6943](https://github.com/betaflight/betaflight/pull/6943));
- launch control ([#6992](https://github.com/betaflight/betaflight/pull/6992));
- переключаемые профили OSD ([#6714](https://github.com/betaflight/betaflight/pull/6714));
- приёмник Spektrum, подключённый по SPI ([#7210](https://github.com/betaflight/betaflight/pull/7210));
- Унифицированные таргеты ([#5824](https://github.com/betaflight/betaflight/pull/5824), [#6837](https://github.com/betaflight/betaflight/pull/6837), [#7620](https://github.com/betaflight/betaflight/pull/7620)).


## Второстепенные возможности: {#minor-features}

- каскадные динамические notch-фильтры ([#7078](https://github.com/betaflight/betaflight/pull/7078));
- линеаризация тяги ([#7304](https://github.com/betaflight/betaflight/pull/7304));
- интегрированное управление рысканием ([#6432](https://github.com/betaflight/betaflight/pull/6432));
- переключаемые профили LED\_STRIP ([#7303](https://github.com/betaflight/betaflight/pull/7303));
- наложение стиков в OSD ([#7167](https://github.com/betaflight/betaflight/pull/7167)); 
- переключение профилей по количеству ячеек батареи ([#7516](https://github.com/betaflight/betaflight/pull/7516));
- ограничение максимального выхода моторов для каждого профиля ([#7482](https://github.com/betaflight/betaflight/pull/7482));
- поддержка протокола Futaba SFHSS на железе CC2500 (FrSky SPI) ([#6865](https://github.com/betaflight/betaflight/pull/6865));
- режим EU LBT для FrSky SPI RX ([#7339](https://github.com/betaflight/betaflight/pull/7339));
- поддержка полётных контроллеров на STM32F765xx ([#6669](https://github.com/betaflight/betaflight/pull/6669)).
- настройка через телеметрию HoTT ([#6224](https://github.com/betaflight/betaflight/pull/6224)).
