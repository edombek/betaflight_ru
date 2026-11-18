---
sidebar_position: 8
sidebar_label: Заметки о выпуске 3.5
---

# Заметки о выпуске 3.5 {#35-release-notes}

**Погодите, есть ещё одна вещь, которая сделает его лучше!**

Мы поняли это около двух месяцев назад, когда готовились к выпуску Betaflight 3.4.0. Именно так родился «PID-контроллер с feed forward». Но когда мы его придумали, добавлять его в 3.4.0 было уже слишком поздно, да и ему требовалось ещё немного доработки, прежде чем выпускать. Поэтому мы решили сделать Betaflight 3.5.0 — выпуск, сосредоточенный на дальнейших улучшениях полёта. В него вошёл PID-контроллер с feed forward, динамический notch-фильтр стал гораздо круче, а ещё мы улучшили работу anti gravity. Боже, все эти улучшения чувствуются в полёте!

Чтобы получить максимум от улучшений лётных характеристик, прочитайте эти [советы по настройке](/docs/wiki/tuning/3-5-tuning-notes).

Если вы обновляетесь с более ранней версии Betaflight, прочитайте следующий раздел со списком того, что, возможно, придётся изменить в конфигурации.

Мы постарались сделать этот выпуск максимально свободным от ошибок. Если вы всё же нашли **баг**, сообщите нам, открыв **issue [здесь](https://github.com/betaflight/betaflight/issues)**.

У нас также есть группа в Facebook: если хотите поговорить о Betaflight, задать вопросы по настройке или просто пообщаться с другими пилотами, это можно сделать [здесь](https://www.facebook.com/groups/betaflightgroup/).

Удачных пропов!


## Важная информация при обновлении {#important-information-when-upgrading}

- Ряд изменений и улучшений в этом выпуске требует изменений в Betaflight App. Они добавлены в [Betaflight configurator 10.4.0](https://github.com/betaflight/betaflight-configurator/releases/tag/10.4.0) (инструкции по установке [здесь](https://github.com/betaflight/betaflight-configurator#installation)); обновите Betaflight configurator хотя бы до этой версии;
- если вы используете Blackbox Log Viewer, для Betaflight 3.5 есть обновлённая [версия 3.2.0](https://github.com/betaflight/blackbox-log-viewer/releases/tag/3.2.0) (инструкции по установке [здесь](https://github.com/betaflight/blackbox-log-viewer#installation)). Обновитесь хотя бы до версии 3.2.0;
- реализован новый алгоритм «Feed Forward PID», заменяющий setpoint weight ([#6355](https://github.com/betaflight/betaflight/pull/6355)). Кроме того, динамический notch-фильтр ([#6411](https://github.com/betaflight/betaflight/pull/6411)) и anti-gravity ([#6220](https://github.com/betaflight/betaflight/pull/6220)) оптимизированы для улучшения лётных характеристик. Для всех этих изменений выбраны значения по умолчанию, которые должны обеспечить хорошие лётные качества на большинстве конфигураций. Рекомендуется начинать тестирование со значений по умолчанию, при необходимости перенося настроенные параметры из предыдущих версий туда, где они нужны. Более подробные инструкции по настройке Betaflight 3.5 см. в [этих заметках](/docs/wiki/tuning/3-5-tuning-notes).
- к сожалению, исправления ошибок в ядре полётного контроллера увеличили размер прошивки, из-за чего она перестала помещаться в доступное место на ряде полётных контроллеров на базе F3. В результате с некоторых плат F3 пришлось убрать часть функций, чтобы прошивка влезла во flash. Затронуты следующие таргеты: CRAZYBEEF3FR, CRAZYBEEF3FS, FRSKYF3, FURYF3, FURYF3OSD, OMNIBUS, SPRACINGF3, SPRACINGF3EVO, SPRACINGF3MINI, SPRACINGF3NEO ([#6497](https://github.com/betaflight/betaflight/pull/6497), [#6501](https://github.com/betaflight/betaflight/pull/6501))


## Основные возможности: {#major-features}

- В PID-контроллер добавлена поддержка feed forward ([#6355](https://github.com/betaflight/betaflight/pull/6355)).
- Повышена производительность динамического notch-фильтра ([#6411](https://github.com/betaflight/betaflight/pull/6411)).

## Второстепенные возможности: {#minor-features}

- Повышена производительность anti-gravity ([#6220](https://github.com/betaflight/betaflight/pull/6220));
- Добавлена поддержка связывания режимов ([#6335](https://github.com/betaflight/betaflight/pull/6335));
- Добавлена поддержка динамического фильтра в режиме двойного гироскопа ([#6428](https://github.com/betaflight/betaflight/pull/6428)).
