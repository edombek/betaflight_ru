# Калькулятор рейтов {#rate-calculator}

Betaflight поддерживает разные модели рейтов. Модель рейтов — это математика, преобразующая положение стика в скорость вращения в град/с. Три параметра — RCRate, Rate и Expo — определяют кривую модели рейтов.

Обычно благодаря этой математике стики менее чувствительны в центре и более чувствительны к краям.

Пилот может подстроить рейты под свой стиль полёта. Обычно:

- гонщики предпочитают более линейную кривую с максимальной скоростью вращения около 550–650 град/с
- фристайл обычно использует сочетание мягкой центральной зоны с высокой максимальной скоростью вращения (850–1200 град/с)
- кинематографичный полёт будет плавнее при более плоской центральной зоне.

К изменению рейтов нужно привыкнуть. Не спешите.

Betaflight поддерживает модели Actual, Quick, Betaflight, Raceflight и Kiss.

[Конвертер рейтов Metamarc](https://rates.metamarc.com), пожалуй, лучший конвертер и визуализатор, поддерживающий все модели рейтов, доступные сейчас в Betaflight.

## Actual Rates {#actual-rates}

Рейты «Actual» от @ctzsnooze появились в 4.2 и стали умолчанием Betaflight в 4.3. Старая модель «Betaflight» по-прежнему поддерживается. В Actual чувствительность в центре и максимальную скорость вращения можно задавать напрямую в град/с. Параметр expo сдвигает точку излома кривой, не влияя на чувствительность в центре и максимальную скорость. Каждый параметр полностью независим от других.

Чтобы сравнить Actual с рейтами Betaflight, есть решения для построения графиков от:

- [metamarc.com](https://rates.metamarc.com) — пожалуй, лучшее
- [ctzsnooze на Desmos](https://www.desmos.com/calculator/r5pkxlxhtb) (вся математика, но пользоваться сложно)
- [конвертер fpvrates](https://fpvrates.com/en/guides/convert-betaflight-rates/#converter) (Betaflight в Actual, сохраняет чувствительность в центре и максимальную скорость, показывает наибольшее отклонение кривой)
- [kmitchel ](https://kmitchel.github.io/) (похоже, не работает).

Подробнее о рейтах Actual см.:

- [Заметки по настройке 4.2](/docs/wiki/tuning/4-2-Tuning-Notes#new-rates-modes)
- [Github PR 9495](https://github.com/betaflight/betaflight/pull/9495)
- [Github PR 9506](https://github.com/betaflight/betaflight/pull/9506)

## Quick Rates {#quick-rates}

Quick rates от @illusionfpv позволяют задать чувствительность в центре как независимое значение, а значения Expo и Rate взаимодействуют друг с другом, определяя характер кривой экспоненты и максимальную скорость вращения.

Чтобы конвертировать между Betaflight и Quick Rates:

- [illusionfpv.github.io](https://illusionfpv.github.io/)

## Betaflight, Kiss и Raceflight {#betaflight-kiss-and-raceflight}

Максимальная скорость вращения и чувствительность в центре в моделях Betaflight, Kiss и Raceflight меняются при изменении любого из трёх значений модели.

Чтобы увидеть, чем эти системы рейтов отличаются друг от друга, и визуализировать получаемые чувствительность в центре и максимальную скорость, попробуйте один из этих визуализаторов:

- [metamarc.com](https://rates.metamarc.com) (да, уже упоминал, но это лучшее)
- [просмотр рейтов RaceFlight/Betaflight/KISS](https://apocolipse.github.io/RotorPirates/) от RotorPirates (конвертер не работает)
- [просмотр кривой и рейтов Betaflight](https://erikspen.github.io/betaflightratestuner) от erikspen

## FlightOne {#flightone}

- [FlightOne в Betaflight, численный конвертер рейтов](https://flightone.com/rates/)

## Списки рейтов {#rates-listings}

- [gist microraptor](https://gist.github.com/microraptor/52f01490f1c7aa86d91e8710556f123b) — типы рейтов и значения, которые использовали некоторые пилоты и применяли для конкретных задач летом 2021 года.
