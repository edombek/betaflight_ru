# Отладка аппаратного обеспечения в Eclipse {#hardware-debugging-in-eclipse}

Соберите двоичный файл с отладочной информацией из командной строки или через make-цель Eclipse.

Пример make-цели Eclipse

![](../assets/eclipse-gdb-debugging/make%201%20-%20OLIMEXINO%20GDB.PNG)

# GDB и OpenOCD {#gdb-and-openocd}

запустите openocd

Создайте в Eclipse новую конфигурацию отладки:
![подключение к openocd](http://i.imgur.com/somJLnq.png)
![использовать значение workspace по умолчанию](http://i.imgur.com/LTtioaF.png)

управлять openocd можно через подключение telnet:

```
telnet localhost 4444
```

остановите плату, прошейте прошивку, перезапустите:

```
	reset halt
	wait_halt
	sleep 100
	poll
	flash probe 0
	flash write_image erase /home/user/git/betaflight/obj/betaflight_STM32F4DISCOVERY.hex 0x08000000
	sleep 200
	soft_reset_halt
	wait_halt
	poll
	reset halt
```

Теперь можно запустить отладку в Eclipse.
![](http://i.imgur.com/u7wDgxv.png)

# GDB и J Link {#gdb-and-j-link}

Ниже приведены скриншоты конфигурации Eclipse (Kepler) от Hydra

Если вы собираете двоичные файлы через cygwin, сначала настройте общие `Source Lookup Path` и `Path Mappings`, вот так:

![](../assets/eclipse-gdb-debugging/config%207.PNG)

Создайте новую конфигурацию запуска `GDB Hardware Debugging` из меню `Run`

Важно сначала собрать исполняемый файл с отладочной информацией для GDB.
Выберите нужный файл .elf (не hex) — в этих примерах целевая платформа — OLIMEXINO.

ОТКЛЮЧИТЕ автоматическую сборку

![](../assets/eclipse-gdb-debugging/config%201.PNG)

Выберите подходящий исполняемый файл gdb — желательно из того же инструментария, которым собирался файл.

![](../assets/eclipse-gdb-debugging/config%202.PNG)

Настройте Startup следующим образом

Команды инициализации

```
target remote localhost:2331
monitor interface SWD
monitor speed 2000
monitor flash device = STM32F103RB
monitor flash download = 1
monitor flash breakpoints = 1
monitor endian little
monitor reset
```

![](../assets/eclipse-gdb-debugging/config%203.PNG)

![](../assets/eclipse-gdb-debugging/config%204.PNG)

Может быть полезно также указать команды запуска:

```
monitor reg r13 = (0x00000000)
monitor reg pc = (0x00000004)
continue
```

![](../assets/eclipse-gdb-debugging/config%2013.PNG)

При использовании cygwin на вкладке Source должен появиться дополнительный пункт (на этом скриншоте его нет)

![](../assets/eclipse-gdb-debugging/config%205.PNG)

На вкладке Common ничего менять от значений по умолчанию не нужно

![](../assets/eclipse-gdb-debugging/config%206.PNG)

Запустите сервер J-Link в режиме USB

![](../assets/eclipse-gdb-debugging/config%209.PNG)

При подключении к целевому устройству это должно выглядеть так

![](../assets/eclipse-gdb-debugging/config%2010.PNG)

Запустите приложение из Eclipse через Run/Debug Configurations..., Eclipse должен загрузить скомпилированный файл в целевое устройство — это выглядит так

![](../assets/eclipse-gdb-debugging/config%2011.PNG)

Когда он работает, сервер J-Link должен выглядеть так.

![](../assets/eclipse-gdb-debugging/config%2012.PNG)

И наконец, вы можете использовать отладочные возможности Eclipse для просмотра переменных, памяти, стека вызовов, установки точек останова, пошагового выполнения кода и т. п.

![](../assets/eclipse-gdb-debugging/debugging.PNG)

Если Eclipse не находит точки останова и игнорирует их, проверьте сопоставления путей (при использовании cygwin) или воспользуйтесь другим отладчиком, как показано ниже. Обратите внимание на пункт 'Select other...' внизу окна конфигурации.

![](../assets/eclipse-gdb-debugging/config%208%20-%20If%20breakpoints%20do%20not%20work.PNG)
