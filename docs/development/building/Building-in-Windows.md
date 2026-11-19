---
sidebar_position: 2
sidebar_label: Сборка в Windows
title: Сборка в Windows
---

:::tip Альтернатива: Docker
Вы также можете собирать с помощью **[Docker/Devcontainers](Building-with-Docker)**, что даёт контейнерную среду сборки.
:::

# Сборка в Windows 11 через подсистему Linux {#building-on-windows-11-using-the-linux-subsystem}

Начиная с Windows 10 появилась возможность быстро и просто запустить в Windows полноценную подсистему Linux (WSL) и работать с ней через терминал `bash`. Это даёт разработчикам полноценную ОС Linux и все существующие замечательные инструменты и программы Linux. Когда Bash для Windows запущен, кажется, будто вы подключились по ssh к полноценной машине Linux, только дистрибутив Linux на самом деле работает локально рядом с Windows.

Официальная инструкция Microsoft по установке WSL: https://msdn.microsoft.com/commandline/wsl/install_guide. Однако ниже мы приведём собственные инструкции.

## Установка Ubuntu (WSL) в Windows 11 {#install-the-ubuntu-wsl-in-windows-11}

Откройте `Windows Terminal`, `Command Prompt` (CMD) или `PowerShell` с повышенными привилегиями, то есть найдите `Terminal`, `PowerShell` или `CMD` и выберите «Запуск от имени администратора».

Выполните следующие команды по порядку:

```
dism.exe /online /enable-feature /featurename:Microsoft-Hyper-V-All /all /norestart
dism.exe /online /enable-feature /featurename:VirtualMachinePlatform /all /norestart
dism.exe /online /enable-feature /featurename:Microsoft-Windows-Subsystem-Linux /all /norestart
wsl.exe --install --no-distribution
wsl.exe --update
shutdown.exe /r /f /t 5
```

:::tip
По умолчанию WSL настроена на использование половины физической RAM. Более новые таргеты, например G4 и H7, могут требовать 4 ГБ памяти или больше. Через меню «Пуск» найдите и откройте `WSL Settings`. Увеличьте `Memory Size` WSL как минимум до `4096`, если это ещё не сделано. Либо при сборке таргетов используйте параметр `-j` команды `make`, чтобы снизить потребление памяти. Пример: `make -j 2 [target]`. (Учтите, что некоторые таргеты, например F4 и F7, соберутся и при 2 ГБ.)
:::

После перезагрузки снова откройте терминал с повышенными привилегиями и выполните следующие команды:

```
wsl.exe --install Ubuntu-24.04
```

После установки Ubuntu (WSL) через меню «Пуск» найдите и запустите Ubuntu 24.04. Индексу меню может потребоваться время на обновление. При запуске Ubuntu вам предложат создать имя пользователя и пароль. Linux чувствителен к регистру, поэтому используйте имя пользователя в нижнем регистре.

:::tip
Создавать папку проекта — на усмотрение разработчика. Хотя это не обязательно, можно, например, создать папку `Git`, `Github` или `My-Projects`. В терминале `bash` создайте папку командой `mkdir [foldername]` и перейдите в неё командой `cd [foldername]`.

Пример:

```
mkdir Git
cd Git
```

:::

Когда `bash` Ubuntu (WSL) нормально работает в Windows, для сборки Betaflight следуйте инструкциям «[Сборка в Ubuntu](Building-in-Ubuntu)».

:::note
В Linux-системах вроде Ubuntu есть административная учётная запись `root` с привилегированными правами. Обычные пользователи могут повысить права до root командой `sudo`.

Если у созданного пользователя возникают проблемы с sudo или нет привилегий, см. варианты 2 или 3 здесь: https://www.tenforums.com/tutorials/128094-add-remove-list-sudo-users-wsl-linux-distro-windows-10-a.html#option2
:::

:::note
Если из Ubuntu (WSL) есть проблемы с подключением к интернету, решите их одним из этих способов: https://www.google.com/search?hl=en&q=wsl%20no%20internet%20on%20public%20network.

В частности, замените DNS-серверы разрешения имён на заведомо рабочие, например 1.1.1.1 (Cloudflare), 8.8.8.8 (Google) или 208.67.222.222 (OpenDNS).
:::

:::info
Файловая система WSL смонтирована в `Ubuntu 24.04 //wsl/localhost`. Доступ к ней есть, но она смонтирована с правами `root:root`. Это вызывает проблемы с правами во многих случаях и приводит к ошибкам при попытке собрать Betaflight из репозитория, склонированного в Linux на локальном диске Windows. Поэтому всегда обращайтесь к файлам, изменяйте их и собирайте проект из терминала `bash` Ubuntu.
Пример папки: `\\wsl.localhost\Ubuntu-24.04\home\username\Git\betaflight`.
:::

:::info
Не рекомендуется запускать WSL внутри виртуальной машины Windows (гостя гипервизора): производительность снизится. Если всё же выберете этот вариант, потребуется включить параметр `Virtualize Intel VT-x/EPT or AMD-RVI` или аналогичный в настройках ВМ гипервизора.
:::
