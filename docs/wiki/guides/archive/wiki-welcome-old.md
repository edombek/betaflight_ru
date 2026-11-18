# Добро пожаловать в вики (старая версия) {#wiki-welcome-old}

:::warning
**Этот документ устарел и не обновляется**

Он сохранён только по историческим причинам.

Не полагайтесь ни на какую информацию, представленную здесь.
:::

![BetaFlight](/img/bf_logo.png)

**Новичок в Betaflight и хотите просто начать? См. раздел [Установка прошивки](/docs/wiki/getting-started/firmware-installation).**

Эта вики доступна на других языках: [简体中文](https://pitronic.gitbook.io/betaflight/)

## События {#events}

| Дата          | Событие                                                                                    |
| ------------- | ------------------------------------------------------------------------------------------ |
| 9 ноября 2021 | Последний [релиз](https://github.com/betaflight/betaflight/releases/latest) Betaflight 4.2 |

## Новости {#news}

Чтобы получать от нас последние обновления, вы теперь также можете посещать нашу веб-страницу https://betaflight.com/.

## Сувениры: {#merchandise}

**Только ограниченное время:** купите [футболку или худи Betaflight](Betaflight-Merchandise)!

## Советы по вики: {#wiki-tips}

- Поиск по вики:
  Введите в адресной строке веб-браузера:
  "site:github-wiki-see.page/m/betaflight/betaflight/wiki PT1" (поиск по вики термина 'PT1' с помощью стороннего сервиса, так как [GitHub не разрешает нативное индексирование страниц Wiki](https://github.com/github/feedback/discussions/4992))
  или
  "site:github.com/betaflight/betaflight PT1" (более широкий поиск термина 'PT1')

- Учтите, что настройки по умолчанию, а также команды CLI могут меняться от версии к версии. Мы стараемся перечислять их в заметках о выпуске версий, но не всегда получаем их все. Метод, который можно использовать для отслеживания изменений и самостоятельной проверки:
  После прошивки, но перед настройкой, сделайте CLI Dump, затем скопируйте и вставьте его в текстовый файл с именем V#. Затем при следующем обновлении сделайте это снова в новый текстовый файл.
  Это позволит вам проверить различия, либо вручную сравнив два текстовых файла, либо используя опцию Difference в текстовом редакторе. NotePad++ — один из таких редакторов с хорошей функцией сравнения.

- Если чего-то нет в этой вики, попробуйте каталог [docs](https://github.com/betaflight/betaflight/tree/master/docs) как другой источник информации. Примечание: включает некоторую документацию из Cleanflight

- Все ОСНОВЫ и альтернативные методы настройки и прошивки есть в руководстве NAZE32 здесь: http://www.abusemark.com/downloads/naze32_rev2.pdf

## Введение {#introduction}

Betaflight — это программное обеспечение, которое имеет открытый исходный код и доступно бесплатно без гарантий всем пользователям.

Betaflight — это форк Cleanflight, начатый BorisB. Он использовался как платформа бета-тестирования для Cleanflight и постоянно расширял границы возможностей в плане производительности, но в итоге вырос в полноценную, стабильную и хорошо поддерживаемую прошивку от разных разработчиков. Фактически, судя по анализу Google Trends примерно за январь 2017 года, он выглядит как прошивка для мультироторов с открытым исходным кодом номер один.

Название «Beta» происходит от того, что он начинался с целью продолжать пробовать новое и иметь быстрые и простые тестовые сборки. Название «Beta» закрепилось, поскольку бренд был силён в момент, когда он перешёл из беты в стабильную версию, и вокруг уже было много документации.

«Этот проект также помогает, внося вклад в другие проекты с открытым исходным кодом, такие как iNav», — говорит Boris B ([ведущий разработчик](http://www.youtube.com/user/bozic1982/featured))

Некоторая интерактивная статистика о том, как используется Betaflight:
[![Статистика Betaflight](/img/betaflight_statistics.jpg)](https://datastudio.google.com/s/kfHdPaVFYUU)

## Инструменты {#tools}

Betaflight также постоянно адаптируется для поддержки большинства актуальных инструментов Cleanflight, таких как Configurator и устройства EzGui, и многих других инструментов MSP. Специальный инструмент только для Betaflight не нужен.

## Релизы прошивки {#firmware-releases}

Релизы можно найти здесь: https://github.com/betaflight/betaflight/releases или скачать из configurator.
Также смотрите список обновлений справа, чтобы узнать заметки о выпуске и другие детали по различным версиям.

_БЕТА-ТЕСТИРОВАНИЕ (ВНИМАНИЕ)_

_Если вы хотите внести вклад в лучшее развитие, вы можете скачать и протестировать последние nightly бета-сборки напрямую с:_ *https://ci.betaflight.tech/job/Betaflight/lastBuild/artifact/obj/*

## Pull Requests {#pull-requests}

Когда вы предлагаете изменение кода, будь то исправление ошибки или улучшение, создайте [pull request](https://github.com/betaflight/betaflight/pulls), или «PR», используя Github. PR тщательно проверяются и тестируются перед слиянием. Вы можете внести большой вклад в развитие, тестируя PR и оставляя отзывы о PR.

Для каждого pull request доступны предварительно собранные hex-файлы для тестирования. Загрузка Betaflight включает hex-файлы для четырёх основных унифицированных таргетов; загрузки Configurator и BlackBox включают приложения для Windows, Mac и Linux.

- прокрутите вниз страницы PR.
- в строке `All checks have passed` нажмите `Show all checks` справа,
- в строке `Release Release` нажмите `Details` справа,
- под `Release Release succeeded` нажмите `0 errors / 0 warnings`,
- в разделе Stages / Build внизу нажмите на «artifact». Для PR Betaflight нажмите `1 artefact`, для PR Configurator нажмите «4 artefacts».
- Откроется новое окно; наведите курсор на строку загрузки. Справа появится выпадающее меню из трёх вертикальных точек, выберите `Download artefacts`.

Это должно скачать zip-файл, содержащий hex-файлы PR.

Планирование релизов можно найти здесь:
https://github.com/betaflight/betaflight/milestones

## Инструмент настройки {#configuration-tool}

Для настройки Betaflight вам следует использовать последнее стабильное приложение Betaflight-configurator Betaflight App (Windows/OSX/Linux), которое можно найти в репозитории Betaflight App:
https://github.com/betaflight/betaflight-configurator/releases

_БЕТА-ТЕСТИРОВАНИЕ_

_Если вы хотите внести вклад в лучшее развитие, вы можете скачать последнюю бета-сборку с:_
*https://github.com/betaflight/betaflight-configurator-nightlies/releases*

Мы очень ценим тестирование бета-кода, включая pull requests. Создайте аккаунт Github и оставьте нам свой отзыв!

## Просмотрщик BlackBox {#blackbox-viewer}

Релизы просмотрщика здесь:
https://github.com/betaflight/blackbox-log-viewer/releases

Последний исходный код просмотрщика здесь:
https://github.com/betaflight/blackbox-log-viewer
См. страницу вики [Логирование BB и его использование](/docs/wiki/guides/current/Black-Box-logging-and-usage) об использовании логгера BB.

## Логотипы BetaFlight {#betaflight-logos}

Ссылки на логотипы (Примечание: пчела/оса в логотипе отличается от той, что была в итоге принята):
https://www.rcgroups.com/forums/showpost.php?p=34909081&postcount=29679

Здесь оригинальные, разработанные skaman82:
https://www.dropbox.com/s/viczizbjz0fwod4/Betaflight.Logos.zip?dl=0

Или логотип, который использует bf, находится вверху этой страницы вики: просто нажмите правой кнопкой мыши и выберите «сохранить изображение как», обрежьте надпись, если она вам не нужна

## Другие прошивки, работающие на том же оборудовании, что и BF, и имеющие связанный исходный код: {#other-firmware-that-runs-on-same-hardware-as-bf-and-has-related-source-code}

Официальная документация CleanFlight: http://github.com/cleanflight/cleanflight/wiki

Посмотрите проект INAV. Он ориентирован на GPS/удержание высоты/автономный полёт.
http://inavflight.com

## Обратная связь и вклад в этот проект {#providing-feedback-and-contributing-to-this-project}

Посетите этот форум RC Groups, чтобы присоединиться к обсуждению: http://www.rcgroups.com/forums/showthread.php?t=2464844

Финансовая поддержка команды Betaflight через пожертвование PayPal:

[![Пожертвовать](https://www.paypalobjects.com/en_US/NL/i/btn/btn_donateCC_LG.gif)](https://paypal.me/betaflight)
