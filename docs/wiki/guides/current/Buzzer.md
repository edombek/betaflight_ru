# Зуммер {#buzzer}

Betaflight поддерживает зуммер (пищалку), который используется для следующего:

- Тревоги о низком и критическом заряде аккумулятора (если включён контроль аккумулятора)
- Звуки армирования и дизарма (а также предупреждающие писки при армировании)
- Уведомление о завершении калибровки
- Писк по тумблеру TX-AUX — полезно, чтобы найти аппарат после падения
- Статус failsafe
- Смена режима полёта
- Смена профиля рейтов (через тумблер TX-AUX)

Если армирование и дизарм выполняются стиком, удержание стика в положении дизарма включает повторяющийся звук. Это можно использовать для поиска потерянной модели.

Три писка сразу после подачи питания на плату означают, что калибровка гироскопа успешно завершена. Betaflight калибрует гироскоп автоматически при каждом включении. Важно, чтобы коптер оставался неподвижным на земле, пока не прозвучат три писка, иначе калибровка гироскопа собьётся. Если заметно сдвинуть коптер во время калибровки, Betaflight это обнаружит и автоматически начнёт калибровку заново, когда коптер снова будет неподвижен. Из-за этого звук «трёх писков» задержится. Если сдвинуть коптер совсем чуть-чуть, калибровка гироскопа может оказаться неверной, и коптер может летать неправильно. В этом случае калибровку гироскопа можно выполнить вручную с помощью [стик-команды](Controls) или просто перезапустить питание платы.

Есть специальный звук армирования, если получен фикс GPS, и звук «ready», который звучит после получения фикса GPS (только один раз). Звук по тумблеру TX-AUX отсчитывает количество спутников (при наличии фикса GPS).

Команда CLI `play_sound` полезна для демонстрации звуков зуммера. Повторный ввод команды проигрывает разные звуки по очереди. Ввод команды с числовым параметром индекса (см. ниже) проигрывает соответствующий звук.

На платформах, где есть подключение зуммера, зуммер включён по умолчанию.

## Последовательности звуков {#tone-sequences}

Последовательности звуков зуммера (генерация прямоугольной волны) устроены так: 1-е, 3-е, 5-е и т. д. значения — задержки, сколько зуммер включён, а 2-е, 4-е, 6-е и т. д. — задержки, сколько он выключен. Задержки задаются в миллисекундах/10 (то есть 5 => 50 мс).

Доступные в Betaflight последовательности:

```
0    GYRO_CALIBRATED       20, 10, 20, 10, 20, 10	Gyro is calibrated
1    RX_LOST_LANDING       10, 10, 10, 10, 10, 40, 40, 10, 40, 10, 40, 40, 10, 10, 10, 10, 10, 70    SOS morse code
2    RX_LOST               50, 50		TX off or signal lost (repeats until TX is okay)
3    DISARMING             15, 5, 15, 5		Disarming the board
4    ARMING                30, 5, 5, 5		Arming the board
5    ARMING_GPS_FIX        5, 5, 15, 5, 5, 5, 15, 30	Arming and GPS has fix
6    BAT_CRIT_LOW          50, 2		Battery is critically low (repeats)
7    BAT_LOW               25, 50		Battery is getting low (repeats)
8    NULL                  multi beeps		GPS status (sat count)
9    RX_SET                10, 10		RX is set (when aux channel is set for beep or beep sequence how many satellites has found if GPS enabled)
10   ACC_CALIBRATION       5, 5, 5, 5		ACC inflight calibration completed
11   ACC_CALIBRATION_FAIL  20, 15, 35, 5	ACC inflight calibration failed
12   READY_BEEP            4, 5, 4, 5, 8, 5, 15, 5, 8, 5, 4, 5, 4, 5	GPS locked and copter ready
13   NULL                  multi beeps		Variable # of beeps (confirmation, GPS sat count, etc)
14   DISARM_REPEAT         0, 100, 10		Stick held in disarm position (after pause)
15   ARMED                 0, 245, 10, 5	Board is armed (after pause ; repeats until board is disarmed or throttle is increased)
```

## Поддерживаемые типы зуммеров {#types-of-buzzer-supported}

Зуммеры включаются и выключаются простым включением или выключением выходного пина GPIO на плате.
Это значит, что зуммер должен уметь сам генерировать звук, как только на него подано питание.

Зуммеры, которым нужен аналоговый сигнал или ШИМ, не работают: они будут щёлкать или вообще молчать.

Примеры заведомо рабочих зуммеров.

- [Hcm1205x Miniature Buzzer 5v](http://www.rapidonline.com/Audio-Visual/Hcm1205x-Miniature-Buzzer-5v-35-0055)
- [5V Electromagnetic Active Buzzer Continuous Beep](http://www.banggood.com/10Pcs-5V-Electromagnetic-Active-Buzzer-Continuous-Beep-Continuously-p-943524.html)
- [Radio Shack Model: 273-074 PC-BOARD 12VDC (3-16v) 70DB PIEZO BUZZER](http://www.radioshack.com/pc-board-12vdc-70db-piezo-buzzer/2730074.html#.VIAtpzHF_Si)
- [MultiComp MCKPX-G1205A-3700 TRANSDUCER, THRU-HOLE, 4V, 30MA](http://uk.farnell.com/multicomp/mckpx-g1205a-3700/transducer-thru-hole-4v-30ma/dp/2135914?CMP=i-bf9f-00001000)
- [3-24V Piezo Electronic Tone Buzzer Alarm 95DB](http://www.banggood.com/3-24V-Piezo-Electronic-Tone-Buzzer-Alarm-95DB-Continuous-Sound-p-919348.html)
