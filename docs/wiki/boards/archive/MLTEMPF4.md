# MotoLab Tempest F4 {#motolab-tempest-f4}

![](https://static.rcgroups.net/forums/attachments/4/5/2/0/2/8/a10242740-88-Angle.jpg)

## Описание {#description}

An F4 flight controller with integrated PDB, OSD, MicroSD, and current sensor

## Спецификации: {#specifications}

- 168MHz STM32F4 version of Tempest
- 100+A PDB with 200A motor current sensor
- MPU6000 gyro/acc on SPI bus
- OSD Betaflight
- Micro SD slot with DMA support
- Up to 5 serial ports plus USB
- Up to 6 DShot motor outputs
- Serial inverters for SBUS and S.PORT
- Compatible with TBS SmartAudio and IRC Tramp serial protocols
- 1.5A 5V short-protected regulator with LC filtered 5V for OSD and camera
- Plug-in direct connection to VTX and Camera with custom cables
- Buzzer and serial LED outputs
- 38x40mm board size with 30.5mm mounting hole spacing
- Supplied with cables for direct connection to Unify Pro HV VTX and HS1177 camera
- 2S to 6S lipo compatible
- Secure through-hole wiring connections for no lifted-pad failures
- All wiring connections solderable from top side

The Tempest F4 is compatible with Betaflight using the new MLTEMPF4 board target.
Cables are included for direct plug-in to an HS1177 camera and a Unify Pro HV VTX.

Note: The VTX will display a screen full of the letter "V" until a font is uploaded. Use the "Upload Font" button on the Configurator VTX tab and select a font. The VTX must be powered from lipo during upload.

Recommended installation is to pre-tin and trim wires, insert them from the bottom side, and solder on the top.

Link to thread:
https://www.rcgroups.com/forums/showthread.php?2715556-MotoLab-Typhoon-F4-Flight-Controller-and-VTX/page49#post38010951

### Sources {#sources}

- [RocketCityFPV](http://www.rocketcityfpv.com/MotoLab-Tempest-F4-Flight-Controller-FC_p_111.html)
- [DefianceRC](https://www.defiancerc.com/collections/flight-controller/products/motolab-tempest-f4-flight-controller)

### Прошивка {#firmware}

- Board target: MLTEMPF4

The MLTEMPF4 target is included in Betaflight 3.2 and later releases.

### Troubleshooting and Discussion Thread {#troubleshooting-and-discussion-thread}

https://www.rcgroups.com/forums/showthread.php?2537379-MotoLab-Board-Setup-and-Troubleshooting

### Распиновка Diagram {#pinout-diagram}

![](https://static.rcgroups.net/forums/attachments/4/5/2/0/2/8/a14563873-224-TempestF4-PinOut.jpg)

## Производители и дистрибьюторы {#manufacturers-and-distributors}

Manufactured by MotoLab.

## Разработчики {#designers}

Moto Moto

## Сопровождающие {#maintainers}

Moto Moto
_(добавьте своё имя, если вы помогаете тестировать или пишете код для этой платы)_

## Похожие таргеты {#similar-targets}

[MLTYPHF4](MLTYPHF4)
