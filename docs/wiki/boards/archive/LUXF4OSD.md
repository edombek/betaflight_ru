# LUXF4OSD {#luxf4osd}

Это полётный контроллер «всё в одном» на F4 с OSD и ESC BLHeli_32 на 30A.
Подробнее об этом полётном контроллере:
http://www.multirotorguide.com/news/lumenier-alpha-aio-flight-controller-f4-fc-with-osd-and-30a-blheli_32-esc/

## iBus и SmartAudio {#ibus-and-smartaudio}

Поскольку у этого полётного контроллера только один UART (UART6), выведенный на контакты, настроить одновременную работу iBus (нужен UART RX) и SmartAudio непросто. Вот решение:

1. Припаяйте iBus к площадке с маркировкой RX6, а SmartAudio — к площадке с маркировкой TX6.
2. Настройте iBus в Betaflight как обычно для порта 6
3. Выполните в CLI следующие команды:

`resource PWM 3 NONE`

`resource SERIAL_TX 6 NONE`

`resource SERIAL_TX 11 C06`

`feature SOFTSERIAL`

`save`

4. Теперь на вкладке Ports появится ещё один программный последовательный порт, который можно использовать для настройки SmartAudio
