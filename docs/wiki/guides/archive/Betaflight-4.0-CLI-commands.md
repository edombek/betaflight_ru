# Справочник командной строки CLI 4.0 {#40-cli-command-line-reference}

**Для лучшего результата используйте Control F на клавиатуре и вставьте нужную команду CLI из вашего дампа в появившееся поле. **

## Команда GET {#get-command}

Введите "get" и часть имени команды CLI (пример: "get acc"). CLI вернёт все команды CLI, в имени которых есть эта часть, с текущим значением, а также допустимый диапазон значений или допустимые имена.
Это очень удобная функция, она позволяет легко находить имена переменных, которые затем можно скопировать из вывода CLI и вставить в поле ввода командной строки.

## dump {#dump}

**align_gyro** = DEFAULT
Допустимые значения: DEFAULT, CW0, CW90, CW180, CW270, CW0FLIP, CW90FLIP, CW180FLIP, CW270FLIP
Используется для ориентирования чипа гироскопа по направлению полёта. (меньше нагрузка на CPU, чем при ориентации платы)

**gyro_hardware_lpf = NORMAL**
Допустимые значения: NORMAL, 1KHZ_SAMPLING, EXPERIMENTAL
Настройка фильтра низких частот гироскопа

**gyro_32khz_hardware_lpf = NORMAL**
Допустимые значения: NORMAL, EXPERIMENTAL
Настройка фильтра низких частот гироскопа 32K

**gyro_sync_denom = 1**
Допустимый диапазон: 1 - 32
делитель синхронизации гироскопа, используемый для blackbox. _пример_ Gyro_sync_denom = 8 означает, что blackbox записывает 1/8 данных гироскопа.

**gyro_lowpass_type = BIQUAD**
Допустимые значения: PT1, BIQUAD

**gyro_lowpass_hz = 150**
Допустимый диапазон: 0 - 16000

**gyro_lowpass2_type = PT1**
Допустимые значения: PT1, BIQUAD

**gyro_lowpass2_hz = 0**
Допустимый диапазон: 0 - 16000

**gyro_notch1_hz = 0**
Допустимый диапазон: 0 - 16000

**gyro_notch1_cutoff = 0**
Допустимый диапазон: 0 - 16000

**gyro_notch2_hz = 0**
Допустимый диапазон: 0 - 16000

**gyro_notch2_cutoff = 0**
Допустимый диапазон: 0 - 16000

**gyro_calib_duration = 125**
Допустимый диапазон: 50 - 3000

**gyro_calib_noise_limit = 48**
Допустимый диапазон: 0 - 200

**gyro_overflow_detect = ALL**
Допустимые значения: OFF, YAW, ALL
Оси, к которым применяется обнаружение переполнения гироскопа
Gyro_overflow_detect — специальный код, предназначенный для решения проблем с переполнением на гироскопах ICM. По умолчанию он включён для всех осей. Отключать его неразумно, если на вашем кваде стоит гироскоп ICM. Для гироскопов MPU он не нужен и не полезен.

Гироскопы ICM подвержены проблемам переполнения-инверсии при очень высоких скоростях вращения. Если функция включена и установлена в ALL, защита от переполнения сработает и отключит все PID, когда любая ось превысит 1950 градусов/секунду.

**yaw_spin_recovery = ON**
Допустимые значения: OFF, ON
Yaw-Spin-Recovery-and-Gyro-Overflow-Detect
Эта новая функция, включённая по умолчанию в betaflight 3.4, снижает серьёзность и длительность некомандных сильных вращений по рысканию.
Например, если квадрокоптер задевает ворота, дерево, ветку или другой объект и это вызывает быстрое вращение по рысканию, он может уйти в «бесконечное» неконтролируемое вращение.
Обычно при этом слышен характерный трепещущий звук, и квад быстро набирает высоту — так называемая проблема Yaw Spin To The Moon (YSTTM). В 3.4 введены две программные функции, которые должны быстрее и чище взять такие вращения под контроль.
Yaw Spin Recovery предназначена в первую очередь для FPV-пилотов и лучше всего работает с гироскопами MPU.
LOS acro-пилоты, использующие высокие скорости рыскания, могут предпочесть отключить эту функцию.

**yaw_spin_threshold = 1950**
Допустимый диапазон: 500 - 1950
Значение «threshold» — это скорость вращения в градусах в секунду, при которой срабатывает защита от вращения.
Порог по умолчанию 1950 выбран для минимизации ложных срабатываний. Для FPV рекомендуется меньшее значение, например на 100-200 выше вашей максимальной настроенной скорости рыскания.
Например, квад с максимальной настроенной скоростью рыскания 700 градусов/сек:
Слишком низкий порог может вызвать ложные срабатывания и задержать возврат к нормальному управлению.

**gyro_use_32khz = OFF**
Допустимые значения: OFF, ON

**gyro_to_use = FIRST**
Допустимые значения: FIRST, SECOND, BOTH

**dyn_notch_range = AUTO**
Допустимые значения: HIGH, MEDIUM, LOW, AUTO

**dyn_notch_width_percent = 8**
Допустимый диапазон: 0 - 20

**dyn_notch_q = 120**
Допустимый диапазон: 1 - 1000

**dyn_notch_min_hz = 150**
Допустимый диапазон: 1 - 1000

**dyn_lpf_gyro_min_hz = 150**
Допустимый диапазон: 0 - 1000

**dyn_lpf_gyro_max_hz = 450**
Допустимый диапазон: 0 - 1000

**align_acc = DEFAULT**
Допустимые значения: DEFAULT, CW0, CW90, CW180, CW270, CW0FLIP, CW90FLIP, CW180FLIP, CW270FLIP

**acc_hardware = AUTO**
Допустимые значения: AUTO, NONE, ADXL345, MPU6050, MMA8452, BMA280, LSM303DLHC, MPU6000, MPU6500, MPU9250, ICM20601, ICM20602, ICM20608G, ICM20649, ICM20689, BMI160, FAKE

**acc_lpf_hz = 10**
Допустимый диапазон: 0 - 400

**acc_trim_pitch = 0**
Допустимый диапазон: -300 - 300

**acc_trim_roll = 0**
Допустимый диапазон: -300 - 300

**acc_calibration = 0,0,0**
Длина массива: 3

**mid_rc = 1500**
Допустимый диапазон: 1200 - 1700

**min_check = 1050**
Допустимый диапазон: 750 - 2250

**max_check = 1900**
Допустимый диапазон: 750 - 2250

**rssi_channel = 0**
Допустимый диапазон: 0 - 18

**rssi_src_frame_errors = OFF**
Допустимые значения: OFF, ON

**rssi_scale = 100**
Допустимый диапазон: 1 - 255

**rssi_invert = OFF**
Допустимые значения: OFF, ON

**rc_interp = AUTO**
Допустимые значения: OFF, PRESET, AUTO, MANUAL

**rc_interp_ch = RPYT**
Допустимые значения: RP, RPY, RPYT, T, RPT

**rc_interp_int = 19**
Допустимый диапазон: 1 - 50

**rc_interp_ch = RPYT**
Допустимые значения: RP, RPY, RPYT, T, RPT

**rc_interp_int = 19**
Допустимый диапазон: 1 - 50

**rc_smoothing_type = FILTER**
Допустимые значения: INTERPOLATION, FILTER
[см. заметки по настройке 3.4](/docs/wiki/tuning/older/3-4-tuning-notes)

**rc_smoothing_input_hz = 0**
Допустимый диапазон: 0 - 255
Spektrum-and-RC-Smoothing-Filter

**rc_smoothing_derivative_hz = 0**
Допустимый диапазон: 0 - 255
Spektrum-and-RC-Smoothing-Filter

**rc_smoothing_debug_axis = ROLL**
Допустимые значения: ROLL, PITCH, YAW, THROTTLE

**rc_smoothing_input_type = BIQUAD**
Допустимые значения: PT1, BIQUAD

**rc_smoothing_derivative_type = BIQUAD**
Допустимые значения: OFF, PT1, BIQUAD

**rc_smoothing_auto_smoothness = 10**
Допустимый диапазон: 0 - 50

**fpv_mix_degrees = 0**
Допустимый диапазон: 0 - 90

**max_aux_channels = 14**
Допустимый диапазон: 0 - 14

**serialrx_provider = SPEK1024**
Допустимые значения: SPEK1024, SPEK2048, SBUS, SUMD, SUMH, XB-B, XB-B-RJ01, IBUS, JETIEXBUS, CRSF, SRXL, CUSTOM, FPORT

**serialrx_inverted = OFF**
Допустимые значения: OFF, ON

**spektrum_sat_bind = 0**
Допустимый диапазон: 0 - 10

**spektrum_sat_bind_autoreset = ON**
Допустимые значения: OFF, ON

**airmode_start_throttle_percent = 32**
Допустимый диапазон: 0 - 100
AirMode остаётся выключенным, пока газ впервые не достигнет этого значения. После этого AirMode всегда включён. Учтите, что пользователям режима 3D нужно перенастроить порог на что-то другое, иначе airmode был бы всегда включён.

**x_min_usec = 885**
Допустимый диапазон: 750 - 2250

**rx_max_usec = 2115**
Допустимый диапазон: 750 - 2250

**serialrx_halfduplex = OFF**
Допустимые значения: OFF, ON

**adc_device = 1**
Допустимый диапазон: 0 - 3

**adc_vrefint_calibration = 0**
Допустимый диапазон: 0 - 2000

**adc_tempsensor_calibration30 = 0**
Допустимый диапазон: 0 - 2000

**adc_tempsensor_calibration110 = 0**
Допустимый диапазон: 0 - 2000

**input_filtering_mode = OFF**
Допустимые значения: OFF, ON

**blackbox_p_ratio = 32**
Допустимый диапазон: 0 - 32767

**blackbox_device = SDCARD**
Допустимые значения: NONE, SPIFLASH, SDCARD, SERIAL

**blackbox_record_acc = ON**
Допустимые значения: OFF, ON

**blackbox_mode = NORMAL**
Допустимые значения: NORMAL, MOTOR_TEST, ALWAYS

**min_throttle = 1070**
Допустимый диапазон: 750 - 2250

**pid_at_min_throttle = ON**
profile 0
Допустимые значения: OFF, ON
pid_at_min_throttle позволяет коптеру продолжать работу алгоритма PID даже на минимальном газе. Но pid_at_min_throttle сохраняет активными только P и D, I обнуляется

**max_throttle = 2000**
Допустимый диапазон: 750 - 2250

**min_command = 1000**
Допустимый диапазон: 750 - 2250

**dshot_idle_value = 550**
Допустимый диапазон: 0 - 2000

**dshot_burst = OFF**
Допустимые значения: OFF, ON
[подробности](/docs/wiki/guides/current/DSHOT-RPM-Filtering#dma)

**use_unsynced_pwm = OFF**
Допустимые значения: OFF, ON

**motor_pwm_protocol = ONESHOT125**
Допустимые значения: OFF, ONESHOT125, ONESHOT42, MULTISHOT, BRUSHED, DSHOT150, DSHOT300, DSHOT600, DSHOT1200, PROSHOT1000

**motor_pwm_rate = 480**
Допустимый диапазон: 200 - 32000

**motor_pwm_inversion = OFF**
Допустимые значения: OFF, ON

**motor_poles = 14**
Допустимый диапазон: 4 - 255
ESC сообщают erpm, которые нужно перевести в rpm, используя число полюсов (магнитов) моторов. Обычные моторы 5" имеют 14 полюсов, это значение по умолчанию. Меньшие моторы имеют меньше полюсов, часто 12. Посчитайте их или посмотрите характеристики мотора
[подробности](/docs/wiki/guides/current/DSHOT-RPM-Filtering)

**thr_corr_value = 0**
Допустимый диапазон: 0 - 150

**thr_corr_angle = 800**
Допустимый диапазон: 1 - 900

**failsafe_delay = 4**
Допустимый диапазон: 0 - 200

**failsafe_throttle = 1000**
Допустимый диапазон: 750 - 2250

**failsafe_throttle_low_delay = 100**
Допустимый диапазон: 0 - 300

**failsafe_switch_mode = STAGE1**
Допустимые значения: STAGE1, KILL, STAGE2

**failsafe_throttle_low_delay = 100**
Допустимый диапазон: 0 - 300

**failsafe_procedure = DROP**
Допустимые значения: AUTO-LAND, DROP, GPS-RESCUE

**align_board_roll = 0**
Допустимый диапазон: -180 - 360

**align_board_pitch = 0**
Допустимый диапазон: -180 - 360

**align_board_yaw = 0**
Допустимый диапазон: -180 - 360

**gimbal_mode = NORMAL**
Допустимые значения: NORMAL, MIXTILT

**bat_capacity = 0**
Допустимый диапазон: 0 - 20000

**vbat_max_cell_voltage = 430**
Допустимый диапазон: 100 - 500

**vbat_full_cell_voltage = 410**
Допустимый диапазон: 100 - 500

**vbat_min_cell_voltage = 330**
Допустимый диапазон: 100 - 500

**vbat_warning_cell_voltage = 350**
Допустимый диапазон: 100 - 500

**vbat_hysteresis = 1**
Допустимый диапазон: 0 - 250

**current_meter = ADC**
Допустимые значения: NONE, ADC, VIRTUAL, ESC, MSP

**battery_meter = ADC**
Допустимые значения: NONE, ADC, ESC

**vbat_detect_cell_voltage = 300**
Допустимый диапазон: 0 - 2000

**use_vbat_alerts = ON**
Допустимые значения: OFF, ON

**use_cbat_alerts = OFF**
Допустимые значения: OFF, ON

**cbat_alert_percent = 10**
Допустимый диапазон: 0 - 100

**force_battery_cell_count = 0**
Допустимый диапазон: 0 - 24

**vbat_scale = 110**
Допустимый диапазон: 0 - 255

**vbat_divider = 10**
Допустимый диапазон: 1 - 255

**vbat_multiplier = 1**
Допустимый диапазон: 1 - 255

**ibata_scale = 250**
Допустимый диапазон: -16000 - 16000

_**ibata_set **_

**ibatv_scale = 0**
Допустимый диапазон: -16000 - 16000

_**ibatv_set **_

**beeper_inversion = ON**
Допустимые значения: OFF, ON

**beeper_od = OFF**
Допустимые значения: OFF, ON

**beeper_frequency = 3800**
Допустимый диапазон: 0 - 16000

**beeper_dshot_beacon_tone = 1**
Допустимый диапазон: 1 - 5

**yaw_motors_reversed = OFF**
Допустимые значения: OFF, ON

**crashflip_motor_percent = 0**
Допустимый диапазон: 0 - 100

**3d_deadband_low = 1406**
Допустимый диапазон: 750 - 1500

**3d_deadband_high = 1514**
Допустимый диапазон: 1500 - 2250

**3d_neutral = 1460**
Допустимый диапазон: 750 - 2250

**3d_deadband_throttle = 50**
Допустимый диапазон: 1 - 100

**3d_limit_low = 1000**
Допустимый диапазон: 750 - 1500

**3d_limit_high = 2000**
Допустимый диапазон: 1500 - 2250

**3d_switched_mode = OFF**
Допустимые значения: OFF, ON

**servo_center_pulse = 1500**
Допустимый диапазон: 750 - 2250

**servo_pwm_rate = 50**
Допустимый диапазон: 50 - 498

**servo_lowpass_hz = 0**
Допустимый диапазон: 0 - 400

**tri_unarmed_servo = ON**
Допустимые значения: OFF, ON

**channel_forwarding_start = 4**
Допустимый диапазон: 4 - 18

**reboot_character = 82**
Допустимый диапазон: 48 - 126

**serial_update_rate_hz = 100**
Допустимый диапазон: 100 - 2000

**imu_dcm_kp = 2500**
Допустимый диапазон: 0 - 32000

**imu_dcm_ki = 0**
Допустимый диапазон: 0 - 32000

**small_angle = 25**
Допустимый диапазон: 0 - 180

**auto_disarm_delay = 5**
Допустимый диапазон: 0 - 60

**gyro_cal_on_first_arm = OFF**
Допустимые значения: OFF, ON

**gps_provider = NMEA**
Допустимые значения: NMEA, UBLOX, MSP

**gps_sbas_mode = AUTO**
Допустимые значения: AUTO, EGNOS, WAAS, MSAS, GAGAN

**gps_auto_config = ON**
Допустимые значения: OFF, ON

**gps_auto_baud = OFF**
Допустимые значения: OFF, ON

**gps_ublox_use_galileo = OFF**
Допустимые значения: OFF, ON

**gps_rescue_angle = 32**
Допустимый диапазон: 0 - 200
GPS-rescue-mode

**gps_rescue_initial_alt = 50**
Допустимый диапазон: 20 - 100

**gps_rescue_descent_dist = 200**
Допустимый диапазон: 30 - 500

**gps_rescue_ground_speed = 2000**
Допустимый диапазон: 30 - 3000

**gps_rescue_throttle_p = 150**
Допустимый диапазон: 0 - 500

**gps_rescue_throttle_i = 20**
Допустимый диапазон: 0 - 500

**gps_rescue_throttle_d = 50**
Допустимый диапазон: 0 - 500

**gps_rescue_velocity_p = 80**
Допустимый диапазон: 0 - 500

**gps_rescue_velocity_i = 20**
Допустимый диапазон: 0 - 500

**gps_rescue_velocity_d = 15**
Допустимый диапазон: 0 - 500

**gps_rescue_yaw_p = 40**
Допустимый диапазон: 0 - 500

**gps_rescue_throttle_min = 1200**
Допустимый диапазон: 1000 - 2000

**gps_rescue_throttle_max = 1600**
Допустимый диапазон: 1000 - 2000

**gps_rescue_throttle_hover = 1280**
Допустимый диапазон: 1000 - 2000

**gps_rescue_sanity_checks = RESCUE_SANITY_ON**
Допустимые значения: RESCUE_SANITY_OFF, RESCUE_SANITY_ON, RESCUE_SANITY_FS_ONLY

**gps_rescue_min_sats = 8**
Допустимый диапазон: 0 - 50

**gps_rescue_min_dth = 100**
Допустимый диапазон: 50 - 1000

**3d_deadband_low = 1406**
Допустимый диапазон: 750 - 1500

**3d_deadband_high = 1514**
Допустимый диапазон: 1500 - 2250

**3d_deadband_throttle = 50**
Допустимый диапазон: 1 - 100

**deadband = 0**
Допустимый диапазон: 0 - 32

**yaw_deadband = 0**
Допустимый диапазон: 0 - 100

**yaw_deadband = 0**
Допустимый диапазон: 0 - 100

**yaw_control_reversed = OFF**
Допустимые значения: OFF, ON

**pid_process_denom = 4**
Допустимый диапазон: 1 - 16

**runaway_takeoff_prevention**

Runaway-Takeoff-Prevention
Установите OFF, чтобы полностью отключить функцию. Учтите, что защиты от событий неуправляемого взлёта не будет, и прошивка будет вести себя так же, как до реализации функции.

Остальные параметры влияют на логику, используемую для определения нормального управляемого полёта и отключения функции до конца заряда батареи:

**runaway_takeoff_deactivate_delay**

Это количество успешного времени полёта в миллисекундах, которое должно накопиться для отключения функции. Допустимые значения от 100 (0,1 секунды) до 1000 (1 секунды). Значение по умолчанию 500 (0,5 секунды) кажется очень надёжным, и его не должно потребоваться менять. Цель — отключить логику через «разумный», но короткий промежуток времени, как только мы определили, что аппарат летит нормально. Однако мы хотим, чтобы она отключилась до того, как мы можем достичь первой точки, где возможен краш или другое событие (например, у первых ворот во время гонки). Увеличение этого значения задержит отключение, и возможен случай, когда краш или задевание ворот/ветки вызовет непреднамеренный дизарм. Слишком сильное уменьшение значения может привести к тому, что логика отключится слишком рано и не обеспечит защиту при событии неуправляемого взлёта. Важно отметить, что задержка — это накопленное время полёта, в течение которого выполняются другие критерии, такие как уровень газа, активность стиков и т. д. Таким образом, «реальное» прошедшее время до отключения может быть больше 0,5 секунды, если газ падал ниже предела или если стики R/P/Y были в центре. Фактическое поведение можно посмотреть с помощью логирования blackbox — см. раздел отладки ниже.

**runaway_takeoff_deactivate_throttle_percent**

Определяет минимальный порог газа в процентах, при котором полёт можно считать успешным. Допустимые значения от 0 до 100. Помимо уровня газа логика также требует активности по стикам крена, тангажа или рыскания, а также успешного управления аппаратом PID-контроллером с удержанием PID_sum под контролем. Когда эти условия выполнены, логика накапливает успешное время полёта. Обычно вам не потребуется менять это значение, так как большинству квадов для взлёта/висения нужно около 25% газа или больше. Исключением может быть чрезвычайно мощный или лёгкий аппарат, способный хорошо летать значительно ниже 25% газа. В этом случае вы можете захотеть уменьшить это значение ближе к вашему фактическому проценту газа висения. Если это значение слишком низкое, логика может отключиться слишком быстро и не сработать при реальном событии неуправляемого взлёта. Слишком высокое значение приведёт к тому, что логике потребуется больше времени полёта для отключения, так как она накапливает время только когда газ выше настройки.

**tlm_inverted = OFF**
Допустимые значения: OFF, ON

**tlm_halfduplex = ON**
Допустимые значения: OFF, ON

**frsky_default_lat = 0**
Допустимый диапазон: -9000 - 9000

**frsky_default_long = 0**
Допустимый диапазон: -18000 - 18000

**frsky_gps_format = 0**
Допустимый диапазон: 0 - 1

**frsky_unit = IMPERIAL**
Допустимые значения: IMPERIAL, METRIC

**frsky_vfas_precision = 0**
Допустимый диапазон: 0 - 1

**hott_alarm_int = 5**
Допустимый диапазон: 0 - 120

**pid_in_tlm = OFF**
Допустимые значения: OFF, ON

**report_cell_voltage = OFF**
Допустимые значения: OFF, ON

**ibus_sensor = 1,2,3,0,0,0,0,0,0,0,0,0,0,0,0**
Длина массива: 15

**mavlink_mah_as_heading_divisor = 0**
Допустимый диапазон: 0 - 30000

**ledstrip_visual_beeper = OFF**
Допустимые значения: OFF, ON
Если включено и режим LEDLOW активен (то есть LED-лента выключена), мигать LED-лентой синхронно со звуковым сигналом как визуальный индикатор в случаях, когда аппарат слишком далеко, чтобы услышать бипер, / летает несколько аппаратов.

**ledstrip_grb_rgb = GRB**
Допустимые значения: GRB, RGB
Подробнее см. [руководство по функциональности LED-ленты](/docs/wiki/guides/current/LED-Strip-Functionality#ws2811-vs-ws2812)

**sdcard_detect_inverted = OFF**
Допустимые значения: OFF, ON

**sdcard_mode = SPI**
Допустимые значения: OFF, SPI, SDIO

**sdcard_dma = OFF**
Допустимые значения: OFF, ON

**sdcard_spi_bus = 2**
Допустимый диапазон: 0 - 3

**osd_units = METRIC**
Допустимые значения: IMPERIAL, METRIC

**osd_warn_arming_disable = ON**
Допустимые значения: OFF, ON

**osd_warn_batt_not_full = ON**
Допустимые значения: OFF, ON

**osd_profile = 1**
Допустимый диапазон: 1 - 3

**system_hse_mhz = 8**
Допустимый диапазон: 0 - 30

**task_statistics = ON**
Допустимые значения: OFF, ON

**debug_mode = NONE**
Допустимые значения: NONE, CYCLETIME, BATTERY, GYRO_FILTERED, ACCELEROMETER, PIDLOOP, GYRO_SCALED, RC_INTERPOLATION, ANGLERATE, ESC_SENSOR, SCHEDULER, STACK, ESC_SENSOR_RPM, ESC_SENSOR_TMP, ALTITUDE, FFT, FFT_TIME, FFT_FREQ, RX_FRSKY_SPI, RX_SFHSS_SPI, GYRO_RAW, DUAL_GYRO, DUAL_GYRO_RAW, DUAL_GYRO_COMBINE, DUAL_GYRO_DIFF, MAX7456_SIGNAL, MAX7456_SPICLOCK, SBUS, FPORT, RANGEFINDER, RANGEFINDER_QUALITY, LIDAR_TF, ADC_INTERNAL, RUNAWAY_TAKEOFF, SDIO, CURRENT_SENSOR, USB, SMARTAUDIO, RTH, ITERM_RELAX, ACRO_TRAINER, RC_SMOOTHING, RX_SIGNAL_LOSS, RC_SMOOTHING_RATE, ANTI_GRAVITY, DYN_LPF, RX_SPEKTRUM_SPI

**rate_6pos_switch = OFF**
Допустимые значения: OFF, ON

**cpu_overclock = OFF**
Допустимые значения: OFF, 192MHZ, 216MHZ, 240MHZ

**pwr_on_arm_grace = 5**
Допустимый диапазон: 0 - 30

**vtx_band = 4**
Допустимый диапазон: 0 - 5
0=user, 1=A, 2=B, 3=E, 4=F(Airwaves/Fatshark), 5=Raceband

**vtx_channel = 1**
Допустимый диапазон: 1 - 8
VTX-CLI-Settings

**vtx_power = 1**
Допустимый диапазон: 0 - 4
for SmartAudio: 0=25mW, 1=25mW, 2=200mW, 3=500mW, 4=800mW
for TBS Unify Nano: 0=25mW, 1=25mW, 2=50mW
for IRC-Tramp: 0=25mW, 1=25mW, 2=100mW, 3=200mW, 4=400mW, 5=600mW

**vtx_low_power_disarm = OFF**
Допустимые значения: OFF, ON, UNTIL_FIRST_ARM
Если ON и полётный контроллер разармирован, выходная мощность видеопередатчика будет установлена на минимальное значение (vtx_power=1). Иначе выходная мощность видеопередатчика будет установлена на настроенное значение 'vtx_power'. (Одно исключение: если произошёл failsafe приёмника, выходная мощность не будет снижена.)

**vtx_freq = 5740**
Допустимый диапазон: 0 - 5999
если vtx_band!=0 и VTX подключён, показывает частоту в MHz
если vtx_band==0, задаёт частоту в MHz
если vtx_band==0 и vtx_freq==0, настройки не будут отправлены на VTX
Например, чтобы настроить VTX на диапазон 'F' и канал '6' (5840 MHz), войдите в CLI и введите:
set vtx_band = 4
set vtx_channel = 6
save
Конфигурация VTX не изменится до 'save' и перезапуска. Если всё прошло успешно, ввод 'get vtx_freq' покажет текущее значение частоты в MHz.

Таблица частот:
Канал
1 2 3 4 5 6 7 8
Диапазон 1: 5865 5845 5825 5805 5785 5765 5745 5725 (A: Boscam A / TBS / RC305)
Диапазон 2: 5733 5752 5771 5790 5809 5828 5847 5866 (B: Boscam B)
Диапазон 3: 5705 5685 5665 5645 5885 5905 5925 5945 (E: Boscam E / DJI)
Диапазон 4: 5740 5760 5780 5800 5820 5840 5860 5880 (F: IRC NexWave / Fatshark)
Диапазон 5: 5658 5695 5732 5769 5806 5843 5880 5917 (R: Raceband)

**vtx_pit_mode_freq = 0**
Допустимый диапазон: 0 - 5999

**vtx_halfduplex = ON**
Допустимые значения: OFF, ON

**vcd_video_system = AUTO**
Допустимые значения: AUTO, PAL, NTSC

**max7456_clock = DEFAULT**
Допустимые значения: HALF, DEFAULT, FULL

**max7456_spi_bus = 3**
Допустимый диапазон: 0 - 3

**max7456_preinit_opu = OFF**
Допустимые значения: OFF, ON

**displayport_msp_col_adjust = 0**
Допустимый диапазон: -6 - 0

**displayport_msp_row_adjust = 0**
Допустимый диапазон: -3 - 0

**displayport_max7456_col_adjust = 0**
Допустимый диапазон: -6 - 0

**displayport_max7456_row_adjust = 0**
Допустимый диапазон: -3 - 0

**displayport_max7456_inv = OFF**
Допустимые значения: OFF, ON

**displayport_max7456_blk = 0**
Допустимый диапазон: 0 - 3

**displayport_max7456_wht = 2**
Допустимый диапазон: 0 - 3

**esc_sensor_halfduplex = OFF**
Допустимые значения: OFF, ON

**led_inversion = 0**
Допустимый диапазон: 0 - 7

**camera_control_mode = HARDWARE_PWM**
Допустимые значения: HARDWARE_PWM, SOFTWARE_PWM, DAC
режим работы: software_pwm наименее ограничен в плане выбора доступных PIN, но для правильной работы ему нужны и резистор, и конденсатор; hardware_pwm почти гарантированно работает только с резистором, если вы можете выделить для него таймер; dac (пока не реализован) поддерживается на очень немногих FC, у которых выведен и не занят другими функциями контакт DAC, он работает через прямое подключение к камере.
[Управление камерой](/docs/wiki/guides/current/FPV-Camera-Control-Joystick-Emulation)

**camera_control_ref_voltage = 330**
Допустимый диапазон: 200 - 400
напряжение (шагами по 10 мВ), измеренное на плавающих контактах OSD и GND вашей камеры, обычно 3V3, но не гарантированно, например, у моей RunCam Sky 3V4, а некоторые камеры, по сообщениям, имеют всего 3V1.

**camera_control_key_delay = 180**
Допустимый диапазон: 100 - 500
длительность каждого нажатия клавиши (в мс присутствия на контакте camera_control; после консультации с RunCam оно было установлено в 180 мс, чтобы подойти большинству камер, хотя некоторые из них принимают всего 125 мс.

**camera_control_internal_resistance = 470**
Допустимый диапазон: 10 - 1000
внутреннее сопротивление (шагами по 100 Ω) вашей камеры, у большинства производных HS1177 оно 47 kΩ, но это не гарантируется. Вам придётся определить это значение для своей камеры, если значение по умолчанию не работает.

**camera_control_inverted = OFF**
Допустимые значения: OFF, ON

**pinio_config = 1,1,1,1**
Длина массива: 4
Pinio-and-PinioBox

**pinio_box = 255,255,255,255**
Длина массива: 4

**usb_hid_cdc = OFF**
Допустимые значения: OFF, ON
Поддержка HID-джойстика в настоящее время доступна только на платах F4 / F7.

**usb_msc_pin_pullup = ON**
Допустимые значения: OFF, ON

**flash_spi_bus = 3**
Допустимый диапазон: 0 - 3

**rcdevice_init_dev_attempts = 6**
Допустимый диапазон: 0 - 10

**rcdevice_init_dev_attempt_interval = 1000**
Допустимый диапазон: 0 - 327680500

**gyro_1_bustype = SPI**
Допустимые значения: NONE, I2C, SPI, SLAVE

**gyro_1_spibus = 1**
Допустимый диапазон: 0 - 3

**gyro_1_i2cBus = 0**
Допустимый диапазон: 0 - 3

**gyro_1_i2c_address = 0**
Допустимый диапазон: 0 - 119

**gyro_1_sensor_align = CW0**
Допустимые значения: DEFAULT, CW0, CW90, CW180, CW270, CW0FLIP, CW90FLIP, CW180FLIP, CW270FLIP

**gyro_2_bustype = SPI**
Допустимые значения: NONE, I2C, SPI, SLAVE

**gyro_2_spibus = 1**
Допустимый диапазон: 0 - 3

**gyro_2_i2cBus = 0**
Допустимый диапазон: 0 - 3

**gyro_2_i2c_address = 0**
Допустимый диапазон: 0 - 119

**gyro_2_sensor_align = DEFAULT**
Допустимые значения: DEFAULT, CW0, CW90, CW180, CW270, CW0FLIP, CW90FLIP, CW180FLIP, CW270FLIP

_timezone_offset_minutes = 0_

**dyn_lpf_dterm_min_hz = 150**
profile 0
Допустимый диапазон: 0 - 1000

**dyn_lpf_dterm_max_hz = 250**
profile 0
Допустимый диапазон: 0 - 1000

**dterm_lowpass_type = BIQUAD**
profile 0
Допустимые значения: PT1, BIQUAD

**dterm_lowpass_hz = 150**
profile 0
Допустимый диапазон: 0 - 16000

**dterm_lowpass2_type = BIQUAD**
profile 0
Допустимые значения: PT1, BIQUAD

**dterm_lowpass2_hz = 150**
profile 0
Допустимый диапазон: 0 - 16000

**dterm_notch_hz = 0**
profile 0
Допустимый диапазон: 0 - 16000

**dterm_notch_cutoff = 0**
profile 0
Допустимый диапазон: 0 - 16000

**vbat_pid_gain = OFF**
profile 0
Допустимые значения: OFF, ON

**pid_at_min_throttle = ON**
profile 0
Допустимые значения: OFF, ON

**anti_gravity_mode = SMOOTH**
profile 0
Допустимые значения: SMOOTH, STEP

**anti_gravity_threshold = 250**
profile 0
Допустимый диапазон: 20 - 1000

**anti_gravity_gain = 5000**
profile 0
Допустимый диапазон: 1000 - 30000

**feedforward_transition = 0**
profile 0
Допустимый диапазон: 0 - 100

**acc_limit_yaw = 0**
profile 0
Допустимый диапазон: 0 - 500

**acc_limit_yaw = 0**
profile 0
Допустимый диапазон: 0 - 500

**acc_limit = 0**
profile 0
Допустимый диапазон: 0 - 500

**crash_dthreshold = 50**
profile 0
Допустимый диапазон: 0 - 2000

**crash_gthreshold = 400**
profile 0
Допустимый диапазон: 0 - 2000

**crash_setpoint_threshold = 350**
profile 0
Допустимый диапазон: 0 - 2000

**crash_time = 500**
profile 0
Допустимый диапазон: 0 - 5000

**crash_delay = 0**
profile 0
Допустимый диапазон: 0 - 500

**crash_recovery_angle = 10**
profile 0
Допустимый диапазон: 0 - 30

**crash_recovery_rate = 100**
profile 0
Допустимый диапазон: 0 - 255

**crash_limit_yaw = 200**
profile 0
Допустимый диапазон: 0 - 1000

**crash_recovery_angle = 10**
profile 0
Допустимый диапазон: 0 - 30

**crash_recovery_rate = 100**
profile 0
Допустимый диапазон: 0 - 255

**crash_recovery = OFF**
profile 0
Допустимые значения: OFF, ON, BEEP

**iterm_rotation = ON**
profile 0
Допустимые значения: OFF, ON

**smart_feedforward = OFF**
profile 0
Допустимые значения: OFF, ON

**iterm_relax = RP**
profile 0
Допустимые значения: OFF, RP, RPY, RP_INC, RPY_INC

**iterm_relax_type = SETPOINT**
profile 0
Допустимые значения: GYRO, SETPOINT

**iterm_relax_cutoff = 20**
profile 0
Допустимый диапазон: 1 - 100

**iterm_relax_type = SETPOINT**
profile 0
Допустимые значения: GYRO, SETPOINT

**iterm_relax_cutoff = 20**
profile 0
Допустимый диапазон: 1 - 100

**iterm_windup = 100**
profile 0
Допустимый диапазон: 30 - 100

**iterm_limit = 400**
profile 0
Допустимый диапазон: 0 - 500

**pidsum_limit = 500**
profile 0
Допустимый диапазон: 100 - 1000

**pidsum_limit_yaw = 400**
profile 0
Допустимый диапазон: 100 - 1000

**pidsum_limit_yaw = 400**
profile 0
Допустимый диапазон: 100 - 1000

**yaw_lowpass_hz = 0**
profile 0
Допустимый диапазон: 0 - 500

**throttle_boost = 5**
profile 0
Допустимый диапазон: 0 - 100

**throttle_boost_cutoff = 15**
profile 0
Допустимый диапазон: 5 - 50

**throttle_boost_cutoff = 15**
profile 0
Допустимый диапазон: 5 - 50

**acro_trainer_angle_limit = 20**
profile 0
Допустимый диапазон: 10 - 80

**acro_trainer_lookahead_ms = 50**
profile 0
Допустимый диапазон: 10 - 200

**acro_trainer_debug_axis = ROLL**
profile 0
Допустимые значения: ROLL, PITCH

**acro_trainer_gain = 75**
profile 0
Допустимый диапазон: 25 - 255

**p_pitch = 50**
profile 0
Допустимый диапазон: 0 - 200

**i_pitch = 75**
profile 0
Допустимый диапазон: 0 - 200

**align_board_pitch = 0**
Допустимый диапазон: -180 - 360

**d_pitch = 32**
profile 0
Допустимый диапазон: 0 - 200

**f_pitch = 60**
profile 0
Допустимый диапазон: 0 - 2000

**p_roll = 46**
profile 0
Допустимый диапазон: 0 - 200

**i_roll = 65**
profile 0
Допустимый диапазон: 0 - 200

**align_board_roll = 0**
Допустимый диапазон: -180 - 360

**d_roll = 30**
profile 0
Допустимый диапазон: 0 - 200

**f_roll = 60**
profile 0
Допустимый диапазон: 0 - 2000

**p_yaw = 45**
profile 0
Допустимый диапазон: 0 - 200

**i_yaw = 100**
profile 0
Допустимый диапазон: 0 - 200

**align_board_yaw = 0**
Допустимый диапазон: -180 - 360

**d_yaw = 0**
profile 0
Допустимый диапазон: 0 - 200

**use_integrated_yaw = OFF**
profile 0
Допустимые значения: OFF, ON

**integrated_yaw_relax = 200**
profile 0
Допустимый диапазон: 0 - 255

**f_yaw = 100**
profile 0
Допустимый диапазон: 0 - 2000

**_angle_level_strength = 50_**
profile 0
Допустимый диапазон: 0 - 200

**horizon_level_strength = 50**
profile 0
Допустимый диапазон: 0 - 200

**horizon_transition = 75**
profile 0
Допустимый диапазон: 0 - 200

**level_limit = 55**
profile 0
Допустимый диапазон: 10 - 90

**horizon_tilt_effect = 75**
profile 0
Допустимый диапазон: 0 - 250

**horizon_tilt_expert_mode = OFF**
profile 0
Допустимые значения: OFF, ON

**abs_control_gain = 0**
profile 0
Допустимый диапазон: 0 - 20

**abs_control_limit = 90**
profile 0
Допустимый диапазон: 10 - 255

**abs_control_error_limit = 20**
profile 0
Допустимый диапазон: 1 - 45

**abs_control_cutoff = 11**
profile 0
Допустимый диапазон: 1 - 45

**use_integrated_yaw = OFF**
profile 0
Допустимые значения: OFF, ON

**integrated_yaw_relax = 200**
profile 0
Допустимый диапазон: 0 - 255

**launch_control_mode = NORMAL**
profile 0
Допустимые значения: NORMAL, PITCHONLY, FULL
Launch-Control

**launch_trigger_allow_reset = ON**
profile 0
Допустимые значения: OFF, ON

**launch_trigger_throttle_percent = 20**
profile 0
Допустимый диапазон: 0 - 90

**launch_angle_limit = 0**
profile 0
Допустимый диапазон: 0 - 80

**launch_control_gain = 40**
profile 0
Допустимый диапазон: 0 - 200

**thr_mid = 50**
rateprofile 0
Допустимый диапазон: 0 - 100

**thr_expo = 0**
rateprofile 0
Допустимый диапазон: 0 - 100

**rates_type = BETAFLIGHT**
rateprofile 0
Допустимые значения: BETAFLIGHT, RACEFLIGHT
Допустимый диапазон: 0 - 100

**tpa_breakpoint = 1500**
rateprofile 0
Допустимый диапазон: 750 - 2250

**tpa_mode = D**
rateprofile 0
Допустимые значения: PD, D

**throttle_limit_type = OFF**
rateprofile 0
Допустимые значения: OFF, SCALE, CLIP

**throttle_limit_percent = 100**
rateprofile 0
Допустимый диапазон: 25 - 100

**roll_rate_limit = 1998**
rateprofile 0
Допустимый диапазон: 200 - 1998

**pitch_rate_limit = 1998**
rateprofile 0
Допустимый диапазон: 200 - 1998

**yaw_rate_limit = 1998**
rateprofile 0
Допустимый диапазон: 200 - 1998

_\*telemetry_disabled_voltage = OFF_

_Через_

_\*telemetry_disabled_temperature = OFF_

_\*gps_ublox_use_galileo = OFF_

_\*gps_set_home_point_once = OFF_

_\*gps_rescue_allow_arming_without_fix = OFF_

_\*gps_rescue_use_mag = ON_

_\*thrust_linear = 0_

https://github.com/betaflight/betaflight/pull/7304

_\*scheduler_optimize_rate = OFF_

_\*dterm_cut_percent = 65_

d_cut

_\*dterm_cut_gain = 15_

_\*dterm_cut_range_hz = 40_

_\*dterm_cut_lowpass_hz = 7_

_\*integrated_yaw_relax = 200_

_\*use_integrated_yaw = OFF_

_\*gyro_rpm_notch_q = 500_

_\*gyro_rpm_notch_min = 100_

_\*dterm_rpm_notch_harmonics = 1_

_\*dterm_rpm_notch_q = 500_

_\*dterm_rpm_notch_min = 100_

_\*gyro_rpm_notch_harmonics_

_\*airmode_noise_reduction_
