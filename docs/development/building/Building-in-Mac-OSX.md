---
sidebar_position: 3
sidebar_label: Сборка в Mac OS X
title: Сборка в Mac OS X
---

# Сборка в Mac OS X {#building-in-mac-os-x}

Сборка в Mac OS X выполняется всего за несколько шагов:

- Установите общие инструменты разработки (clang, make, git)
- Получите исходный код Betaflight через git
- Установите компилятор ARM GCC
- Соберите код

## Установка общих инструментов разработки (clang, make, git) {#install-general-development-tools-clang-make-git}

Откройте терминал и выполните `make`. Если всё уже установлено, вы увидите примерно такое сообщение, означающее, что
необходимые инструменты разработки уже установлены:

```
make: *** No targets specified and no makefile found.  Stop.
```

Если они ещё не установлены, может появиться такое окно. В этом случае нажмите кнопку «install», чтобы установить инструменты
командной строки:

![Запрос на установку инструментов разработки](../assets/mac-prompt-tools-install.png)

Если вместо полезного окна появляется просто такая ошибка:

```
-bash: make: command not found
```

Попробуйте выполнить `xcode-select --install`, чтобы вызвать окно.

Если это не поможет, нужно установить среду разработки Xcode [из App Store][]. После
установки откройте Xcode и войдите в меню настроек. Перейдите на вкладку «downloads» и установите
пакет «command line tools».

[from the app store]: https://itunes.apple.com/us/app/xcode/id497799835

## Получение исходного кода Betaflight через git {#checkout-betaflight-sourcecode-through-git}

Перейдите в свой каталог разработки и склонируйте [репозиторий Betaflight][], используя «HTTPS clone URL», который показан
справа на странице Betaflight на GitHub, вот так:

```
git clone https://github.com/betaflight/betaflight.git
```

Так вы скачаете весь репозиторий betaflight в новую папку с именем «betaflight».

[betaflight repository]: https://github.com/betaflight/betaflight

## Установка компилятора ARM GCC {#install-arm-gcc-compiler}

Чтобы установить нужный компилятор, достаточно перейти в каталог betaflight и выполнить `make arm_sdk_install`

## Сборка кода {#build-the-code}

Перейдите в каталог betaflight, выполните `make configs`, чтобы получить таргеты плат, затем `make MATEKH743`, чтобы
собрать прошивку для MATEKH743. По завершении сборки .hex-файл прошивки должен находиться по пути
`obj/betaflight_2025.12.0_MATEKH743.hex` — его можно прошить через приложение Betaflight.

## Обновление до последней версии исходного кода {#updating-to-the-latest-source}

Если хотите удалить локальные изменения и обновиться до последней версии исходного кода Betaflight, перейдите в
каталог betaflight и выполните эти команды, чтобы сначала удалить локальные изменения, получить и слить последние
изменения из репозитория, а затем пересобрать прошивку:

```
git reset --hard
git pull

make clean CONFIG=MATEKH743
make MATEKH743
```
