# VTX {#vtx}

Betaflight поддерживает управление модулями VTX.

## Системы VTX {#vtx-systems}

Текущая поддержка включает:

1. RTC6705, подключённый напрямую к процессору (возможно, через межплатный разъём, например SPRACINGF3NEO)
2. IRC Tramp
3. TBS SmartAudio

## Кнопка VTX {#vtx-button}

Если на вашем FC есть кнопка (не считая кнопки BOOT), её можно использовать для управления VTX.

На некоторых платах, например SPRacingF3NEO, есть и модуль VTX, и кнопка.
На других платах, например SPRacingF3MINI, есть несколько кнопок.

### Использование кнопки VTX {#vtx-button-usage}

Пока кнопка VTX удерживается, светодиод STATUS 2 мигает N раз в секунду, показывая действие, которое будет выполнено
при отпускании кнопки. Мигание начинается сразу после нажатия. Например, вы нажимаете кнопку, считаете вспышки
и отпускаете её в нужный момент.

| Длительность | Функция                             | Вспышек |
| ------------ | ----------------------------------- | ------- |
| 25 мс – 1 с  | Переключение канала                 | 4       |
| 1 с – 3 с    | Переключение диапазона              | 3       |
| 3 с – 5 с    | Переключение мощности и RF-мощности | 2       |
| 5 с и дольше | Сохранение настроек FC              | 1       |

Пример переключения мощности VTX:

```text
| 0 seconds      | 1 second      | 2 seconds    | 3 seconds     | 4 seconds     | 5 seconds     | 6 seconds or more |
|-HOLD BUTTON-----------------------------------|-RELEASE BUTTON-NOW------------|-RELEASED TOO LATE TO CHANGE POWER-|
| 4 Flashes      | 3 flashes     | 3 flashes    | 2 flashes     | 2 flashes     | 1 flash       | 1 flash           |
```

Кнопка VTX работает со ВСЕМИ системами VTX, включая встроенный RTC6705, Tramp и SmartAudio.

Если VTX можно выключить, то POWER 0 выключит VTX, а POWER 1 переведёт VTX в минимальную выходную мощность.
Если VTX нельзя выключить, то POWER 0 переведёт VTX в минимальную выходную мощность.

## Таблицы VTX {#vtx-tables}

### Загрузка таблиц VTX для конфигуратора {#download-vtx-tables-for-configurator}

Готовые файлы таблиц VTX доступны для загрузки и непосредственного использования в Betaflight Configurator:

- Щёлкните ссылку на файл правой кнопкой и выберите **Сохранить ссылку как**.
- В конфигураторе перейдите на вкладку **Video Transmitter** и используйте **Load from file**, чтобы загрузить сохранённый файл.
- Нажмите **Save**, чтобы записать таблицу VTX в полётный контроллер.

Короткое видео о том, как определить версию SmartAudio: https://youtu.be/eaSmoOPk9KY?t=65

Ключ `Debug[0]` SmartAudio:

| Значение | Смысл           |
| -------- | --------------- |
| 100      | SA 1.0          |
| 116      | SA 1.0 unlocked |
| 200      | SA 2.0          |
| 216      | SA 2.0 unlocked |
| 300      | SA 2.1          |
| 316      | SA 2.1 unlocked |

:::note
Таблицы SmartAudio для ЕС были обновлены 30 октября 2019 года, чтобы исправить неверные частоты для диапазонов F и R. Если вы используете более старую версию, переустановите таблицы.
:::

| Производители / модели, для которых используется этот файл                                                           | Файл                                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **Протокол IRC Tramp:**                                                                                              |                                                                                                                                           |
| IRC Tramp                                                                                                            | [IRC Tramp (USA)](/resources/vtx_tables/vtx_table_irc_tramp_us.json)                                                                      |
|                                                                                                                      | [IRC Tramp (EU)](/resources/vtx_tables/vtx_table_irc_tramp_eu.json)                                                                       |
| [MATEKSYS VTX-MINI](http://www.mateksys.com/?portfolio=vtx-mini#tab-id-6)                                            | [VTX-MINI (INT)](http://www.mateksys.com//Downloads/VTX/MATEK_VTX-mini.json)                                                              |
| [iFlight The Force Long Range](https://www.iflight-rc.com/index.php?route=product/product&path=24_75&product_id=732) | [Force LR (USA)](https://raw.githubusercontent.com/Maizzer/Betaflight-VTX-Tables/master/BTFL_vtxtable_iFlight_Force_Long_Range_-_US.json) |
| [RunCam TX200U](https://shop.runcam.com/runcam-tx200u/)                                                              | [IRC Tramp (USA)](https://runcamfcfiles.s3-us-west-2.amazonaws.com/vtxtable/betaflight/TX200U/runcam_tx200u_vtx_table_irc_tramp_us.json)  |
|                                                                                                                      | [IRC Tramp (EU)](https://runcamfcfiles.s3-us-west-2.amazonaws.com/vtxtable/betaflight/TX200U/runcam_tx200u_vtx_table_irc_tramp_eu.json)   |
| [RunCam TX100](https://shop.runcam.com/runcam-tx100-nano/)                                                           | [IRC Tramp (USA)](https://runcamfcfiles.s3-us-west-2.amazonaws.com/vtxtable/betaflight/TX100/runcam_tx100_vtx_table_irc_tramp_us.json)    |
|                                                                                                                      | [IRC Tramp (EU)](https://runcamfcfiles.s3-us-west-2.amazonaws.com/vtxtable/betaflight/TX100/runcam_tx100_vtx_table_irc_tramp_eu.json)     |
| [Speedy Bee TX800](https://www.speedybee.com/speedybee-tx800/)                                                       | [IRC Tramp (USA)](<https://speedybee.s3.amazonaws.com/vtxtable/betaflight/TX800/SpeedyBee-TX800(USA).json>)                               |
|                                                                                                                      | [IRC Tramp (EU)](<https://speedybee.s3.amazonaws.com/vtxtable/betaflight/TX800/SpeedyBee-TX800(EU).json>)                                 |
| [Speedy Bee TX500](https://www.speedybee.com/tx500/)                                                                 | [IRC Tramp (USA)](https://speedybee.s3.amazonaws.com/vtxtable/betaflight/TX500/speedybee_tx500_vtx_table_irc_tramp_us.json)               |
|                                                                                                                      | [IRC Tramp (EU)](https://speedybee.s3.amazonaws.com/vtxtable/betaflight/TX500/speedybee_tx500_vtx_table_irc_tramp_eu.json)                |
| **Протокол TBS SmartAudio:**                                                                                         |                                                                                                                                           |
| TBS (SA 1.0 использовалась только на устройствах TBS первого поколения)                                              | [SmartAudio 1.0 (USA)](/resources/vtx_tables/vtx_table_smart_audio_1_0_us.json)                                                           |
|                                                                                                                      | [SmartAudio 1.0 (EU)](/resources/vtx_tables/vtx_table_smart_audio_1_0_eu.json)                                                            |
| TBS (используется на большинстве VTX с поддержкой SmartAudio)                                                        | [SmartAudio 2.0 (USA)](/resources/vtx_tables/vtx_table_smart_audio_2_0_us.json)                                                           |
|                                                                                                                      | [SmartAudio 2.0 (EU)](/resources/vtx_tables/vtx_table_smart_audio_2_0_eu.json)                                                            |
| TBS (сейчас применимо только к последним моделям TBS, например EVO или Pro32)                                        | [SmartAudio 2.1 (USA)](/resources/vtx_tables/vtx_table_smart_audio_2_1_us.json)                                                           |
|                                                                                                                      | [SmartAudio 2.1 (EU)](/resources/vtx_tables/vtx_table_smart_audio_2_1_eu.json)                                                            |
| **Встроенный VTX:**                                                                                                  |                                                                                                                                           |
| Полётные контроллеры со встроенным VTX                                                                               | [RTC6705 (USA)](/resources/vtx_tables/vtx_table_rtc6705_us.json)                                                                          |
|                                                                                                                      | [RTC6705 (EU)](/resources/vtx_tables/vtx_table_rtc6705_eu.json)                                                                           |

### Настройка таблиц VTX через CLI {#setting-up-vtx-tables-via-cli}

Начиная с Betaflight 4.1.0 информация о диапазонах/каналах и уровнях мощности, необходимая для управления видеопередатчиками, больше не зашита в код,
а хранится в новой структуре под названием `vtxTable`.

Содержимое `vtxTable` нужно задавать вручную. Оно должно соответствовать аппаратуре, местным законам и правилам,
а также предпочтениям пользователя.

Содержимое таблицы можно посмотреть, введя в CLI команду `vtxtable`.
Пример:

```text
# vtxtable
vtxtable bands 5
vtxtable channels 8
vtxtable band 1 BOSCAM_A A FACTORY    0 5845 5825 5805 5785 5765 5745    0
vtxtable band 2 BOSCAM_B B FACTORY    0 5752 5771 5790 5809 5828 5847    0
vtxtable band 3 BOSCAM_E E FACTORY    0    0    0    0    0    0    0    0
vtxtable band 4 MYBAND   M CUSTOM  5745 5769    0 5806    0 5843    0    0
vtxtable band 5 RACEBAND R FACTORY    0    0    0 5769 5806 5843    0    0
vtxtable powerlevels 3
vtxtable powervalues  14 20 26
vtxtable powerlabels 25 100 400
```

#### Диапазоны и каналы {#bands-and-channels}

В примере выше 5 диапазонов, **у каждого есть название, односимвольное сокращение, флаг factory и восемь частот.**

Флаг factory определяет, как Betaflight общается с VTX.

**Когда флаг установлен в `FACTORY`, Betaflight отправляет VTX номер диапазона и канала.**
Затем VTX использует свою встроенную таблицу частот.
В этом режиме фактическое содержимое vtxtable **не** отправляется на VTX. Оно используется только для отображения в OSD и подобных местах.
Поэтому диапазоны с флагом `FACTORY` следует задавать в соответствии со встроенной таблицей частот VTX.

**Когда флаг установлен в `CUSTOM`, Betaflight отправляет VTX частоту, которую тот должен использовать.**
Этот режим использует содержимое таблицы и позволяет пользователю создавать собственные диапазоны с любыми частотами.
**Видеопередатчики без встроенной таблицы, например IRC Tramp или rtc6705, поддерживают только `CUSTOM`.**

Записи vtxtable можно заблокировать, задав их частоту равной 0. Это особенно полезно для диапазонов, установленных в `FACTORY`: слоты
нежелательных записей встроенной таблицы видеопередатчика можно обнулить, фактически отключив их.
В примере выше так было сделано, чтобы разрешить только частоты от 5725 до 5875 МГц, как поступил бы немецкий пилот, соблюдая
немецкие законы. Кроме того, диапазон Fatshark был заменён новым пользовательским.

В качестве отправной точки следующая таблица содержит часто используемые частоты:

```text
# This table should not be used as-is, but trimmed down according to local laws and regulations.
vtxtable band 1 BOSCAM_A A FACTORY 5865 5845 5825 5805 5785 5765 5745 5725
vtxtable band 2 BOSCAM_B B FACTORY 5733 5752 5771 5790 5809 5828 5847 5866
vtxtable band 3 BOSCAM_E E FACTORY 5705 5685 5665 5645 5885 5905 5925 5945
vtxtable band 4 FATSHARK F FACTORY 5740 5760 5780 5800 5820 5840 5860 5880
vtxtable band 5 RACEBAND R FACTORY 5658 5695 5732 5769 5806 5843 5880 5917
```

#### Уровни мощности {#power-levels}

Помимо частоты, видеопередатчикам также нужно знать, какую мощность использовать для передачи.
Показанный ранее пример содержит три уровня мощности, **у каждого есть значение и метка.** Метка показывается пользователю в OSD,
а значение отправляется на VTX.

Уровни мощности следует задавать в соответствии с используемой аппаратурой.

##### Для устройств IRC Tramp следует использовать: {#irc-tramp-devices-should-use}

```text
vtxtable powerlevels 5
vtxtable powervalues 25 100 200 400 600
vtxtable powerlabels 25 100 200 400 600
```

##### Для rtc6705 следует использовать: {#rtc6705-should-use}

```text
vtxtable powerlevels 2
vtxtable powervalues 1 2
vtxtable powerlabels MIN MAX
```

Учтите, что выключить устройства rtc6705 с помощью powervalues невозможно. Используйте вместо этого pitmode.

##### Для устройств SmartAudio V1.0 следует использовать: {#smartaudio-v10-devices-should-use}

```text
vtxtable powerlevels 4
vtxtable powervalues 7 16 25 40
vtxtable powerlabels 25 200 500 800
```

##### Для устройств SmartAudio V2.0 следует использовать: {#smartaudio-v20-devices-should-use}

```text
vtxtable powerlevels 4
vtxtable powervalues 0 1 2 3
vtxtable powerlabels 25 200 500 800
```

##### Устройства SmartAudio V2.1 различаются в зависимости от модели. Проверьте сайт производителя. {#smartaudio-v21-devices-vary-depending-on-their-model-check-the-manufacturers-website}

Для этих устройств `powervalues` — это выходная мощность в дБм.

Чтобы узнать доступные уровни мощности у VTX SmartAudio 2.1, введите команду `vtx_info` без параметров. Она сообщит доступные настройки мощности:

```text
# vtx_info
level 14 dBm, power 25 mW
level 20 dBm, power 100 mW
level 26 dBm, power 400 mW
```

Например:

[TBS Unify Pro32 Nano 5G8](https://www.team-blacksheep.com/products/prod:unifypro32_nano):

```text
vtxtable powerlevels 3
vtxtable powervalues 14 20 26
vtxtable powerlabels 25 100 400
```

[TBS Unify Pro 5G8 HV - Race 2 (MMCX)](https://www.team-blacksheep.com/products/prod:unify_pro_hv_race2_m):

```text
vtxtable powerlevels 3
vtxtable powervalues 13 20 26
vtxtable powerlabels 25 100 400
```

[TBS Unify Pro32 HV (MMCX)](https://www.team-blacksheep.com/products/prod:unifypro32_hv):

```text
vtxtable powerlevels 4
vtxtable powervalues 14 20 26 30
vtxtable powerlabels 25 100 400 1W
```

[TBS Unify EVO](https://www.team-blacksheep.com/products/prod:tbs_unify_evo):

```text
vtxtable powerlevels 4
vtxtable powervalues 14 20 26 29
vtxtable powerlabels 25 100 400 800
```

Уровни мощности можно не указывать. Это полезно для соблюдения местных законов и правил.
Кроме того, метки мощности (но не значения!) могут быть любой строкой из трёх символов.
Например, TBS Unify EVO будет работать и с такой конфигурацией:

```text
vtxtable powerlevels 2
vtxtable powervalues 20 26
vtxtable powerlabels .1W .4W
```

#### Полные примеры {#complete-examples}

##### Устройство IRC Tramp {#irc-tramp-device}

```text
# This example enables a lot of power levels and channels.
# Almost nobody will be able to legally use this without modification.
# Check your local laws and regulations before use!
vtxtable bands 5
vtxtable channels 8
vtxtable band 1 BOSCAM_A A CUSTOM 5865 5845 5825 5805 5785 5765 5745 5725
vtxtable band 2 BOSCAM_B B CUSTOM 5733 5752 5771 5790 5809 5828 5847 5866
vtxtable band 3 BOSCAM_E E CUSTOM 5705 5685 5665 5645 5885 5905 5925 5945
vtxtable band 4 FATSHARK F CUSTOM 5740 5760 5780 5800 5820 5840 5860 5880
vtxtable band 5 RACEBAND R CUSTOM 5658 5695 5732 5769 5806 5843 5880 5917
vtxtable powerlevels 5
vtxtable powervalues 25 100 200 400 600
vtxtable powerlabels 25 100 200 400 600
```

##### Устройство SmartAudio 1.0 {#smartaudio-10-device}

```text
# This example enables a lot of power levels and channels.
# Almost nobody will be able to legally use this without modification.
# Check your local laws and regulations before use!
vtxtable bands 5
vtxtable channels 8
vtxtable band 1 BOSCAM_A A FACTORY 5865 5845 5825 5805 5785 5765 5745 5725
vtxtable band 2 BOSCAM_B B FACTORY 5733 5752 5771 5790 5809 5828 5847 5866
vtxtable band 3 BOSCAM_E E FACTORY 5705 5685 5665 5645 5885 5905 5925 5945
vtxtable band 4 FATSHARK F FACTORY 5740 5760 5780 5800 5820 5840 5860 5880
vtxtable band 5 RACEBAND R FACTORY 5658 5695 5732 5769 5806 5843 5880 5917
vtxtable powerlevels 4
vtxtable powervalues 7 16 25 40
vtxtable powerlabels 25 200 500 800
```

##### Устройство SmartAudio 2.0 {#smartaudio-20-device}

```text
# This example enables a lot of power levels and channels.
# Almost nobody will be able to legally use this without modification.
# Check your local laws and regulations before use!
vtxtable bands 5
vtxtable channels 8
vtxtable band 1 BOSCAM_A A FACTORY 5865 5845 5825 5805 5785 5765 5745 5725
vtxtable band 2 BOSCAM_B B FACTORY 5733 5752 5771 5790 5809 5828 5847 5866
vtxtable band 3 BOSCAM_E E FACTORY 5705 5685 5665 5645 5885 5905 5925 5945
vtxtable band 4 FATSHARK F FACTORY 5740 5760 5780 5800 5820 5840 5860 5880
vtxtable band 5 RACEBAND R FACTORY 5658 5695 5732 5769 5806 5843 5880 5917
vtxtable powerlevels 4
vtxtable powervalues 0 1 2 3
vtxtable powerlabels 25 200 500 800
```

##### Устройство SmartAudio 2.1 {#smartaudio-21-device}

```text
# This example enables a lot of power levels and channels.
# Almost nobody will be able to legally use this without modification.
# Check your local laws and regulations before use!
vtxtable bands 5
vtxtable channels 8
vtxtable band 1 BOSCAM_A A FACTORY 5865 5845 5825 5805 5785 5765 5745 5725
vtxtable band 2 BOSCAM_B B FACTORY 5733 5752 5771 5790 5809 5828 5847 5866
vtxtable band 3 BOSCAM_E E FACTORY 5705 5685 5665 5645 5885 5905 5925 5945
vtxtable band 4 FATSHARK F FACTORY 5740 5760 5780 5800 5820 5840 5860 5880
vtxtable band 5 RACEBAND R FACTORY 5658 5695 5732 5769 5806 5843 5880 5917
vtxtable powerlevels 4
vtxtable powervalues 14 20 26 30
vtxtable powerlabels 25 100 400 1W
```

##### rtc6705 {#rtc6705}

```text
# This example enables a lot of power levels and channels.
# Almost nobody will be able to legally use this without modification.
# Check your local laws and regulations before use!
vtxtable bands 5
vtxtable channels 8
vtxtable band 1 BOSCAM_A A CUSTOM 5865 5845 5825 5805 5785 5765 5745 5725
vtxtable band 2 BOSCAM_B B CUSTOM 5733 5752 5771 5790 5809 5828 5847 5866
vtxtable band 3 BOSCAM_E E CUSTOM 5705 5685 5665 5645 5885 5905 5925 5945
vtxtable band 4 FATSHARK F CUSTOM 5740 5760 5780 5800 5820 5840 5860 5880
vtxtable band 5 RACEBAND R CUSTOM 5658 5695 5732 5769 5806 5843 5880 5917
vtxtable powerlevels 2
vtxtable powervalues 1 2
vtxtable powerlabels MIN MAX
```

#### Pitmode {#pitmode}

Pitmode отделён от vtxTable. Для pitmode не нужно создавать уровень мощности.
Pitmode можно управлять разными способами, включая OSD, AUX-тумблеры и lua-скрипты.

У некоторых видеопередатчиков есть ограничения на его использование. Например, устройства SmartAudio V1.0 и V2.0 могут войти в pitmode только при включении.
Betaflight может вывести эти устройства из pitmode, но не может ввести их в него.

Устройства rtc6705 не поддерживают настоящий сверхмаломощный pitmode. Вместо этого, если плата это поддерживает, pitmode полностью выключает устройства rtc6705.

## Настройки VTX в CLI {#vtx-cli-settings}

Начиная с Betaflight 3.3.0 приведённые ниже настройки CLI можно использовать для конфигурирования адресуемых видеопередатчиков (например,
[TBS SmartAudio](/docs/wiki/guides/current/SmartAudio) и [IRC Tramp](/docs/wiki/guides/current/IRC-Tramp)),
подключённых к полётному контроллеру.

При запуске настройки применяются к передатчику. Если видеоконфигурация изменена через
[CMS-меню OSD](/docs/wiki/guides/current/SmartAudio) или через MSP (lua-скрипты smartport для Taranis/OpenTX
[lua scripts](https://github.com/betaflight/betaflight-tx-lua-scripts)), настройки обновляются.

Одно из полезных применений этих настроек — задание частоты через USB/CLI, когда видеопередатчик не включён.
После сохранения и перезапуска питания система запустится на новой частоте.

Есть настройка `vtx_freq`, которая работает так: если `vtx_band=0` и `vtx_freq!=0`, то значение `vtx_freq` (в МГц) будет
задано на передатчике при запуске. Если оба равны нулю, настройки игнорируются. Если `vtx_band!=0` и видеопередатчик
подключён, `vtx_freq` будет установлен в текущее значение частоты (в МГц) при запуске.

:::note
Такие настройки, как `vtx_band`, `vtx_channel` и `vtx_power`, актуальны для версий Betaflight до 4.1, в которых эти значения по умолчанию были зашиты. В Betaflight 4.1 и новее нужно настроить [таблицу VTX](#vtx-tables), чтобы управлять VTX, задав собственные диапазоны, каналы и настройки мощности в соответствии с местными правилами.
:::

**`vtx_band = #`**
Допустимый диапазон: 0 - 5
0=пользовательский, 1=A, 2=B, 3=E, 4=F(Airwaves/Fatshark), 5=Raceband

**`vtx_channel = #`**
Допустимый диапазон: 1 - 8

**`vtx_power = #`**
Допустимый диапазон: 0 - 5
для SmartAudio: 0=25мВт, 1=25мВт, 2=200мВт, 3=500мВт, 4=800мВт
для TBS Unify Nano: 0=25мВт, 1=25мВт, 2=50мВт
для IRC-Tramp: 0=25мВт, 1=25мВт, 2=100мВт, 3=200мВт, 4=400мВт, 5=600мВт

**`vtx_low_power_disarm = ON|OFF`**
Если ON и полётный контроллер дизармлен, выходная мощность видеопередатчика будет установлена в минимальное значение (`vtx_power=1`).
Иначе выходная мощность видеопередатчика будет установлена в заданное значение `vtx_power`.
Примечание: если сработал failsafe приёмника, выходная мощность не будет снижена.

**`vtx_freq = ####`**
Допустимый диапазон: 0 - 5999
если `vtx_band!=0` и VTX подключён, показывает текущую частоту в МГц
если `vtx_band==0`, задаёт частоту в МГц
если `vtx_band==0` и `vtx_freq==0`, настройки не будут отправлены на VTX

Например, чтобы настроить VTX на диапазон F и канал 6 (5840 МГц), введите в CLI:

```text
set vtx_band = 4
set vtx_channel = 6
save
```

Конфигурация VTX не изменится до выполнения `save` и перезапуска. Если всё прошло успешно, ввод `get vtx_freq` покажет текущую частоту в МГц.

**Таблица частот:**

| Диапазон                               | Кан. 1 | Кан. 2 | Кан. 3 | Кан. 4 | Кан. 5 | Кан. 6 | Кан. 7 | Кан. 8 |
| -------------------------------------- | ------ | ------ | ------ | ------ | ------ | ------ | ------ | ------ |
| Диапазон 1 (A: Boscam A / TBS / RC305) | 5865   | 5845   | 5825   | 5805   | 5785   | 5765   | 5745   | 5725   |
| Диапазон 2 (B: Boscam B)               | 5733   | 5752   | 5771   | 5790   | 5809   | 5828   | 5847   | 5866   |
| Диапазон 3 (E: Boscam E / DJI)         | 5705   | 5685   | 5665   | 5645   | 5885   | 5905   | 5925   | 5945   |
| Диапазон 4 (F: IRC NexWave / Fatshark) | 5740   | 5760   | 5780   | 5800   | 5820   | 5840   | 5860   | 5880   |
| Диапазон 5 (R: Raceband)               | 5658   | 5695   | 5732   | 5769   | 5806   | 5843   | 5880   | 5917   |

### Смена мощности VTX с помощью AUX-канала {#changing-vtx-power-with-an-aux-channel}

Команда CLI `vtx` сопоставляет AUX-каналы с диапазоном, каналом и настройками мощности VTX:

```text
vtx <index> <aux_channel> <vtx_band> <vtx_channel> <vtx_power> <start_range> <end_range>
```

Значение `aux_channel` считается с нуля (0 = Aux1, 1 = Aux2 и т. д.).

Например, следующая конфигурация назначает трёхпозиционный тумблер на Aux3 для переключения между уровнями мощности 1, 2 и 3:

```text
vtx 0 2 0 0 1 900 1200
vtx 1 2 0 0 2 1300 1700
vtx 2 2 0 0 3 1800 2100
```

Когда `vtx_band`, `vtx_channel` или `vtx_power` установлены в 0, текущая настройка остаётся без изменений — в примере выше меняется только мощность, но не диапазон и не канал.

Если включён Low Power Disarm, он переопределит изменения, сделанные командой `vtx`.

Включите элемент OSD **VTX Channel** на вкладке OSD, чтобы отображать текущий канал и уровень мощности VTX.
