# Телеметрия MAVLink для подключения Betaflight к наземной станции Mission Planner {#mavlink-telemetry-to-connect-betaflight-to-the-mission-planner-ground-control-station}

Betaflight можно подключить к наземным станциям управления в режиме ExpressLRS-MAVLink:
https://www.expresslrs.org/software/mavlink/

## Прошивка Betaflight {#betaflight-firmware-flashing}

Задайте MAVLink как протокол Serial RX и протокол телеметрии и прошейте прошивку.
![image](/img/mavlink/mavlink_flash.jpg)

Если в будущем вы захотите использовать и протокол CRSF, задайте опции SERIALRX_CRSF и TELEMETRY_CRSF как Custom Defines.

## Настройка Betaflight {#betaflight-setup}

Используйте MAVLink как провайдер последовательного приёмника.
Задайте режим Serial RX для порта приёмника ELRS и MAVLink как вывод телеметрии.
Используйте скорость передачи телеметрии по умолчанию.
![image](/img/mavlink/mavlink_receiver.jpg)
![image](/img/mavlink/mavlink_port.jpg)

Если вы прошили и протокол MAVLink, и CRSF, можно при необходимости переключаться на режим последовательного RX и телеметрии CRSF.
Обратите внимание!
Не сохраняйте одновременно CRSF Serial RX и вывод телеметрии MAVLink: эти настройки несовместимы и могут сбросить конфигурацию порта.

## Настройка ExpressLRS {#expresslrs-setup}

Настройте ExpressLRS и наземную станцию управления по инструкции ExpressLRS https://www.expresslrs.org/software/mavlink/#flashing-elrs-for-mavlink

## Дополнительные настройки Betaflight {#extended-betaflight-settings}

### В Betaflight есть команды CLI для настройки частот пакетов данных MAVLink: {#the-betaflight-has-cli-commands-to-tune-mavlink-data-packets-rates}

mavlink_pos_rate — частота кадров данных GPS (по умолчанию 2 Гц)

mavlink_rc_chan_rate — частота кадров данных RC (по умолчанию 1 Гц)

mavlink_ext_status_rate — частота кадров данных статуса (по умолчанию 2 Гц)

mavlink_extra1_rate — частота кадров данных об ориентации (по умолчанию 2 Гц)

mavlink_extra2_rate — частота кадров Heartbeat и VFR HUD (по умолчанию 2 Гц)

mavlink_extra3_rate — частота кадров расширенного состояния аккумулятора (по умолчанию 1 Гц)

## Проверка телеметрии MAVLink {#verify-mavlink-telemetry}

Включите режим отладки чёрного ящика _MAVLINK_TELEMETRY_ в приложении прошивки и воспользуйтесь Blackbox Explorer.

![image](/img/mavlink/mavlink_bbe_debug.jpg)

Кривые отладки чёрного ящика показывают счётчики передаваемых пакетов MAVLink, по которым можно получить реальные частоты телеметрии.
![image](/img/mavlink/mavlink_telem_rates.jpg)

Проверьте, что в буфере TX есть свободное место и он не падает до нуля.
Телеметрия Betaflight предотвращает переполнение буфера TX с помощью параметров CLI mavlink_min_txbuff.
Данные телеметрии отправляются, когда свободного места в буфере TX больше значения mavlink_min_txbuff.
Значение mavlink_min_txbuff по умолчанию — 35 %.
![image](/img/mavlink/mavlink_telem_work.jpg)
Также проверьте фактическую частоту данных RC. В моём случае это 100 Гц.
![image](/img/mavlink/mavlink_rc_data.jpg)
