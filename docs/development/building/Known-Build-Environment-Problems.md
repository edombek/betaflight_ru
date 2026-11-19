## Cygwin в Windows {#cygwin-on-windows}

Cygwin в Windows больше не поддерживается. Используйте вместо него подсистему Windows для Linux (WSL).

## Версия инструментария GNU ARM {#gnu-arm-toolchain-version}

Чтобы установить или обновить GNU Arm Embedded Toolchain, выполните:

```
make arm_sdk_install
```

## Компоновка юнит-тестов может завершиться ошибкой. {#linking-unit-tests-may-fail}

При попытке собрать и запустить юнит-тесты в Linux или WSL может возникнуть такая проблема:

```
linking ../../obj/test/alignsensor_unittest/alignsensor_unittest
/usr/bin/ld: cannot find -lBlocksRuntime
clang: error: linker command failed with exit code 1 (use -v to see invocation)
```

Причина — отсутствующая библиотека, установите её так:

```
$ sudo apt install libblocksruntime-dev
```

## Компиляция юнит-тестов завершается с ошибками {#compiling-unit-tests-fails-with-errors}

Betaflight обновлён для работы с актуальной версией clang 18, и с этого момента она будет официально поддерживаемой (требуемой) версией. `Makefile` обновлён для совместимости с этой версией, чтобы успешно запускать тесты. `make test` зависит от конкретного компилятора `clang`. Кодовая база и инструменты обновлены для работы с версией 18. Ubuntu 24.04 LTS (включая подсистему Windows для Linux) должна работать с установленной версией clang. Установите `clang` в Ubuntu (в том числе в WSL) командой:

```
$ sudo apt update
$ sudo apt install clang
```

## Проблемы с GLIBC в Alpine {#glibc-issues-on-alpine}

См.: [вики Alpine](https://wiki.alpinelinux.org/wiki/Running_glibc_programs)
