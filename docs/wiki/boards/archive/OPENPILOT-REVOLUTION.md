## Обзор аппаратного обеспечения {#hardware-overview}

- Микроконтроллер STM32F405RGT6 ARM Cortex-M4.
- Цифровой гироскоп/акселерометр MEMS Invensense MPU6000
- Барометр Measurement Specialties MS5611
- Магнитометр Honeywell HMC5883L
- Встроенный радиомодуль HopeRF RFM22B 100 мВт 433 МГц может использоваться с модемом OPLink для беспроводной телеметрии, настройки и управления... `No support in betaFlight`

### Аппаратные проекты и многое другое {#hardware-designs-and-much-more-info}

[См. страницу OpenPilot Revolution в вики.](https://librepilot.atlassian.net/wiki/display/LPDOC/OpenPilot+Revolution)

## FAQ и известные проблемы {#faq--known-issues}

- Встроенный радиомодуль HopeRF RFM22B 100 мВт 433 МГц не поддерживается.

## Конфигурация {#configuration}

На вкладке **Hardware Configuration** в разделе System Configuration можно включить акселерометр, барометр и магнитометр.

### Приёмник CPPM {#cppm-receiver}

- Подключите выход CPPM приёмника к контакту **5** разъёма Flex-IO.
- Включите **RX_PPM**

### Контроль напряжения батареи {#battery-voltage-monitoring}

Предполагается, что вы физически подключили делитель напряжения (простой датчик напряжения) согласно инструкциям в [вики LibrePilot](https://librepilot.atlassian.net/wiki/display/LPDOC/Configure+a+Current-Voltage+sensor).

- Включите **VBAT**
- Значение **Battery Voltage Scale** следует установить равным 55. _Примечание: это значение зависит от допусков резисторов и т. п..._

Эта конфигурация подходит для 3/4S

## Другие ресурсы {#other-resources}

Тема на Rcgroups: _не удалось найти ссылку! Уверен, она где-то есть._
