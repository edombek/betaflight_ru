# Сквозной доступ к ESC (pass-through) {#esc-pass-through}

## Сквозной доступ к ESC BLHeli в Betaflight {#betaflight-blheli-esc-pass-through}

1- Подключите FC к компьютеру и запомните номер COM-порта.
2- Откройте BLHeli Suite. Выберите COM-порт и нажмите Connect.
3- В меню «Select ATEM/SILABS Interface» выберите «SILABS BLHeli Bootloader (CleanFlight)».
4- Подайте питание на ESC (через ограничитель тока).
5- Нажмите «Read Setup».

Теперь можно менять настройки ESC или прошивать новую прошивку.

## Сквозной доступ к ESC KISS в Betaflight {#betaflight-kiss-esc-pass-through}

Новая функция 3.1 позволяет прошивать ESC KISS через pass-through и приложение KISS flash loader.
Примечание: по-видимому, она пока активна не на всех таргетах.
FLASH LOADER — это приложение Chrome, его нужно «установить» в Extensions при включённом «Developer Mode».

Пока что вам нужно включить passthrough в CLI, а затем прошивать через приложение flash loader. Позже, возможно, это можно будет делать прямо из приложения.

KISSESC_flashloader также приложен к [первому сообщению темы DShot](https://www.rcgroups.com/forums/showthread.php?2756129-DShot-testing-a-new-digital-parallel-ESC-throttle-signal) в разделе «Files».

Команда для ESC #1:
escprog ki 1

Команда для ESC #2:
escprog ki 2

Команда для всех 4 ESC одновременно:
escprog ki 255

Процедура проста:

- Введите приведённые выше команды в CLI и отключитесь от configurator, нажав кнопку отключения.
- Перейдите в приложение kiss flash loader и выберите COM-порт для подключения.
- Выберите USB-uart
- Выберите hex-файл dshot для прошивки
- Вы можете включить быстрый загрузчик для более быстрой прошивки. Некоторые сообщают, что Fast не работает, так что отключайте его при неудаче.
- Подключите липо (через ограничитель тока). Не подключайте до этого шага.
- Нажмите flash, и вы увидите мигание LED на ESC.
- Отключите липо и USB-кабель, и теперь вы можете использовать dshot

Если приведённая выше команда не работает, значит, сквозная прошивка escserial ещё не включена.
Кстати, ESC Castle можно прошивать таким же образом.

[Советы по прошивке KISS](https://www.rcgroups.com/forums/showthread.php?2864933-Another-Kiss-24a-ESC-flashing-question%21%21-need-some-tips)

## Ограничитель тока {#current-limiter}

### Всегда используйте ограничитель тока, когда липо подключена на стенде для тестирования, прошивки ESC, калибровки или в любое время, когда открыт Configurator. {#always-use-a-current-limiter-when-ever-a-lipo-is-connected-on-the-bench-for-testing-or-esc-flashing-calibrating-or-any-time-the-configurator-is-open}

Тема о сборке ограничителя тока на лампочке, то есть Smoke Stopper:
[https://www.rcgroups.com/forums/showthread.php?2327875-DIY-SAVE-YOUR-ELECTRONICS!-BUILD-A-SmokeStopper%C2%99-!]
