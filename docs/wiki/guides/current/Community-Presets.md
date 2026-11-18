# Пресеты сообщества {#community-presets}

### Пресеты ниже — _**от сообщества и для сообщества**_. Вы увидите версию BF, для которой предназначен пресет, и имя пилота, опубликовавшего свои рекомендованные пресеты. Мы приглашаем участников сообщества делиться собственными пресетами на этой странице. Для этого достаточно аккаунта на Github. Приятного полёта! {#the-below-presets-are-_by-the-community-for-the-community_-you-will-see-the-bf-version-the-preset-is-targeted-toward-and-the-pilots-name-who-published-their-recommended-presets-we-encourage-community-members-to-provide-their-own-presets-on-this-page-to-do-so-you-simply-need-a-github-account-enjoy}

### ВАЖНО: Эти настройки НЕ предоставлены и НЕ одобрены проектом Betaflight. Это примеры, которые помогли другим для их конкретного квада. ОНИ МОГУТ НЕ ПОДОЙТИ ВАШЕМУ КВАДУ! Лучше изучить похожие на вашу конфигурации и почерпнуть идеи о возможных направлениях настройки, чем слепо копировать чужие настройки. Всегда тестируйте осторожно и безопасно. {#important-these-settings-are-not-provided-or-endorsed-by-the-betaflight-project-they-are-examples-that-others-have-found-helpful-for-their-particular-quad-they-may-not-be-suitable-for-your-quad-a-better-use-might-be-to-examine-similar-configurations-to-yours-and-get-ideas-on-possible-tuning-directions-rather-than-blindly-copypasting-someone-elses-settings-always-test-carefully-and-safely}

Чтобы использовать пресет, просто скопируйте команды CLI пресета на вкладку CLI в Betaflight App. После вставки введите "save" и нажмите [enter]. Это загрузит настройки пресета, которые вы (в основном) сможете увидеть на вкладках Betaflight App.

# BF 4.2 {#bf-42}

Betaflight 4.2 с configurator 10.7 вводит значительные и полезные функции для настройки, многие из которых настоятельно рекомендуются.

К таким функциям относятся компенсация просадки VBat, интерполяция Feed Forward, исправленная работа I-Term Relax по уставке и улучшения времени цикла, позволяющие выполнять более стабильные расчёты фильтрации.
Существующие функции также можно использовать для получения более производительных и надёжных настроек, включая DMin/Boost Gain & Advance, TPA и линеаризацию тяги.

Компенсация просадки VBat — функция, которая стремится обеспечить одинаковый отклик моторов во всём рабочем диапазоне напряжения батареи: она немного снижает пиковый выход моторов из микшера при высоком напряжении и повышает эти значения по мере просадки. Это настоятельно рекомендуемая функция, хотя если вы полагаетесь на «ощущение просадки» как признак скорой посадки или беспокоитесь о повреждении батарей, особенно 6S на относительно эффективных аппаратах, можно использовать значения ниже 100, чтобы получить большинство преимуществ и небольшой дополнительный начальный «рывок» на полностью заряженных батареях, например vbat_sag_comp = 70.

Интерполяция Feed Forward (FF) улучшена: она использует скользящее среднее из 2–4 отсчётов уставки RC для задания входных значений feed-forward (которые затем умножаются на усиления FF). Для более шумных или менее стабильных сигналов RC (например, FrSky R9) использование ff_interpolate_sp = 4 даёт значительное улучшение, а для более стабильных сигналов (CRSFShot, AFHDS2A-IBUS, Futaba FASSTer) трассы достаточно гладкие, чтобы использовать значения ff_interpolate_sp = 2 (по умолчанию) с более низкими автоматическими значениями RC_Smoothness (около 8 всё ещё достаточно стабильно для дальнобойного аппарата 7").

I Term Relax теперь корректно работает в режиме Setpoint при значениях ниже 20. Особенно для крупных аппаратов меньшие значения приводят к уменьшению или полному устранению отскока от I-составляющей на флипах и роллах.

Инструменты DMin/Boost, такие как DMin-Gain и DMin-Advance, можно использовать для повышения эффективного усиления D при движениях стиков (в основном dMin Advance) и propwash (в основном dMin Gain). Значения Gain = 44–55 и Advance = 80–100 могут дать гораздо более высокий и стабильный отклик D-составляющей для демпфирования ступенчатых реакций P-составляющей, при этом позволяя использовать более низкие значения DMin в обычном полёте, которые не усиливают высокочастотный шум.

Thrust_Linear предназначен для линеаризации аспектов выдачи тяги (которая обычно квадратично зависит от положения газа), чтобы обеспечить более стабильный отклик PID во всём диапазоне газа. На практике его чаще всего используют как способ повысить усиления PID на малом газу для компенсации аппаратов с низким авторитетом (лёгкие квадрокоптеры 65 мм и 3" на низком напряжении, а также квадрокоптеры 6–8" на небольших моторах могут выиграть от thrust_linear в диапазоне 20–30, чтобы убрать качание и нестабильность на низких оборотах). Довольно часто лучший результат достигается одновременным повышением TPA (Throttle PID Attenuation — на практике по умолчанию это коэффициент ослабления D-составляющей по газу) и поднятием точки перелома (например, TPA = 0,72–0,78, TPA_Breakpoint = 1270–1420). Этот комбинированный эффект даёт усиленный отклик PID на малом газу, но не приводит к чрезмерному нагреву моторов из-за усиленных D на высоком газу.

Предпочитаемые методы настройки могут в значительной степени опираться на функциональность ползунков в configurator 10.7: многие типы коптеров можно быстро настроить ползунками по краткой информации, следуя стандартной процедуре — определить правильное соотношение усилений P:D, увеличивать усиления P&D, пока не появятся колебания или дребезжащие звуки (затем уменьшить на 1–2 щелчка), и наконец настроить FeedForward ползунками усиления и FeedForward Transition (который линейно уменьшает эффективное усиление feed forward от центра к заданному значению), пока не будет достигнуто желаемое ощущение стиков.

Примечание: ползунок настройки D Ratio в Configurator 10.7 отличается от предыдущих версий — перемещение ползунка вправо увеличивает усиления D, оставляя P как есть. Значения 1.2 на ползунке P:D Balance дают усиления P≈D, а 1.0 — соотношение P:D, в котором усиления D примерно в 0.8 раза меньше P.

Диапазоны динамического notch-фильтра задаются минимальной и максимальной частотой в Гц — если вы переносите настройку с BF4.1.X на BF4.2, нужно изменить значение dyn_notch_max_hz на фактическое значение в герцах — для большинства применений рекомендуется dyn_notch_max_hz = 350.

## Пилот: Krunked {#pilot-krunked}

О себе: это моя базовая настройка, которую я даю попробовать всем. Могут потребоваться небольшие корректировки, но это ОТЛИЧНО работает для 99% пилотов. Вы обязательно должны использовать указанные ниже настройки ESC и RPM-фильтрацию!!
F7 = DShot600 8k8k, F4= DShot300 8k4k..  
Многие жалуются на «качание» в 4.2 — именно THRUST_LINEAR = 25 решает это при правильном усилении PD... он ПОВЫШАЕТ PID на нулевом газу, возвращая авторитет на малых оборотах из-за потери момента от 48 кГц. Но 48 кГц заметно лучше летит во всех моих квадах и у всех, кто использовал эти настройки.

### Базовая настройка квада 5 дюймов. 48 кГц, тайминг 23, demag high, thrust_linear = 25 {#5inch-quad-base-tune-48khz-23-timing-demag-high-thrust_linear--25}

<details>
    <summary>Универсальные настройки CLI Krunked для 5 дюймов — копировать/вставить</summary>

```python
# ESC SETTINGS
# 48khz, 23 motor timing, demag high *this is important for this tune*

#Settings for 5inch quads
set feedforward_transition = 100 #this just makes FF attenuated across the stick, reducing its effect near center stick and being 100% engaged at full deflection
set iterm_relax_cutoff = 10
set ff_spike_limit = 55
set ff_smooth_factor = 50
set ff_boost = 0
set vbat_sag_compensation = 100
set anti_gravity_gain = 7000
set iterm_windup = 30
set pidsum_limit = 1000
set thrust_linear = 25 # this is the golden setting for wobbles and 48khz
set rc_smoothing_derivative_type = PT1
set rc_smoothing_auto_smoothness = 20

# PID settings for 5 inch quads 48khz 23 timing
# sliders = 1.0 master, 1.3 pd balance, 1.2 pd gain, 1.5 stick response, DMIN OFF.
set p_pitch = 55
set d_pitch = 50
set f_pitch = 143
set p_roll = 50
set d_roll = 46
set f_roll = 135
set p_yaw = 54
set f_yaw = 135
set d_min_roll = 0
set d_min_pitch = 0

#FILTER settings (these are safe for any quad, you can get more aggressive based on your gyro logs and noise profiles, but these are good to start)
# set gyro_rpm_notch_q = 800 # use this if u want to reduce delay further, but only if you have noise free using 800.
set gyro_lowpass_hz = 300
set gyro_lowpass2_hz = 0
set dyn_notch_width_percent = 8 # feel free to use 0 here, if you don't have noise....
set dyn_notch_q = 200 # this can go to 250, if 250 is sufficient and crushing any resonance/peak noise bleeding around the rpm notches
set dyn_notch_min_hz = 90
set dyn_notch_max_hz = 450
set dyn_lpf_gyro_min_hz = 0
set dyn_lpf_dterm_min_hz = 105
set dyn_lpf_dterm_max_hz = 225
set dyn_lpf_dterm_curve_expo = 10 # this setting makes the dyn lpf on D shoot up must faster in the throttle range, reducing delay
set dterm_lowpass2_hz = 250

# krunked freestyle rates
set rates_type = KISS
set roll_rc_rate = 145
set pitch_rc_rate = 145
set yaw_rc_rate = 143
set roll_expo = 22
set pitch_expo = 22
set yaw_expo = 18
set roll_srate = 75
set pitch_srate = 75
set yaw_srate = 74

save
```

</details>

## Пилот: Tehllama {#pilot-tehllama}

О себе: Tehllama предпочитает гоночное ощущение — настройка под гоночные rates, обеспечивающая минимальную задержку реакции на ступенчатое воздействие и максимальный запас по температуре моторов.
Хотя возможна и более острая настройка, для гоночных конфигураций такие настройки дают большой запас для прохождения заездов на повреждённых пропеллерах.

<details>
    <summary>Универсальные настройки CLI Tehllama — копировать/вставить</summary>

```python
# Settings for All Quadcopters
set debug_mode = GYRO_SCALED
set iterm_relax = RPY
set vbat_pid_gain = OFF
set vbat_sag_compensation = 70
set yaw_motors_reversed = ON
set small_angle = 180

# LlamaRates - 360°/s on Roll/Pitch, 270°/s on Yaw
set roll_rc_rate = 72
set pitch_rc_rate = 72
set yaw_rc_rate = 54
set roll_expo = 0
set pitch_expo = 0
set yaw_expo = 0
set roll_srate = 60
set pitch_srate = 60
set yaw_srate = 60

#LaunchControl_Preferred
set launch_control_mode = PITCHONLY
set launch_trigger_allow_reset = OFF
set launch_angle_limit = 60

save
```

</details>

### Гоночные конфигурации — ссылки на описания RotorBuild и настройки CLI для копирования {#racing-configurations---rotorbuild-description-links-and-cli-copypaste-tunes}

---

#### 3" 1105 5500KV 3S на Gemfan 3016-3 (Diatone GTB-339) [F411 на DShot300] {#3-1105-5500kv-3s-on-gemfan-3016-3-diatone-gtb-339-f411-on-dshot300}

<details>
<summary>
CLI: копировать/вставить
</summary>

```python

# For these lightweight 3" Craft, 48kHz PWM, Bidirectional DShot, MedHigh/23° Timing, 0.25 Startup Power, and DemagComp=Low

# Settings for All Quadcopters - Motors Reversed
set debug_mode = GYRO_SCALED
set iterm_relax = RPY
set vbat_pid_gain = OFF
set vbat_sag_compensation = 70
set small_angle = 180

# Filters
set gyro_lowpass_hz = 275
set gyro_lowpass2_hz = 425
set dyn_notch_width_percent = 0
set dyn_notch_q = 250
set dyn_notch_min_hz = 115
set dyn_notch_max_hz = 444
set dyn_lpf_gyro_min_hz = 0

# Configuration - 1105/1106/1204 Motors
set dshot_bidir = ON
set motor_pwm_protocol = DSHOT300
set motor_poles = 12
set dshot_idle_value = 475  # Dynamic Idle Set Below

set tpa_rate = 72
set tpa_breakpoint = 1370

# Profiles 3S and 2S - Uses Thrust_Linear
set thrust_linear = 20
profile 0
# profile 0 - 3S for 450-550 mAh batteries
set dyn_lpf_dterm_min_hz = 98
set dyn_lpf_dterm_max_hz = 333
set dterm_lowpass2_hz = 225
set vbat_sag_compensation = 70
set anti_gravity_gain = 4400
set iterm_rotation = ON
set iterm_relax = RPY
set iterm_relax_cutoff = 33
set yaw_lowpass_hz = 115
set throttle_boost = 8
set p_pitch = 51
set i_pitch = 72
set d_pitch = 44
set f_pitch = 238
set p_roll = 47
set i_roll = 68
set d_roll = 40
set f_roll = 222
set p_yaw = 50
set i_yaw = 72
set f_yaw = 222
set d_min_roll = 28
set d_min_pitch = 30
set d_min_boost_gain = 33
set d_min_advance = 0
set auto_profile_cell_count = 3
set launch_control_mode = PITCHONLY
set launch_trigger_allow_reset = OFF
set launch_angle_limit = 60
set ff_max_rate_limit = 102
set ff_smooth_factor = 33
set ff_boost = 20
set dyn_idle_min_rpm = 16

profile 1
# profile 1 - 2S for 450-650mAh batteries
set dyn_lpf_dterm_min_hz = 98
set dyn_lpf_dterm_max_hz = 288
set dterm_lowpass2_hz = 240
set anti_gravity_gain = 4400
set iterm_rotation = ON
set iterm_relax = RPY
set iterm_relax_cutoff = 33
set yaw_lowpass_hz = 115
set throttle_boost = 10
set p_pitch = 67
set i_pitch = 81
set d_pitch = 55
set f_pitch = 238
set p_roll = 60
set i_roll = 77
set d_roll = 50
set f_roll = 222
set p_yaw = 65
set i_yaw = 81
set f_yaw = 222
set d_min_roll = 38
set d_min_pitch = 35
set d_min_boost_gain = 33
set d_min_advance = 0
set auto_profile_cell_count = 2
set ff_max_rate_limit = 102
set ff_smooth_factor = 33
set ff_boost = 25
set dyn_idle_min_rpm = 16

save
```

</details>

---

#### 3" 1408 4100KV 4S на Gemfan 3052-3 {#3-1408-4100kv-4s-on-gemfan-3052-3}

Ссылка на сборку: [https://rotorbuilds.com/build/18675]

<details>
<summary>
CLI: копировать/вставить
</summary>

```python

# For these lightweight 3" Craft, 48kHz PWM, Bidirectional DShot, MedHigh/23° Timing, 0.25 Startup Power, and DemagComp=Low

# Settings for All Quadcopters - Motors Reversed
set debug_mode = GYRO_SCALED
set iterm_relax = RPY
set vbat_pid_gain = OFF
set vbat_sag_compensation = 70
set small_angle = 180

# Filters
set gyro_lowpass2_hz = 500
set dyn_notch_width_percent = 0
set dyn_notch_q = 250
set dyn_notch_min_hz = 115
set dyn_notch_max_hz = 333
set dyn_lpf_gyro_min_hz = 400
set dyn_lpf_gyro_max_hz = 1000

# Configuration - 1407/1408 Motors
# Users of 1507 motors should verify by counting magnets
set dshot_bidir = ON
set motor_pwm_protocol = DSHOT300
set motor_poles = 12

# Profiles - Aggressive Props
set thrust_linear = 20

set gyro_rpm_notch_harmonics = 2
set gyro_rpm_notch_q = 750


profile 0
# profile 0 - 3S 650-1000mAh batteries
set dyn_lpf_dterm_min_hz = 112
set dyn_lpf_dterm_max_hz = 272
set dterm_lowpass2_hz = 240
set vbat_sag_compensation = 88
set anti_gravity_gain = 5000
set iterm_rotation = ON
set iterm_relax = RPY
set iterm_relax_cutoff = 33
set yaw_lowpass_hz = 111
set throttle_boost = 10
set p_pitch = 64
set d_pitch = 56
set f_pitch = 190
set p_roll = 59
set d_roll = 52
set f_roll = 180
set p_yaw = 63
set f_yaw = 180
set d_min_roll = 39
set d_min_pitch = 42
set d_min_boost_gain = 33
set d_min_advance = 0
set auto_profile_cell_count = 3
# Launch Stand Mode
set launch_control_mode = PITCHONLY
set launch_trigger_allow_reset = OFF
set launch_angle_limit = 60
set ff_max_rate_limit = 102
set ff_smooth_factor = 33
set ff_boost = 22
set dyn_idle_min_rpm = 16

profile 1
# profile 1 - 4S for 520-850mAh batteries
set dyn_lpf_dterm_min_hz = 112
set dyn_lpf_dterm_max_hz = 320
set dyn_lpf_dterm_curve_expo = 8
set dterm_lowpass2_hz = 240
set vbat_sag_compensation = 70
set anti_gravity_gain = 4400
set iterm_rotation = ON
set iterm_relax = RPY
set iterm_relax_cutoff = 33
set yaw_lowpass_hz = 111
set i_pitch = 81
set f_pitch = 190
set p_roll = 41
set i_roll = 77
set f_roll = 180
set i_yaw = 81
set f_yaw = 180
set d_min_roll = 25
set d_min_pitch = 27
set d_min_boost_gain = 33
set d_min_advance = 0
set auto_profile_cell_count = 4
# Launch Stand Mode
set launch_control_mode = PITCHONLY
set launch_trigger_allow_reset = OFF
set launch_angle_limit = 60
set ff_max_rate_limit = 102
set ff_smooth_factor = 33
set dyn_idle_min_rpm = 16

save
```

</details>

---

#### 5" Neutron-R Hybrid-SX :: 2150KV 6S // 2650KV 5S на Gemfan 51433/51466/51477 {#5-neutron-r-hybrid-sx--2150kv-6s--2650kv-5s-on-gemfan-514335146651477}

Ссылка на сборку: [https://rotorbuilds.com/build/18676]

Ссылка на сборку: [https://rotorbuilds.com/build/21176]

<details>
<summary>
CLI: копировать/вставить
</summary>

```python

# For racing 5" craft, preferred ESC settings are 48kHz PWM, 23° Timing, 0.25 Rampup Power, DemagComp=Low

# Settings for All Quadcopters - Motors Reversed
set debug_mode = GYRO_SCALED
set iterm_relax = RPY
set vbat_pid_gain = OFF
set vbat_sag_compensation = 70
set small_angle = 180

# Filters - Aggressive
set gyro_lowpass_hz = 222
set gyro_lowpass2_hz = 500
set dyn_notch_width_percent = 0
set dyn_notch_q = 333
set dyn_notch_min_hz = 115
set dyn_notch_max_hz = 444
set dyn_lpf_gyro_min_hz = 0
set dshot_idle_value = 440
set dshot_bidir = ON

# Profiles - Aggressive
set gyro_rpm_notch_harmonics = 2
set gyro_rpm_notch_q = 750

# Default PID/Filter profile - 6S
profile 0
set auto_profile_cell_count = 6
set dyn_lpf_dterm_min_hz = 105
set dyn_lpf_dterm_max_hz = 288
set dyn_lpf_dterm_curve_expo = 8
set dterm_lowpass2_hz = 210
set vbat_sag_compensation = 70
set anti_gravity_gain = 5000
set iterm_rotation = ON
set iterm_relax = RPY
set yaw_lowpass_hz = 105
set p_pitch = 41
set i_pitch = 72
set d_pitch = 40
set p_roll = 37
set i_roll = 68
set d_roll = 37
set p_yaw = 40
set i_yaw = 72
set d_min_roll = 24
set d_min_pitch = 26
set f_pitch = 190
set f_roll = 180
set f_yaw = 180
set d_min_boost_gain = 33
set d_min_advance = 0
set ff_max_rate_limit = 102
set ff_smooth_factor = 33
set ff_boost = 15
# Launch Stand Operations - First Arm Only
set launch_control_mode = PITCHONLY
set launch_trigger_allow_reset = OFF
set launch_angle_limit = 60

# Auto-Applies for 5S
profile 1
set auto_profile_cell_count = 5
set dyn_lpf_dterm_min_hz = 105
set dyn_lpf_dterm_max_hz = 266
set dyn_lpf_dterm_curve_expo = 9
set dterm_lowpass2_hz = 210
set vbat_sag_compensation = 75
set anti_gravity_gain = 5000
set iterm_rotation = ON
set iterm_relax = RPY
set yaw_lowpass_hz = 105
set i_pitch = 81
set d_pitch = 45
set p_roll = 41
set i_roll = 77
set d_roll = 41
set i_yaw = 81
set d_min_roll = 27
set d_min_pitch = 30
set f_pitch = 190
set f_roll = 180
set f_yaw = 180
set d_min_boost_gain = 33
set d_min_advance = 0
set ff_max_rate_limit = 102
set ff_smooth_factor = 33
set ff_boost = 18
# Launch Stand Operations - First Arm Only
set launch_control_mode = PITCHONLY
set launch_trigger_allow_reset = OFF
set launch_angle_limit = 60

# Auto-Applies for 4S
profile 2
set auto_profile_cell_count = 4
set dyn_lpf_dterm_min_hz = 98
set dyn_lpf_dterm_max_hz = 238
set dyn_lpf_dterm_curve_expo = 10
set dterm_lowpass2_hz = 210
set vbat_sag_compensation = 80
set anti_gravity_gain = 5000
set iterm_rotation = ON
set iterm_relax = RPY
set yaw_lowpass_hz = 105
set p_pitch = 55
set d_pitch = 55
set p_roll = 50
set d_roll = 50
set p_yaw = 54
set d_min_roll = 33
set d_min_pitch = 36
set f_pitch = 190
set f_roll = 180
set f_yaw = 180
set d_min_boost_gain = 33
set d_min_advance = 0
set ff_max_rate_limit = 102
set ff_smooth_factor = 33
set ff_boost = 21
# Launch Stand Operations - First Arm Only
set launch_control_mode = PITCHONLY
set launch_trigger_allow_reset = OFF
set launch_angle_limit = 60

# restore default profile selection
profile 0

save
```

</details>

---

#### 7" 2408 1622KV 6S // 7" 2507 1500KV 6S // 7" 2408 1900KV 5S {#7-2408-1622kv-6s--7-2507-1500kv-6s--7-2408-1900kv-5s}

Ссылка на сборку: [https://rotorbuilds.com/build/21178]

Ссылка на сборку: [https://rotorbuilds.com/build/10199]

<details>
<summary>
CLI: копировать/вставить
</summary>

```python

# For these 7" Craft, I use 48kHz PWM, Med/19° Timing, 0.125 Startup Power, and DemagComp=Low

# Settings for All Quadcopters - Motors Reversed
set debug_mode = GYRO_SCALED
set iterm_relax = RPY
set vbat_pid_gain = OFF
set vbat_sag_compensation = 70
set yaw_lowpass_hz = 100
set yaw_motors_reversed = ON
set small_angle = 180

# Filters - 7" Biblade, 7" Triblade, F7 Folding Compatible
set gyro_lowpass2_hz = 500
set dyn_notch_width_percent = 0
set dyn_notch_q = 333
set dyn_notch_min_hz = 80
set dyn_notch_max_hz = 270
set dyn_lpf_gyro_min_hz = 400
set dyn_lpf_gyro_max_hz = 1000

# Configuration - Racing, Mountain Surfing, Cinematic Cruising, and Chasing Fast Cars
set dshot_bidir = ON
set motor_pwm_protocol = DSHOT300
set rc_smoothing_auto_smoothness = 20
set ff_interpolate_sp = AVERAGED_3
set feedforward_transition = 33

# Profile - Low-Throttle Smoothness Enhanced
set dyn_lpf_dterm_min_hz = 91
set dyn_lpf_dterm_max_hz = 221
set dterm_lowpass2_hz = 150
set iterm_rotation = ON
set thrust_linear = 33 # This is a fairly high thrust_linear value, but for lower authority (2408, 2507) this is what I've found works
set tpa_rate = 75
set tpa_breakpoint = 1350
set iterm_relax_type = SETPOINT
set iterm_relax_cutoff = 7
set throttle_boost = 15
set p_pitch = 72
set i_pitch = 117
set d_pitch = 72
set f_pitch = 148
set p_roll = 65
set i_roll = 111
set d_roll = 65
set f_roll = 140
set p_yaw = 70
set i_yaw = 117
set f_yaw = 140
set d_min_roll = 43
set d_min_pitch = 47
set d_min_boost_gain = 44
set d_min_advance = 100
set dshot_idle_value = 399
set idle_min_rpm = 12

# LaunchControl_Preferred - Yes, I do actually use launch mode on my Long Range rigs
set launch_control_mode = PITCHONLY
set launch_trigger_allow_reset = OFF
set launch_angle_limit = 60

save
```

</details>

## Пилот: Furadi {#pilot-furadi}

<details>
<summary>
Настройки CLI Furadi для 5" NBD Infinity — копировать/вставить
</summary>

Квад — (не партнёрские ссылки)

- RR CL1 [https://tinyurl.com/trq8dat]
- NBD Infinity 20x20 [https://tinyurl.com/wgatgat]
- Hypetrain Vanover [https://tinyurl.com/rdoaxpb]
- Caddx Vista [https://tinyurl.com/rebl4xy]
- Hero Mount - [https://tinyurl.com/ycblvodd]
- Pyrodrone 1100 6s - [https://tinyurl.com/wtd7jph]
- Gemfan 51466 - [https://tinyurl.com/ycjn76ag]

```python
# DIFF for Furadi 5" NBD Infinity Build

# name: INFINITY

# master
set gyro_lowpass2_hz = 500
set dyn_notch_width_percent = 0
set dyn_notch_q = 250
set dyn_lpf_gyro_min_hz = 400
set dyn_lpf_gyro_max_hz = 1000
set dshot_bidir = ON
set yaw_motors_reversed = OFF
set yaw_deadband = 10

profile 0

# profile 0
set dyn_lpf_dterm_min_hz = 140
set dyn_lpf_dterm_max_hz = 340
set dyn_lpf_dterm_curve_expo = 7
set dterm_lowpass2_hz = 300
set vbat_sag_compensation = 50
set throttle_boost = 0
set p_pitch = 90
set i_pitch = 117
set d_pitch = 60
set f_pitch = 112
set p_roll = 82
set i_roll = 111
set d_roll = 55
set f_roll = 105
set p_yaw = 88
set i_yaw = 117
set f_yaw = 105
set d_min_roll = 36
set d_min_pitch = 39
set d_min_advance = 32

rateprofile 0

# rateprofile 0 - Furadi Rates
set rates_type = KISS
set roll_rc_rate = 90
set pitch_rc_rate = 90
set yaw_rc_rate = 90
set roll_srate = 77
set pitch_srate = 75
save
```

</details>

<details>
<summary>
Настройки CLI Furadi для 7" FR-7 NBD Infinity — копировать/вставить
</summary>

FR7 -

Файлы рамы — [https://www.thingiverse.com/thing:359...]
Файлы для печати — [https://www.thingiverse.com/thing:360...]

Newbeedrone Infinity Stack - [https://tinyurl.com/ulqey7j]
Hyperlite 2408.5 1922kv - [https://tinyurl.com/r7jkk3m]
Dynogy 6s 3700 65c - [https://tinyurl.com/w5wmtf7]
HQ 7x4x3 - [https://tinyurl.com/uvvdu96]
Lumenier AXII 2 LR - [https://tinyurl.com/u9la6zg]

```python
# DIFF for Furadi 7" NBD Infinity Build

# master
set gyro_lowpass2_hz = 500
set dyn_notch_width_percent = 0
set dyn_notch_q = 250
set dyn_lpf_gyro_min_hz = 400
set dyn_lpf_gyro_max_hz = 1000
set dshot_bidir = ON

# GPS Setup (Optional)
set failsafe_procedure = GPS-RESCUE
set yaw_motors_reversed = OFF
set gps_provider = UBLOX
set gps_sbas_mode = AUTO
set gps_ublox_use_galileo = ON
set gps_set_home_point_once = ON
set gps_rescue_initial_alt = 60
set gps_rescue_descent_dist = 120
set gps_rescue_min_sats = 6
set gps_rescue_allow_arming_without_fix = ON
set gps_rescue_alt_mode = FIXED_ALT
set yaw_deadband = 10
set pid_process_denom = 2

profile 0

# profile 0
set dyn_lpf_dterm_min_hz = 140
set dyn_lpf_dterm_max_hz = 340
set dterm_lowpass2_hz = 300
set vbat_sag_compensation = 80
set throttle_boost = 0
set p_pitch = 77
set i_pitch = 108
set d_pitch = 58
set f_pitch = 114
set p_roll = 71
set i_roll = 102
set d_roll = 53
set f_roll = 108
set p_yaw = 76
set i_yaw = 108
set f_yaw = 108
set d_min_roll = 35
set d_min_pitch = 38
set d_min_advance = 27

# rateprofile 0 - Furadi Rates
set rates_type = KISS
set roll_rc_rate = 90
set pitch_rc_rate = 90
set yaw_rc_rate = 90
set roll_srate = 77
set pitch_srate = 75
save
```

</details>

## Пилот: JJang FPV {#pilot-jjang-fpv}

О себе: ощущение «отзывчиво, но плавно», настройка под обычный фристайл 5" (кинематографичный, сочный и т. п.) с GoPro 6/7/8, батарея 4S. Propwash отсутствует полностью.

Внимание: следует включить «Bidirectional DShot» для RPM-фильтра и настроить «idle_min_rpm» примерно на 70% от dshot_idle_rpm или начать с «21».

<details>
<summary>
PID JJang: настройки CLI для обычного фристайла 5" 4S — копировать/вставить
</summary>

```python
set gyro_lowpass2_hz = 300
set dyn_notch_width_percent = 0
set dyn_notch_q = 250
set dyn_notch_min_hz = 90
set dyn_notch_max_hz = 515
set dyn_lpf_gyro_min_hz = 240
set dyn_lpf_gyro_max_hz = 600
set min_check = 1020
set max_check = 1995
set rc_smoothing_auto_smoothness = 7
set blackbox_device = NONE
set min_throttle = 1020
set dshot_idle_value = 500
set dshot_bidir = ON
set use_unsynced_pwm = OFF
set motor_pwm_protocol = DSHOT300
set deadband = 2
set yaw_deadband = 2
set pid_process_denom = 2
set gyro_rpm_notch_q = 700
set dyn_lpf_dterm_min_hz = 84
set dyn_lpf_dterm_max_hz = 204
set dyn_lpf_dterm_curve_expo = 7
set dterm_lowpass2_hz = 180
set vbat_sag_compensation = 100
set anti_gravity_gain = 3900
set feedforward_transition = 40
set iterm_relax_type = GYRO
set iterm_relax_cutoff = 20
set yaw_lowpass_hz = 100
set throttle_boost = 7
set throttle_boost_cutoff = 25
set p_pitch = 65
set i_pitch = 104
set d_pitch = 58
set f_pitch = 116
set p_roll = 60
set i_roll = 99
set d_roll = 54
set f_roll = 109
set p_yaw = 69
set i_yaw = 99
set f_yaw = 109
set d_min_roll = 35
set d_min_pitch = 39
set ff_interpolate_sp = AVERAGED_3
set ff_spike_limit = 70
set ff_smooth_factor = 40
set idle_min_rpm = 21
set roll_rc_rate = 120
set pitch_rc_rate = 120
set yaw_rc_rate = 175
set roll_expo = 15
set pitch_expo = 15
set yaw_expo = 20
set roll_srate = 72
set pitch_srate = 75
set yaw_srate = 41
set tpa_rate = 70
set tpa_breakpoint = 1150
set throttle_limit_type = CLIP
set throttle_limit_percent = 98

save
```

</details>

# BF 4.1.X {#bf-41x}

Betaflight 4.1.X с configurator 10.6

Примечание: ползунок P:D Ratio в Configurator 10.6 работает наоборот по сравнению с более поздними релизами — в 10.6 перемещение ползунка вправо увеличивает усиления P и уменьшает D, что не так в Configurator 10.7. Значение 0.8 на ползунке PD Balance даёт усиления P≈D, а 1.0 — соотношение P:D, в котором усиления D примерно в 0.8 раза меньше P.

В 4.1.X добавлены функции и есть пара заметных ошибок.

Настройка двунаправленного DShot (RPM-фильтрация, динамический холостой ход) в BF4.1.X проще, как и настройка сглаживания RC через параметры configurator. При использовании RPM notch-фильтров для ослабления полос шума моторов обычно требуется изменить низкочастотную фильтрацию (особенно динамическую), чтобы получить существенные улучшения, которые даёт RPM-фильтрация.

Введена интерполяция Feed Forward (FF), использующая скользящее среднее из 2 отсчётов уставки RC для задания входных значений feed-forward (которые затем умножаются на усиления FF). Для более шумных или менее стабильных сигналов RC (например, FrSky R9) использование ff_interpolate_sp = averaged даёт улучшение, хотя BF4.2 и более поздние позволяют требовать большее число отсчётов (до 4).

Режим I-Term Relax по Setpoint не даёт эффективных значений ниже 20 — для крупных аппаратов, где нужны меньшие значения iTermRelax, или для стратегий настройки, основанных на исключении I-составляющей для подбора соотношений P/D и усилений, переключите его на Gyro (в 4.2 и более поздних снова можно использовать Setpoint).

Компенсация VBat PID часто полезна для полётов при настройке и рекомендуется при ведении логов blackbox, а также если важен авторитет аппарата при приближении напряжения батареи к точке просадки. В релизах BF4.2 её фактически заменила компенсация просадки VBAT.

Предпочитаемые методы настройки могут в значительной степени опираться на функциональность ползунков в configurator 10.6: многие типы коптеров можно быстро настроить ползунками по краткой информации, следуя стандартной процедуре — определить правильное соотношение усилений P:D, увеличивать усиления P&D, пока не появятся колебания или дребезжащие звуки (затем уменьшить на 1–2 щелчка), и наконец настроить FeedForward ползунками усиления и FeedForward Transition (который линейно уменьшает эффективное усиление feed forward от центра к заданному значению), пока не будет достигнуто желаемое ощущение стиков.

Использование более высоких усилений P по рысканию вполне возможно, хотя ползунки этого не позволяют — значения по умолчанию в BF4.2 (с теми же эффективными усилениями PID) позволяют задать усиление P по рысканию равным усилению P по крену, и это очень хорошо работает для большинства аппаратов, поэтому не беспокойтесь, если в процессе настройки потребуются более высокие усиления P по рысканию: увеличивайте их вплоть до уровня P по крену без опасений.

# BF 4.0.X {#bf-40x}

---

#### Возврат к значениям по умолчанию 4.0.x {#back-to-40x-defaults}

Это вернёт вашу настройку к значениям по умолчанию BF 4.0.x

<details>
<summary>
CLI: копировать/вставить
</summary>

```python
#Filter Settings
set dyn_notch_min_hz = 150

set dyn_lpf_gyro_min_hz = 150
set dyn_lpf_gyro_max_hz = 450
set gyro_lowpass_hz = 0
set gyro_lowpass_type = BiQUAD
set gyro_lowpass2_hz = 150
set gyro_lowpass2_type = PT1

set dyn_lpf_dterm_min_hz = 150
set dyn_lpf_dterm_max_hz = 250
set dterm_lowpass_type = BiQUAD
set dterm_lowpass_hz = 0
set dterm_lowpass2_type = PT1
set dterm_lowpass2_hz = 100

set dyn_notch_width_percent = 8 #Dual Dynamic Notches is as default; 8% spread from center to center.

#PID Gains Settings
set vbat_pid_gain = OFF
set anti_gravity_gain = 5000
set p_pitch = 46
set i_pitch = 70
set d_pitch = 38
set f_pitch = 75

set p_roll = 42
set i_roll = 60
set d_roll = 35
set f_roll = 70

set p_yaw = 35
set i_yaw = 100
set d_yaw = 0
set f_yaw = 0

set d_min_pitch = 20
set d_min_roll = 22
set d_min_boost_gain = 27
set d_min_advance = 20

set pidsum_limit = 500 #restricted to 50% by default

#For racing use "Setpoint" and cutoff = 20
set iterm_relax_type = Setpoint
set iterm_relax_cutoff = 20

#TPA Settings (which is D-term only by default)
set tpa_rate = 50
set tpa_breakpoint = 1500
save
```

</details>

---

## Пилот: UAV TECH {#pilot-uav-tech}

**ВСЕГДА ПРОВЕРЯЙТЕ ТЕМПЕРАТУРУ МОТОРОВ ПОСЛЕ КОРОТКОГО 15-СЕКУНДНОГО ПОЛЁТА ВПЕРЁД**

**ВНИМАНИЕ: Если ваши механические или электрические проблемы не устранены (в большинстве случаев именно они и бывают причиной), приведённым ниже настройкам может потребоваться более сильная фильтрация и более низкие усиления PID (значения BF по умолчанию).** Более сильная фильтрация и низкие усиления PID дают более холодные моторы, но и худшие лётные характеристики.

Чистая сборка — это когда спектрограмма шума необработанного гироскопа (Debug_Mode=Gyro_Scaled) при ПОЛНОМ и РЕЗКОМ полёте выглядит как на рисунке ниже или лучше:

![https://github.com/spatzengr/UAVtech-Resources/blob/master/Gyro_Raw%20Noise%20Profiles/Clean/Nova%20on%20BF4.0.png]

«Лучше» означает, что линии спектрограммы ниже или имеют более чётко выраженные пики. Важный фактор — провал в вибрациях моторов («шуме») от 80 до 200 Гц.

---

#### Класс бесколлекторных whoop (на основе Mobula 7 с 2S) {#brushless-whoop-class-based-on-mobula-7-w-2s}

<details>
<summary>
CLI: копировать/вставить
</summary>

```python
#Filter Settings
set dyn_notch_min_hz = 100

set dyn_lpf_gyro_min_hz = 100
set dyn_lpf_gyro_max_hz = 300
set gyro_lowpass_type = PT1
set gyro_lowpass_hz = 0
set gyro_lowpass2_type = PT1
set gyro_lowpass2_hz = 0

set dyn_lpf_dterm_min_hz = 70
set dyn_lpf_dterm_max_hz = 170
set dterm_lowpass_type = BiQUAD
set dterm_lowpass_hz = 0
set dterm_lowpass2_type = PT1
set dterm_lowpass2_hz = 0

#PID Gains Settings
set vbat_pid_gain = ON
set anti_gravity_gain = 5000

set p_pitch = 80
set i_pitch = 25
set d_pitch = 80
set f_pitch = 100

set p_roll = 80
set i_roll = 25
set d_roll = 80
set f_roll = 100

set p_yaw = 90
set i_yaw = 90
set d_yaw = 0
set f_yaw = 100

set d_min_pitch = 0
set d_min_roll = 0
set d_min_boost_gain = 30
set d_min_advance = 0

set pidsum_limit = 1000 #unleashes PID Sum to be 100% (not restricted to 50% by default)

#Assumes Freestyle | For racing use "Setpoint" and cutoff = 20
set iterm_relax_type = GYRO
set iterm_relax_cutoff = 10

#TPA Settings (which is D-term only by default)
set tpa_rate = 80
set tpa_breakpoint = 1750
save

```

</details>

---

#### Квад 2"–3" — моторы 11xx–12xx {#2---3-quad---11xx-12xx-motors}

`(in coordination with George Hartmann)`

<details>
<summary>
CLI: копировать/вставить
</summary>

```python
#Filter Settings
set gyro_lowpass_type = BiQUAD
set dyn_notch_min_hz = 150
set dyn_lpf_gyro_min_hz = 150
set dyn_lpf_gyro_max_hz = 700
set dyn_lpf_dterm_min_hz = 150
set dyn_lpf_dterm_max_hz = 250
set dterm_lowpass_type = BiQUAD
set dterm_lowpass2_hz = 150

#PID Gains Settings
set vbat_pid_gain = ON
set anti_gravity_gain = 5000

set p_pitch = 33
set i_pitch = 85
set d_pitch = 35

set p_roll = 28
set i_roll = 78
set d_roll = 32

set d_min_pitch = 18
set d_min_roll = 16
set d_min_boost_gain = 30
set d_min_advance = 0

set pidsum_limit = 1000 #unleashes PID Sum to be 100% (not restricted to 50% by default)

#Assumes Freestyle | For racing use "Setpoint" and cutoff = 20
set iterm_relax_type = GYRO
set iterm_relax_cutoff = 10

#TPA Settings (which is D-term only by default)
set tpa_rate = 80
set tpa_breakpoint = 1800
save

```

</details>

---

#### Квад 3" — моторы 14xx–15xx {#3-quad---14xx-15xx-motors}

`(in coordination with George Hartmann)`

<details>
<summary>
CLI: копировать/вставить
</summary>

```python
#Filter Settings
set gyro_lowpass_type = BiQUAD
set dyn_notch_min_hz = 150
set dyn_lpf_gyro_min_hz = 150
set dyn_lpf_gyro_max_hz = 650
set dyn_lpf_dterm_min_hz = 150
set dyn_lpf_dterm_max_hz = 250
set dterm_lowpass_type = BiQUAD
set dterm_lowpass2_hz = 150

#PID Gains Settings
set vbat_pid_gain = ON
set anti_gravity_gain = 5000

set p_pitch = 38
set i_pitch = 85
set d_pitch = 35

set p_roll = 35
set i_roll = 78
set d_roll = 32

set d_min_pitch = 18
set d_min_roll = 16
set d_min_boost_gain = 30
set d_min_advance = 0

set pidsum_limit = 1000 #unleashes PID Sum to be 100% (not restricted to 50% by default)

#Assumes Freestyle | For racing use "Setpoint" and cutoff = 20
set iterm_relax_type = GYRO
set iterm_relax_cutoff = 10

#TPA Settings (which is D-term only by default)
set tpa_rate = 80
set tpa_breakpoint = 1800
save

```

</details>

#### Квад 5" — Setpoint Tracker — низкие отсечки фильтров (больше фильтрации) {#5-quad---setpoint-tracker---lower-cutoffs-filters-more-filtering}

Для: квады 650–725 г AUW | rates 1000–1100 град/с.

Квады с шумом в диапазоне 50–200 Гц

<details>
<summary>
CLI: копировать/вставить
</summary>

```python
#Filter Settings
set dyn_notch_min_hz = 80

set dyn_lpf_gyro_min_hz = 0
set dyn_lpf_gyro_max_hz = 0
set gyro_lowpass_hz = 0
set gyro_lowpass_type = PT1
set gyro_lowpass2_hz = 200
set gyro_lowpass2_type = PT1


set dyn_lpf_dterm_min_hz = 0
set dyn_lpf_dterm_max_hz = 0
set dterm_lowpass_type = PT1
set dterm_lowpass_hz = 0
set dterm_lowpass2_type = BiQUAD
set dterm_lowpass2_hz = 125

#For RPM Filter: Without RPM leave at = 8 (default)
#Set to 0 if you can afford less Dynamic Notch filtering because RPM is added (reduces to one notch instead of two on DN)
#set dyn_notch_width_percent = 8

#PID Gains Settings
set vbat_pid_gain = ON
set anti_gravity_gain = 10000
set p_pitch = 60
set i_pitch = 70
set d_pitch = 60
set f_pitch = 350

set p_roll = 65
set i_roll = 60
set d_roll = 65
set f_roll = 325

set p_yaw = 100
set i_yaw = 100
set d_yaw = 0
set f_yaw = 125

set d_min_pitch = 45
set d_min_roll = 45
set d_min_boost_gain = 30
set d_min_advance = 0
set pidsum_limit = 1000 #unleashes PID Sum to be 100% (not restricted to 50% by default)

#Assumes Freestyle | For racing use "Setpoint" and cutoff = 20
set iterm_relax_type = GYRO
set iterm_relax_cutoff = 10

#TPA Settings (which is D-term only by default)
set tpa_rate = 80
set tpa_breakpoint = 1750
save

```

</details>

---

#### Квад 5" — Setpoint Tracker — высокие отсечки фильтров (меньше фильтрации) {#5-quad---setpoint-tracker---higher-cutoffs-filters-less-filtering}

Для: квады 650–725 г AUW | rates 1000–1100 град/с.

Квады БЕЗ шума в диапазоне 50–200 Гц

**Требуется квад без проблем с шумом от 50 до 200 Гц! Поэтому если не уверены, сначала используйте предыдущие настройки, а если всё пройдёт хорошо — попробуйте эти.**

<details>
<summary>
CLI: копировать/вставить
</summary>

```python
#Filter Settings
set dyn_notch_min_hz = 80

set dyn_lpf_gyro_min_hz = 0
set dyn_lpf_gyro_max_hz = 0
set gyro_lowpass_hz = 0
set gyro_lowpass_type = PT1
set gyro_lowpass2_hz = 0
set gyro_lowpass2_type = PT1

set dyn_lpf_dterm_min_hz = 80
set dyn_lpf_dterm_max_hz = 175
set dterm_lowpass_type = BiQUAD
set dterm_lowpass_hz = 0
set dterm_lowpass2_type = PT1
set dterm_lowpass2_hz = 0

#For RPM Filter: Without RPM leave at = 8 (default)
#Set to 0 if you can afford less Dynamic Notch filtering because RPM is added (reduces to one notch instead of two on DN)
#set dyn_notch_width_percent = 8

#PID Gains Settings
set vbat_pid_gain = ON
set anti_gravity_gain = 10000
set p_pitch = 60
set i_pitch = 70
set d_pitch = 60
set f_pitch = 350

set p_roll = 65
set i_roll = 60
set d_roll = 65
set f_roll = 325

set p_yaw = 100
set i_yaw = 100
set d_yaw = 0
set f_yaw = 125

set d_min_pitch = 45
set d_min_roll = 45
set d_min_boost_gain = 30
set d_min_advance = 0

set pidsum_limit = 1000 #unleashes PID Sum to be 100% (not restricted to 50% by default)

#Assumes Freestyle | For racing use "Setpoint" and cutoff = 20
set iterm_relax_type = GYRO
set iterm_relax_cutoff = 10

#TPA Settings (which is D-term only by default)
set tpa_rate = 80
set tpa_breakpoint = 1750
save

```

</details>

---

#### Квады 6"/7" {#67-quads}

<details>
<summary>
CLI: копировать/вставить
</summary>

```python
#Filter Settings
set gyro_lowpass_type = PT1
set dyn_notch_min_hz = 100
set dyn_lpf_gyro_min_hz = 100
set dyn_lpf_gyro_max_hz = 300
set dyn_lpf_dterm_min_hz = 100
set dyn_lpf_dterm_max_hz = 200
set dterm_lowpass_type = PT1
set dterm_lowpass2_hz = 0

#For RPM Filter: Without RPM leave at = 8 (default)
#Set to 0 if you can afford less Dynamic Notch filtering because RPM is added (reduces to one notch instead of two on DN)
#set dyn_notch_width_percent = 8

#PID Gains Settings
set vbat_pid_gain = ON
set anti_gravity_gain = 10000

set d_pitch = 58
set d_roll = 55

set d_min_pitch = 28
set d_min_roll = 25
set d_min_boost_gain = 45
set d_min_advance = 0

set pidsum_limit = 1000 #unleashes PID Sum to be 100% (not restricted to 50% by default)

#Assumes Freestyle | For racing use "Setpoint" and cutoff = 20
set iterm_relax_type = GYRO
set iterm_relax_cutoff = 10

#TPA Settings (which is D-term only by default)
set tpa_rate = 80
set tpa_breakpoint = 1800
save

```

</details>

---

#### X-Class [В РАБОТЕ!!!] {#x-class-in-progress}

<details>
<summary>
CLI: копировать/вставить
</summary>

```python
#Filter Settings
set gyro_lowpass_type = PT1
set dyn_notch_min_hz = 50
set dyn_lpf_gyro_min_hz = 50
set dyn_lpf_gyro_max_hz = 200
set dyn_lpf_dterm_min_hz = 60
set dyn_lpf_dterm_max_hz = 150
set dterm_lowpass_type = BIQUAD
set dterm_lowpass2_hz = 0

#PID Gains Settings
set vbat_pid_gain = ON
set anti_gravity_gain = 10000
set d_pitch = ??
set d_roll = ??
set d_min_pitch = ??
set d_min_roll = ??
set d_min_boost_gain = 45
set d_min_advance = 0

#Assumes Freestyle | For racing use "Setpoint" and cutoff = 20
set iterm_relax_type = GYRO
set iterm_relax_cutoff = 10

#TPA Settings (which is D-term only by default)
set tpa_rate = 80
set tpa_breakpoint = 1750
save

```

</details>

---

#### Пресет настройки PID {#pid-tuning-preset}

<details>
<summary>
CLI: копировать/вставить
</summary>

```python
#Filter Settings
set dyn_notch_min_hz = 80
set gyro_lowpass_type = PT1
set dyn_lpf_gyro_min_hz = 100
set dyn_lpf_gyro_max_hz = 350
set gyro_lowpass2_hz = 0
set dterm_lowpass_type = BiQUAD
set dyn_lpf_dterm_min_hz = 80
set dyn_lpf_dterm_max_hz = 175
set dterm_lowpass2_hz = 0

#PID Gains Settings
set vbat_pid_gain = ON
set anti_gravity_gain = 10000

set f_pitch = 0
set f_roll = 0
set f_yaw = 0

set d_min_pitch = 0
set d_min_roll = 0

set pidsum_limit = 1000 #unleashes PID Sum to be 100% (not restricted to 50% by default)

#PID Controller Settings
set feedforward_transition = 0
set abs_control_gain = 0
set use_integrated_yaw = OFF
set iterm_relax_type = GYRO
set iterm_relax_cutoff = 10

#TPA Settings (which is D-term only by default)
set tpa_rate = 80
set tpa_breakpoint = 1800
save

```

</details>

---

## Пилот: RipperDrone {#pilot-ripperdrone}

#### Квад 5" (5S–6S) {#5-quad-5s-6s}

<details>
<summary>
CLI: копировать/вставить
</summary>

```python
#Filter Settings
set gyro_lowpass_type = PT1
set dyn_notch_min_hz = 100
set dyn_lpf_gyro_max_hz = 510
set dterm_lowpass_type = PT1
set dterm_lowpass2_hz = 0

#PID Gains Settings
set vbat_pid_gain = ON
set anti_gravity_gain = 10000
set p_pitch = 35
set d_pitch = 25
set f_pitch = 32
set p_roll = 33
set d_roll = 23
set f_roll = 30
set p_yaw = 30
set i_yaw = 90
set d_min_roll = 0
set d_min_pitch = 0

```

</details>

---

## Пилот: CUDA KEER {#pilot-cuda-keer}

#### [3" toothfairy с Emax RS1306b BF4.2](https://github.com/cudakeer808/betaflight/wiki/3%22-toothfairy-with-Emax-1306-4000kv-BF4.2) {#3-toothfairy-with-emax-rs1306b-bf42}

#### [Floss 2.1 hybrid с Hyperlite 2207 1922kv, гоночная сборка BF4.2](https://github.com/cudakeer808/betaflight/wiki/floss-2.1-2207-1922-BF4.2) {#floss-21-hybrid-with-hyperlite-2207-1922kv-bf42-race-rig}

#### [6" Floss 2.1 с Hyperlite 2207 1922kv, гоночная сборка BF4.0](https://github.com/cudakeer808/betaflight/wiki/floss-2.1-2207-1922-rpm_filter) {#6-floss-21-with-hyperlite-2207-1922kv-bf40-race-rig}

#### [5" Massive Droner с T-Motor F60pro II](https://github.com/cudakeer808/betaflight/wiki/Massive-Droner-2207-1750kv) {#5-massive-droner-with-t-motor-f60pro-ii}

---

## Pilot: TehLlama {#pilot-tehllama-1}

#### 6" Neutron-R с BrotherHobby R6 2207, гоночная сборка {#6-neutron-r-with-brotherhobby-r6-2207-race-rig}

##### [Детали сборки](https://rotorbuilds.com/build/18676) {#build-details}

<details>
<summary>
CLI: копировать/вставить
</summary>

```python
# Filter Settings
set dyn_lpf_dterm_min_hz = 91
set dyn_lpf_dterm_max_hz = 221
set dterm_lowpass_type = PT1
set dterm_lowpass_hz = 150
set dterm_lowpass2_type = PT1
set dterm_lowpass2_hz = 225

#PID Gains Settings
set vbat_pid_gain = ON
set anti_gravity_gain = 3000
set p_pitch = 53
set i_pitch = 70
set d_pitch = 37
set f_pitch = 180
set p_roll = 48
set i_roll = 68
set d_roll = 34
set f_roll = 170
set p_yaw = 40
set i_yaw = 80
set d_yaw = 0
set f_yaw = 100
set d_min_pitch = 24
set d_min_roll = 27

# This is my preferred, but unconventional iTermRelax Setup - relies on FF to push Yaw axis around
set iterm_relax = RPY
set iterm_relax_type = SETPOINT
set iterm_relax_cutoff = 12

# Rates - These are good novice racer rates
# Max stick deflection values are 375°/375°/275° rates (R/P/Y)
set rates_type = BETAFLIGHT
set roll_rc_rate = 75
set pitch_rc_rate = 75
set yaw_rc_rate = 55
set roll_expo = 0
set pitch_expo = 0
set yaw_expo = 0
set roll_srate = 60
set pitch_srate = 60
set yaw_srate = 60


```

</details>

---

## ВОЗВРАТ ЗНАЧЕНИЙ ПО УМОЛЧАНИЮ 4.0.x К БОЛЕЕ СТАРОЙ ВЕРСИИ BETAFLIGHT {#revert-40x-defaults-to-an-older-version-of-betaflight-defaults}

Это пресеты для BF 4.0.x, возвращающие значения по умолчанию более старых версий Betaflight. Это ДАСТ вам тот же опыт полёта, что и старая версия, если он вам нравится, но с новыми функциями BF 4.0.x.

#### Возврат к BF 3.5.X {#revert-to-bf-35x}

<details>
<summary>
CLI: копировать/вставить
</summary>

```python
#Features to be off by Default
feature -AIRMODE

# Filter Settings
set gyro_lowpass_type = PT1
set gyro_lowpass_hz = 100
set gyro_lowpass2_type = PT1
set gyro_lowpass2_hz = 300

set dyn_lpf_gyro_min_hz = 0
set dyn_lpf_dterm_min_hz = 0

set dyn_notch_range = Auto
set dyn_notch_width_percent = 0
set dyn_notch_q = 70
set dyn_notch_min_hz = 130

set dterm_lowpass_type = PT1
set dterm_lowpass_hz = 100
set dterm_lowpass2_type = PT1
set dterm_lowpass2_hz = 200

set d_min_roll = 0
set d_min_pitch = 0
set d_min_yaw = 0

# Default PIDs
set p_pitch = 50
set i_pitch = 50
set d_pitch = 27
set f_pitch = 60
set p_roll = 46
set i_roll = 45
set d_roll = 25
set f_roll = 60
set p_yaw = 65
set i_yaw = 45
set d_yaw = 0
set f_yaw = 60

#PID Controller Settings
set iterm_relax_type = GYRO
set iterm_relax_cutoff = 11
set abs_control_gain = 0
set use_integrated_yaw = OFF

set tpa_mode = PD
set tpa_rate = 10
set tpa_breakpoint = 1650

#RC smoothing settings
set rc_smoothing_type = INTERPOLATION
save

```

</details>

---

#### Возврат к BF 3.4.X {#revert-to-bf-34x}

<details>
<summary>
CLI: копировать/вставить
</summary>

```python
#Features to be off by Default
feature -AIRMODE

# Filter Settings
set gyro_lowpass_type = PT1
set gyro_lowpass_hz = 100
set gyro_lowpass2_type = PT1
set gyro_lowpass2_hz = 300

set dyn_lpf_gyro_min_hz = 0
set dyn_lpf_dterm_min_hz = 0

set dyn_notch_range = Low
set dyn_notch_width_percent = 0
set dyn_notch_q = 70
set dyn_notch_min_hz = 125

set dterm_lowpass_type = PT1
set dterm_lowpass_hz = 100
set dterm_lowpass2_type = PT1
set dterm_lowpass2_hz = 200

set d_min_roll = 0
set d_min_pitch = 0
set d_min_yaw = 0

# Default PIDs
set p_pitch = 50
set i_pitch = 50
set d_pitch = 27
set f_pitch = 150
set p_roll = 46
set i_roll = 45
set d_roll = 25
set f_roll = 150
set p_yaw = 70
set i_yaw = 45
set d_yaw = 0
set f_yaw = 0

#PID Controller Settings
set feedforward_transition = 0
set abs_control_gain = 0
set use_integrated_yaw = OFF
set anti_gravity_gain = 5000

#I-term Relax is OFF by Default
set iterm_relax_type = Setpoint
set iterm_relax_cutoff = 100
#if you turn on i-Term Relax, 3.4 defaults are below (take "#" off front)
#set iterm_relax_type = Gyro
#set iterm_relax_cutoff = 11

set tpa_mode = PD
set tpa_rate = 10
set tpa_breakpoint = 1650

#RC smoothing settings
set rc_smoothing_type = INTERPOLATION
save

```

</details>

---

#### Возврат к BF 3.2.x и 3.3.X (они были одинаковыми) {#revert-to-bf-32x--33x-they-were-the-same}

<details>
<summary>
CLI: копировать/вставить
</summary>

```python
#Features to be off by Default
feature -AIRMODE
feature -DYNAMIC_FILTER
feature -ANTI_GRAVITY

# Filter Settings
set gyro_lowpass_type = PT1
set gyro_lowpass_hz = 90
set gyro_lowpass2_type = PT1
set gyro_lowpass2_hz = 0

set dyn_lpf_gyro_min_hz = 0
set dyn_lpf_dterm_min_hz = 0

set gyro_notch1_hz = 400
set gyro_notch1_cutoff = 300
set gyro_notch2_hz = 200
set gyro_notch2_cutoff = 100

set dyn_notch_range = Low
set dyn_notch_width_percent = 0
set dyn_notch_q = 70
set dyn_notch_min_hz = 125

set dterm_lowpass_type = BIQUAD
set dterm_lowpass_hz = 100
set dterm_lowpass2_type = PT1
set dterm_lowpass2_hz = 0
set dterm_notch_hz = 260
set dterm_notch_cutoff = 160

set d_min_roll = 0
set d_min_pitch = 0
set d_min_yaw = 0

# Default PIDs
set p_pitch = 58
set i_pitch = 50
set d_pitch = 35
set f_pitch = 0
set p_roll = 40
set i_roll = 40
set d_roll = 30
set f_roll = 0
set p_yaw = 70
set i_yaw = 45
set d_yaw = 0
set f_yaw = 0

#PID Controller Settings
set feedforward_transition = 0
set iterm_relax = OFF
set abs_control_gain = 0
set use_integrated_yaw = OFF
set anti_gravity_gain = 1000

set tpa_mode = PD
set tpa_rate = 10
set tpa_breakpoint = 1650

#RC smoothing settings
set rc_smoothing_type = INTERPOLATION
save

```

</details>
