---
sidebar_position: 6
sidebar_label: Заметки о выпуске 4.1
---

# Заметки о выпуске 4.1 {#41-release-notes}

**Мы уже опаздываем, так что будем краткими!**

Как вы и привыкли ожидать, мы набили этот выпуск кучей новых прелестей для полётов, новыми функциями и поддержкой множества новых таргетов.

Расширенный список новых функций см. ниже.


Чтобы гарантированно установить последнюю версию своего таргета, зайдите на [страницу релизов Betaflight Configurator на GitHub](https://github.com/betaflight/betaflight-configurator/releases) и установите как минимум версию 10.6 **до обновления прошивки**. Более поздние версии Configurator должны работать, но могут иметь мелкие проблемы.

Чтобы получить максимум от улучшений лётных характеристик, прочитайте эти [советы по настройке](/docs/wiki/tuning/4-1-Tuning-Notes).

Если вы обновляетесь с более ранней версии Betaflight, прочитайте следующий раздел со списком того, что, возможно, придётся изменить в конфигурации.


Мы постарались сделать этот выпуск максимально свободным от ошибок. Если вы всё же нашли **баг**, сообщите нам, открыв **issue [здесь](https://github.com/betaflight/betaflight/issues)**.

_Приятного полёта_


## Важная информация при обновлении {#important-information-when-upgrading}

- Betaflight 4.1 вносит принципиальное изменение в то, как скачиваются и устанавливаются таргеты. Последний выпуск [Betaflight configurator](https://github.com/betaflight/betaflight-configurator/releases), 10.6.0, содержит необходимые для этого изменения. Поэтому **важно обновиться до версии 10.6.0 или новее Betaflight Configurator (инструкции по установке [здесь](https://github.com/betaflight/betaflight-configurator#installation)), чтобы установить последнюю версию своих таргетов**;
- если вы используете [Blackbox Explorer](https://github.com/betaflight/blackbox-log-viewer/releases), для Betaflight 4.1 есть обновлённая версия 3.4.0 (инструкции по установке [здесь](https://github.com/betaflight/blackbox-log-viewer#installation));
- выпущена версия 1.4.0 [Betaflight TX lua scripts](https://github.com/betaflight/betaflight-tx-lua-scripts/releases). Она содержит изменения под Betaflight 4.1 (инструкции по установке [здесь](https://github.com/betaflight/betaflight-tx-lua-scripts#installing));
- двунаправленный DShot, на котором основана фильтрация по RPM, улучшен и теперь доступен с BLHeli\_32 (начиная с версии 32.7) и на железе BLHeli\_S (с прошивкой JESC). Настроить его помогут [эти инструкции](/docs/wiki/guides/current/DSHOT-RPM-Filtering) ([#8554](https://github.com/betaflight/betaflight/pull/8554), [#8779](https://github.com/betaflight/betaflight/pull/8779));
- как вы и привыкли ожидать, для Betaflight 4.1 есть подробные [заметки по настройке](/docs/wiki/tuning/4-1-Tuning-Notes). Используйте их или новые ползунки настройки в Betaflight configurator 10.6.0, чтобы настроить аппарат. Пожалуйста, **не вставляйте конфигурации настройки из предыдущих версий прошивки**. Некоторые значения по умолчанию изменены, а некоторые параметры используются иначе, поэтому прежние настройки будут плохо работать с Betaflight 4.1 ([#8623](https://github.com/betaflight/betaflight/pull/8623), [#8736](https://github.com/betaflight/betaflight/pull/8736));
- с появлением полностью настраиваемого управления VTX (таблиц VTX) после прошивки теперь нужно загрузить таблицы VTX, подходящие для вашего VTX и страны, в которой вы летаете, прежде чем управлять VTX через Betaflight. Поддержка загрузки таблиц VTX из файлов встроена в Betaflight configurator начиная с версии 10.6.0. Инструкции о том, как найти подходящую таблицу VTX и установить её, см. в документации на новой вкладке «Video Transmitter» ([#7251](https://github.com/betaflight/betaflight/pull/7251));
- в шрифтах OSD сделаны некоторые оптимизации, а отдельные символы улучшены. Чтобы OSD корректно работал с Betaflight 4.1, загруженный в OSD шрифт нужно обновить до последней версии (доступна в configurator 10.6.0 или новее) ([#8390](https://github.com/betaflight/betaflight/pull/8390));
- как и было объявлено до выпуска Betaflight 4.0, поддержка полётных контроллеров на базе F3 удалена из Betaflight 4.1.


## Основные возможности: {#major-features}

- новый и улучшенный feed forward 2.0 ([#8623](https://github.com/betaflight/betaflight/pull/8623), [#8736](https://github.com/betaflight/betaflight/pull/8736));
- переработан двунаправленный DShot ([#8554](https://github.com/betaflight/betaflight/pull/8554), [#8779](https://github.com/betaflight/betaflight/pull/8779));
- динамическое управление холостым ходом по телеметрии RPM ([#8604](https://github.com/betaflight/betaflight/pull/8604));
- полностью настраиваемое управление VTX с помощью таблиц VTX ([#7251](https://github.com/betaflight/betaflight/pull/7251)).

 
## Второстепенные возможности: {#minor-features}

- поддержка последовательного протокола Spektrum SRXL2 ([#8606](https://github.com/betaflight/betaflight/pull/8606));
- поддержка пользовательских значений по умолчанию для конкретной платы ([#8707](https://github.com/betaflight/betaflight/pull/8707));
- поддержка произвольной ориентации гироскопа и магнитометра ([#8474](https://github.com/betaflight/betaflight/pull/8474)).
