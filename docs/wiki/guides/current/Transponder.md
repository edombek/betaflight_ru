# Транспондер {#transponder}

Betaflight поддерживает генерацию сигналов гоночного транспондера на совместимых target.

Подключение ИК-светодиода зависит от конкретного target. Обратитесь к справочному руководству для своего FC.

Betaflight поддерживает несколько поставщиков протоколов транспондера.

## Провайдер iLap {#ilap-provider}

### Ссылки: {#links}

Сайт: http://www.rclapcounter.com/
Контакт: cs@rclapcounter.com

### Описание: {#description}

iLap — коммерческая система, использующая 6-байтовые коды транспондера и несущую 460 кГц.

Коды транспондера вводятся в Betaflight App > вкладка Transponder как 12 шестнадцатеричных цифр.

Коды теоретически уникальны. Коды получают для iLap или они поставляются с некоторыми полётными контроллерами.

![Провайдер iLap](Screenshots/Provider%20iLap.png)

## Провайдер ArcTimer {#arctimer-provider}

### Ссылки: {#links-1}

[Сайт](http://www.arcitimer.com)
контакт: info@arcitimer.com

### Описание: {#description-1}

Arctimer — коммерческая система, использующая 9-байтовые коды транспондера и несущую 42 кГц.

Всего существует 9 уникальных кодов Arctimer. Коды выбираются из списка в Betaflight App > вкладка Transponder.

![Провайдер ArcTimer](Screenshots/Provider%20ArcTimer.png)

## Провайдер EasyRaceLapTimer (ERLT) {#easyracelaptimer-erlt-provider}

### Ссылки: {#links-2}

[Сайт](http://www.easyracelaptimer.com/)
[Facebook](https://www.facebook.com/groups/1015588161838713/)
[RCGroups](https://www.rcgroups.com/forums/showthread.php?2538917-EasyRaceLapTimer-open-source-and-open-hardware-FPV-racing-lap-time-tracking-system)
[GitHub](https://github.com/polyvision/EasyRaceLapTimer)

### Описание {#description-2}

EasyRaceLapTimer — система с открытым исходным кодом, использующая 6-битные коды транспондера и несущую 38 кГц.

Существует 64 уникальных кода ERLT. Коды выбираются из списка в Betaflight App > вкладка Transponder.

![Провайдер ELRT](Screenshots/Provider%20ERLT.png)
