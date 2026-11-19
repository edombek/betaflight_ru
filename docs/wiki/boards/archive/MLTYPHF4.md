# MotoLab Typhoon F4 {#motolab-typhoon-f4}

![](http://gdurl.com/GGSY)
![](http://gdurl.com/9Idm)
![](https://static.rcgroups.net/forums/attachments/4/5/2/0/2/8/a10021635-46-IMG_20170507_155528.jpg)

[Видео о MotoLab Typhoon F4 и VTX](https://www.youtube.com/watch?v=h0VcUPcgi8A)

## Описание {#description}

Полноценная система FC, PDB, VTX, OSD и microSD на процессоре F4, размещённая на двух платах с минимумом проводки.

## Аппаратное обеспечение {#hardware}

### Полётный контроллер Typhoon F4: {#typhoon-f4-flight-controller}

- Версия Tempest на STM32F4 с частотой 168 МГц
- PDB на 100+ A с датчиком тока моторов на 200A
- Гироскоп/акселерометр MPU6000 на шине SPI
- До 4 последовательных портов плюс USB
- До 6 выходов моторов DShot
- Инверторы последовательных сигналов для SBUS и S.PORT
- Стабилизатор 5V 1.5A с LC-фильтром 5V для VTX и камеры
- Разъёмное подключение к плате VTX
- Размер платы 38x40 мм, расстояние между крепёжными отверстиями 30.5 мм
- Совместимость с LiPo 2S–6S

- Typhoon F4 совместим с Betaflight через новый таргет платы MLTYPHF4.
- Плата F4 соединяется с платой VTX напрямую, без внешней проводки между ними.

### VTX Typhoon: {#typhoon-vtx}

- Видеопередатчик на 40 каналов с переключением мощности 25/200/500 мВт
- OSD Betaflight
- Слот microSD для Blackbox
- Прямое подключение к камере и антенне с помощью доступных фирменных кабелей
- Сквозной разъём для джойстика камеры
- Плата 38x38 мм с расстоянием между крепёжными отверстиями 30.5 мм

- VTX Typhoon — самостоятельная видеосистема, работающая от отфильтрованного 5V, которое подаёт Typhoon F4. Видеосигнал изолирован от распределения питания PDB, что даёт более чистое видео.

- Плата VTX соединяется с платой контроллера F4 напрямую, без внешней проводки между ними.

- Примечание: плата VTX не питается от USB. Плату НЕЛЬЗЯ питать от LiPo без подключённой антенны.

- VTX показывает экран, заполненный буквой «V», пока не загружен шрифт. Используйте кнопку «Upload Font» на вкладке VTX конфигуратора и выберите шрифт. Во время загрузки VTX должен питаться от LiPo.

Управление VTX осуществляется через функции OSD BetaFlight с помощью аппаратуры. Для VTX нужно загрузить шрифт через менеджер шрифтов в приложении Betaflight. Единственное другое управление — переключатели выбора мощности. Их настройки:

- SW1 ВКЛ, SW2 ВКЛ — 25 мВт
- SW1 ВЫКЛ, SW2 ВКЛ — 200 мВт
- SW1 ВЫКЛ, SW2 ВЫКЛ — 500 мВт

VTX также можно настроить при питании от USB (сам VTX не питается) в конфигураторе командами CLI vtx_band и vtx_channel.

Значения (1–5) для vtx_band в CLI:

- 1: Boscam A
- 2: Boscam B
- 3: Boscam E
- 4: Fatshark
- 5: Raceband

Значения vtx_channel — от 1 до 8 для каналов 1–8.

### Источники {#sources}

- [RocketCityFPV](http://www.rocketcityfpv.com/Motolab-TyphoonF4-Flight-Controller_p_77.html)
- [DefianceRC](https://www.defiancerc.com/collections/flight-controller/products/motolab-typhoon-f4-flight-controller-vtx-combo)
- [65Drones](https://www.65drones.com/products/motolab-typhoon-f4-flight-controller-and-typhoon-vtx)

### Прошивка {#firmware}

- Таргет прошивки: MLTYPHF4

Таргет MLTYPHF4 включён в Betaflight 3.2 и более новые релизы.

### Распиновка {#pinout}

https://www.rcgroups.com/forums/showatt.php?attachmentid=10039116&d=1494799003

## Производители и дистрибьюторы {#manufacturers-and-distributors}

Производитель — MotoLab.

## Разработчики {#designers}

Moto Moto

## Сопровождающие {#maintainers}

Moto Moto
_(добавьте своё имя, если вы помогаете тестировать или пишете код для этой платы)_

## Похожие таргеты {#similar-targets}

[MotoLab Tempest F4](MLTEMPF4)

## FAQ и известные проблемы {#faq--known-issues}

#### Не удаётся нормально подключиться в режиме DFU! {#i-cant-get-it-to-connect-properly-in-dfu-mode}

Есть две причины, по которым плата может не определяться как нужное устройство:

1. Прошивка повреждена или загружен неверный файл. При запуске должен мигать красный светодиод, а если прошивка работает — он должен мигать при отклонении платы от горизонтали. Если этого нет, принудительно включите режим DFU перемычками загрузки и перепрошейте с включённым параметром «No reboot sequence».

2. Установлены неверные драйверы. Для установки только драйвера режима DFU следует использовать Zadig. Подключитесь в режиме DFU с перемычками загрузки и установите драйвер, указанный в сообщении #1. Для режима VCP должны работать стандартные драйверы Windows.

#### как настроить VTX, например сменить каналы? {#how-do-i-configure-the-vtx-like-change-channels}

Команды стиками показаны на стартовом экране OSD. Газ в середине, рыскание влево, крен по центру, тангаж вверх.

#### Можно ли управлять мощностью, диапазоном и каналом стекируемого VTX Typhoon через аппаратуру/очки? Спрашиваю, потому что выбираю между ним и TBS Unify со SmartAudio. Я нашёл упоминания только об управлении мощностью переключателями, а диапазоном/каналом — командами CLI. {#can-the-typhoons-stackable-vtxs-power-band-and-channel-be-controlledadjusted-via-the-radiogoggles-asking-because-im-trying-to-decide-between-it-and-a-tbs-unify-which-has-smartaudio-could-only-see-reference-to-controlling-the-power-via-dipswitches-and-bandchannel-via-cli-commands}

Диапазон и канал Typhoon выбираются через OSD Betaflight или CLI. Мощность выбирается переключателями, хотя в OSD есть настройка мощности, влияющая на усиление предусилителя RF, а не на выходной усилитель мощности.

Контроллер Typhoon предназначен именно для работы с этим VTX. К другим VTX его подключить непросто. Tempest F4 специально рассчитан на Unify Pro и поставляется с соответствующим кабелем. У Tempest OSD и SD-карта тоже на плате контроллера. Если хотите использовать Unify, берите Tempest F4.

## Другие ресурсы {#other-resources}

Руководства по настройке:
См. сообщение #2 в этой теме:
https://www.rcgroups.com/forums/showthread.php?2537379-MotoLab-Board-Setup-and-Troubleshooting
Подробнее в этой теме:
https://www.rcgroups.com/forums/showthread.php?2715556-MotoLab-Flight-Controllers

Плата застряла в режиме «unknown device»? Посмотрите это сообщение:
https://www.rcgroups.com/forums/showpost.php?p=37567682&postcount=3053

Видеообзор Joshua Bardwell: [Review](https://www.youtube.com/watch?v=dD7Hla63Xho)
