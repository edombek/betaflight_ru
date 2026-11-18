## Прошивка Cleanflight/BetaFlight на CC3D через Mainport и FTDI (видео): {#flashing-cleanflightbetaflight-to-cc3d-with-mainport-and-ftdi-video}

https://www.youtube.com/watch?v=5wjvJAMEMz0

## Настройка бипера {#beeper-setup}

Сообщение от handsomejackuk:
Итак, я выяснил, что в Betaflight 3.16 ресурсы нужно настраивать отдельно, и на данный момент на CC3D я настроил бипер на контакте 6, что подтверждено работающим на более старых версиях Betaflight...

`# resource`
`resource BEEPER 1 A02`
`resource MOTOR 1 B09`
`resource MOTOR 2 B08`
`resource MOTOR 3 B07`
`resource MOTOR 4 A08`
`resource MOTOR 5 B04`
`resource PPM 1 A01`
`resource PWM 2 B05`
`resource PWM 3 B00`
`resource PWM 4 B01`
`resource PWM 5 A00`
`resource PWM 6 A01`
`resource SERIAL_TX 3 B10`
`resource SERIAL_TX 11 B05`
`resource SERIAL_RX 3 B11`
`resource SERIAL_RX 11 B00`
