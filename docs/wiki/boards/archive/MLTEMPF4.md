# MotoLab Tempest F4 {#motolab-tempest-f4}

![](https://static.rcgroups.net/forums/attachments/4/5/2/0/2/8/a10242740-88-Angle.jpg)

## Описание {#description}

Полётный контроллер F4 со встроенными PDB, OSD, microSD и датчиком тока

## Спецификации: {#specifications}

- Версия Tempest на STM32F4 с частотой 168 МГц
- PDB на 100+ A с датчиком тока моторов на 200A
- Гироскоп/акселерометр MPU6000 на шине SPI
- OSD Betaflight
- Слот microSD с поддержкой DMA
- До 5 последовательных портов плюс USB
- До 6 выходов моторов DShot
- Инверторы последовательных сигналов для SBUS и S.PORT
- Совместимость с последовательными протоколами TBS SmartAudio и IRC Tramp
- Стабилизатор 5V 1.5A с защитой от КЗ и LC-фильтром 5V для OSD и камеры
- Прямое разъёмное подключение к VTX и камере фирменными кабелями
- Выходы бипера и последовательных светодиодов
- Размер платы 38x40 мм, расстояние между крепёжными отверстиями 30.5 мм
- В комплекте кабели для прямого подключения к VTX Unify Pro HV и камере HS1177
- Совместимость с LiPo 2S–6S
- Надёжные отверстия для проводки — площадки не отрываются
- Все подключения можно паять с верхней стороны

Tempest F4 совместим с Betaflight через новый таргет платы MLTEMPF4.
В комплекте есть кабели для прямого подключения к камере HS1177 и VTX Unify Pro HV.

Примечание: VTX показывает экран, заполненный буквой «V», пока не загружен шрифт. Используйте кнопку «Upload Font» на вкладке VTX конфигуратора и выберите шрифт. Во время загрузки VTX должен питаться от LiPo.

Рекомендуемый монтаж: предварительно облудить и обрезать провода, вставить их снизу и припаять сверху.

Ссылка на тему:
https://www.rcgroups.com/forums/showthread.php?2715556-MotoLab-Typhoon-F4-Flight-Controller-and-VTX/page49#post38010951

### Источники {#sources}

- [RocketCityFPV](http://www.rocketcityfpv.com/MotoLab-Tempest-F4-Flight-Controller-FC_p_111.html)
- [DefianceRC](https://www.defiancerc.com/collections/flight-controller/products/motolab-tempest-f4-flight-controller)

### Прошивка {#firmware}

- Таргет платы: MLTEMPF4

Таргет MLTEMPF4 включён в Betaflight 3.2 и более новые релизы.

### Тема по устранению неполадок и обсуждению {#troubleshooting-and-discussion-thread}

https://www.rcgroups.com/forums/showthread.php?2537379-MotoLab-Board-Setup-and-Troubleshooting

### Схема распиновки {#pinout-diagram}

![](https://static.rcgroups.net/forums/attachments/4/5/2/0/2/8/a14563873-224-TempestF4-PinOut.jpg)

## Производители и дистрибьюторы {#manufacturers-and-distributors}

Производитель — MotoLab.

## Разработчики {#designers}

Moto Moto

## Сопровождающие {#maintainers}

Moto Moto
_(добавьте своё имя, если вы помогаете тестировать или пишете код для этой платы)_

## Похожие таргеты {#similar-targets}

[MLTYPHF4](MLTYPHF4)
