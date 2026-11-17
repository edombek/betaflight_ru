# Профили (они же профили ПИД) {#profiles-aka-pid-profiles}

Профиль — это набор настроек, связанных с производительностью: значений ПИД, настроек фильтров, Anti Gravity, Crash Recovery и т. д. Сейчас поддерживаются 3 профиля. Профиль по умолчанию — профиль 1 (`profile 0` в CLI).

Профили дают ещё один способ настройки ПИД или фильтров (сейчас только фильтров Dterm). Допустим, в профиле 1 могут быть настройки по умолчанию, на которые можно положиться, чтобы подняться в воздух и не повредить моторы. Но хочется попробовать Dterm Bi-quad вместо PT1, увеличить P или уменьшить D, не жертвуя днём полётов. Профили идеально подходят для этого: редактируйте любой профиль за столом и выбирайте профиль в поле. Квадрокоптер летает не идеально — просто верните свой профиль и продолжайте летать.

## Смена профилей {#changing-profiles}

Профили можно выбирать в приложении Betaflight, через CLI, OSD или комбинациями стиков. После выбора изменения настроек можно вносить и сохранять в активный профиль. Стоит также упомянуть: выбранный профиль остаётся активным даже после перезапуска питания.

Приложение Betaflight (GUI): на вкладке PID Tuning > выберите профиль в выпадающем меню. После выбора профиль активируется для текущего использования. Все изменения сохраняются при нажатии кнопки Save.

OSD: откройте CMS (рыскание влево + тангаж вверх) > выберите `Profiles` > измените `PID Prof`.

Комбинации стиков: в дизарме используйте следующие стик-команды для выбора профиля. Светодиод статуса на FC мигнёт при смене профиля.

| Профиль | Газ  | Рыскание | Тангаж | Крен   |
| ------- | ---- | -------- | ------ | ------ |
| 0       | Вниз | Влево    | Центр  | Влево  |
| 1       | Вниз | Влево    | Вверх  | Центр  |
| 2       | Вниз | Влево    | Центр  | Вправо |

CLI: команда `profile` меняет профиль:

```
profile <index>
```

Чтобы сохранить изменения конфигурации:

```
save
```

## Профили рейтов {#rate-profiles}

Профиль рейтов — это набор настроек, связанных с рейтами. Эти профили хранят настройки типа рейтов, RC Rate, Super Rate, Expo для тангажа, крена и рыскания, а также настройки Throttle Expo и TPA.

До BetaFlight 3.2 профили и профили рейтов были связаны. У каждого профиля был свой набор из 3 профилей рейтов. Всего получалось до 9 профилей рейтов.
Betaflight 3.2 разорвал эту связь, дав нам независимые профили и профили рейтов. Теперь выбор профилей рейтов не зависит от профилей. При этом было только 3 профиля рейтов.
BetaFlight 3.3 > число профилей рейтов выросло с 3 до 6.

### Смена профилей рейтов {#changing-rate-profiles}

Профили рейтов можно выбирать через GUI, CLI, OSD или AUX-канал. После выбора (как и с профилями) изменения настроек можно вносить и сохранять в активный профиль рейтов. Кроме того, при смене профиля рейтов он останется активным даже после перезапуска питания, кроме случая с AUX-каналом. При загрузке BetaFlight активный профиль выбирается по положению AUX-канала.

Приложение Betaflight (GUI): нажмите вкладку PID Tuning > выберите профиль рейтов в выпадающем меню. После выбора любые изменения настроек и нажатие Save сохранятся в выбранный профиль рейтов. Выбор профиля рейтов также активирует его для текущего использования.

OSD: откройте CMS (рыскание влево + тангаж вверх) > выберите `Profiles` > измените `Rate Prof`. Не забудьте Save + Exit или Save + Reboot, чтобы сохранить настройки.

AUX-канал (регулировки в полёте): сначала нужно настроить регулировки в приложении Betaflight. На аппаратуре должен быть свободный AUX-канал.  
Включите Expert Mode в приложении > нажмите Adjustments
Нажмите ползунок в строке If enable. Выберите номер AUX-канала.
В качестве Range выберите весь диапазон от 900 до 2100. В выпадающем меню выберите Rate Profile Selection. Via Channel — тот же AUX-канал.

CLI: команда `rateprofile` меняет профиль:

```
rateprofile <index>
```

Чтобы сохранить изменения конфигурации:

```
save
```

## Резервное копирование профилей и профилей рейтов {#backing-up-profiles-and-rate-profiles}

Сейчас создание резервной копии в приложении Betaflight сохраняет только активный профиль и профиль рейтов. Поэтому лучший способ увидеть и сохранить все профили — использовать CLI.

### Использование diff и dump для вывода только профилей {#using-diff-and-dump-to-output-only-profiles}

Используйте эти команды, чтобы просмотреть и сохранить полные активные профили (включая настройки по умолчанию): `dump profile` и `dump rates`
Чтобы увидеть все настроенные профили, добавьте переменную `all`: `dump all` и `diff all`
Используйте эти команды, чтобы просмотреть и сохранить отличия активных профилей от настроек по умолчанию: `diff profile` и `diff rates`

Примеры:

```
# diff rates

# rateprofile
rateprofile 0

set roll_rc_rate = 200
set pitch_rc_rate = 200
set yaw_rc_rate = 200
set roll_expo = 50
set pitch_expo = 50
set yaw_expo = 90

# dump rates

# rateprofile
rateprofile 0

set thr_mid = 50
set thr_expo = 0
set rates_type = BETAFLIGHT
set roll_rc_rate = 200
set pitch_rc_rate = 200
set yaw_rc_rate = 200
set roll_expo = 50
set pitch_expo = 50
set yaw_expo = 90
set roll_srate = 70
set pitch_srate = 70
set yaw_srate = 70
set tpa_rate = 10
set tpa_breakpoint = 1650
set throttle_limit_type = OFF
set throttle_limit_percent = 100

# diff profile

# profile
profile 0

set p_pitch = 40
set d_pitch = 26
set p_roll = 20
set d_roll = 13
set p_yaw = 80

# dump profile

# profile
profile 0

set dterm_lowpass_type = PT1
set dterm_lowpass_hz = 100
set dterm_lowpass2_hz = 200
set dterm_notch_hz = 0
set dterm_notch_cutoff = 160
set vbat_pid_gain = OFF
set pid_at_min_throttle = ON
set anti_gravity_mode = SMOOTH
set anti_gravity_threshold = 250
set anti_gravity_gain = 5000
set feedforward_transition = 0
set acc_limit_yaw = 100
set acc_limit = 0
set crash_dthreshold = 50
set crash_gthreshold = 400
set crash_setpoint_threshold = 350
set crash_time = 500
set crash_delay = 0
set crash_recovery_angle = 10
set crash_recovery_rate = 100
set crash_limit_yaw = 200
set crash_recovery = OFF
set iterm_rotation = ON
set smart_feedforward = OFF
set iterm_relax = OFF
set iterm_relax_type = GYRO
set iterm_relax_cutoff = 11
set iterm_windup = 40
set iterm_limit = 150
set pidsum_limit = 500
set pidsum_limit_yaw = 400
set yaw_lowpass_hz = 0
set throttle_boost = 5
set throttle_boost_cutoff = 15
set acro_trainer_angle_limit = 20
set acro_trainer_lookahead_ms = 50
set acro_trainer_debug_axis = ROLL
set acro_trainer_gain = 75
set p_pitch = 40
set i_pitch = 50
set d_pitch = 26
set f_pitch = 60
set p_roll = 20
set i_roll = 45
set d_roll = 13
set f_roll = 60
set p_yaw = 80
set i_yaw = 45
set d_yaw = 0
set f_yaw = 60
set p_level = 50
set i_level = 50
set d_level = 75
set level_limit = 55
set horizon_tilt_effect = 75
set horizon_tilt_expert_mode = OFF
set abs_control_gain = 0
set abs_control_limit = 90
set abs_control_error_limit = 20
```

```
# profile
profile 0

set dterm_lowpass_hz = 0
set dterm_lowpass2_hz = 0
set dterm_notch_cutoff = 0
set p_pitch = 40
set d_pitch = 26
set p_roll = 20
set d_roll = 13
set p_yaw = 80

# profile
profile 1

set dterm_lowpass_type = BIQUAD
set dterm_notch_cutoff = 0

# profile
profile 2

set dterm_notch_cutoff = 0

# restore original profile selection
profile 2

# rateprofile
rateprofile 0

set roll_rc_rate = 200
set pitch_rc_rate = 200
set yaw_rc_rate = 200
set roll_expo = 50
set pitch_expo = 50
set yaw_expo = 90

# rateprofile
rateprofile 1


# rateprofile
rateprofile 2


# rateprofile
rateprofile 3

set thr_expo = 25
set roll_rc_rate = 155
set tpa_breakpoint = 1500

# rateprofile
rateprofile 4


# rateprofile
rateprofile 5


# restore original rateprofile selection
rateprofile 3
```
