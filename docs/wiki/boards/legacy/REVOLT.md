## ВНИМАНИЕ ВЛАДЕЛЬЦАМ REVOLT V2 {#revolt-v2-owners-take-note}

Вся информация, относящаяся к Revolt V2, применима и к Skitzo FC — это идентичная плата (просто другого цвета).

Сейчас не поддерживается в актуальных сборках BetaFlight, но уже может работать с BetaFlight по следующей инструкции.

1. Установите Betaflight версии 3.1.7 или новее

2. Замкните пайкой площадки на обратной стороне платы, чтобы включить инверсию на UART 1. См. это ![Фото.](https://static.rcgroups.net/forums/attachments/4/7/1/6/9/4/a9783283-253-Revolt_V2%20Bottom.jpg)

3. Припаяйте кабель приёмника к UART 1, как показано на схеме Revolt V2 (убедитесь, что это схема именно V2)
   https://flightone.us/wiki/#pinout_section

4. Выполните эту команду в CLI.

```
set serialrx_halfduplex=ON
```

(Эта настройка стала значением по умолчанию в v3.4.0.)

5. Нажмите Save.

6. На REVOLT V2 также нужно соединить перемычкой площадки RX1 и TX1, чтобы приёмник заработал. [Смотрите здесь.](https://drive.google.com/file/d/0B5fFGD7QYC-lVFBkT0dLV3Y2ekZId0RWTFV2ci1FWVNFNTlJ/view?usp=sharing&resourcekey=0-zYWN4zV_ZKSK-V4xl_J6Ow)

Приятного полёта

#### Телеметрия на FrSky XSR {#telemetry-to-frsky-xsr}

Что касается телеметрии, нужно сделать «хак неинвертированного XSR», а это совсем несложно.
[Ссылка на хак для X4r/XSR](https://blck.mn/2016/06/smartport-the-frsky-xsr-and-betaflight/)
телеметрия работает с этим хаком XSR, только не забудьте подключить провод S.Port к контакту TX3 на Revolt v2 и не путайте со схемой подключения Revolt v2, где S.Port показан на контакте Rx3.

#### Исправление повреждения при скачивании логов Blackbox для пользователей MAC {#blackbox-logs-download-corruption-fix-for-mac-users}

Если у вас есть проблемы со скачиванием логов blackbox, это исправит проблему:
https://www.rcgroups.com/forums/showpost.php?p=36811734&postcount=44503
подробности здесь:
https://github.com/betaflight/betaflight-configurator/issues/411

Это временное решение, требующее ручной установки пропатченной версии конфигуратора BF; следующий релиз официального конфигуратора BF это исправит.

## Настройка S.BUS на Revolt V1 после v3.4.0 {#revolt-v1-sbus-configuration-after-v340}

В v3.4.0 цель REVOLT была полностью переписана как самостоятельная цель, а не подцель REVO. Новая цель также ввела новое значение по умолчанию для опции duplex на UART1, которое подходит только для плат V2 и V3, из-за чего конфигурация Revolt V1 до v3.4.0 стала несовместима с конфигурацией после v3.4.0.

В версиях после v3.4.0 пользователям Revolt V1, подключающим S.BUS к площадке SBUS, нужно явно выключить `serialrx_halfduplex`, установив его в `OFF`.

```
set serialrx_halfduplex = OFF
```

Теория этой операции показана на рисунке.

![Аппаратные отличия между V1, V2 и V3](https://user-images.githubusercontent.com/14850998/44298169-38f6ac00-a319-11e8-8db7-1132bcf28d09.png)

---

# Информация о плате {#board-information}

## Название {#name}

Revolt V1 and V2

## Описание {#description}

Полётный контроллер, рассчитанный на «закрытую» прошивку RaceFlight, но в Betaflight есть цель с названием REVOLT.

## MCU, датчики и возможности {#mcu-sensors-and-features}

### Аппаратное обеспечение {#hardware}

- MCU: STM32F405RGT6
- IMU: ICM-20602
- Виртуальный COM-порт (VCP)
- Blackbox
- Общий PPM/UART
- Датчик напряжения батареи (VBAT)
- Площадки загрузки (без кнопки)

### Возможности {#features}

## Производители и дистрибьюторы {#manufacturers-and-distributors}

## Разработчики {#designers}

## Сопровождающие {#maintainers}

## Похожие таргеты {#similar-targets}

Это вариант REVO, но урезанный: многие распиновки STM MCU совпадают.

## FAQ и известные проблемы {#faq--known-issues}

## Другие ресурсы {#other-resources}
