# SITL {#sitl}

## SITL in Gazebo {#sitl-in-gazebo}

Симулятор SITL (software in the loop) позволяет запускать Betaflight без оборудования.

### Установка Gazebo {#install-gazebo}

Официальная [инструкция по установке](https://gazebosim.org/docs)

:::info

https://ubuntu.com/blog/install-gazebo-for-ros-2-in-under-a-minute

:::

Также см. [Vehicle Gateway](https://github.com/osrf/vehicle_gateway)

### Сборка Betaflight {#build-betaflight}

Выполните `make TARGET=SITL`

### Веб-приложение Betaflight {#betaflight-web-app}

Начиная с Betaflight 2025.12 требуется онлайн-конфигуратор, использующий websocket для связи с SITL.

Чтобы установить и настроить прокси, выполните следующие инструкции в новом сеансе терминала:

```
git clone git@github.com:novnc/websockify-other.git
cd websockify-other/c
make
./websockify 127.0.0.1:6761 127.0.0.1:5761
```

Либо можно использовать реализацию websockify на Python:

# Установка Websockify {#install-websockify}

используйте `--user`, чтобы не требовался `sudo`; убедитесь, что `~/.local/bin` есть в PATH.

```shell
pip3 install --user websockify
```

# Запуск прокси {#run-the-proxy}

UART1 доступен на TCP-порту 5761.

```
websockify 127.0.0.1:6761 127.0.0.1:5761 &
```

:::note
Если `websockify` не найден, используйте: python3 -m websockify 127.0.0.1:6761 127.0.0.1:5761
:::

Откройте онлайн-конфигуратор Betaflight и в разделе Options включите «manual connection mode».

Затем установите соединение, указав адрес `ws://127.0.0.1:6761` в поле Port и нажав Connect.

### Настройки {#settings}

Чтобы скорость симуляции не снижалась, рекомендуется задать некоторые настройки, показанные ниже:

На странице `configuration`:

1. `ESC/Motor`: `PWM`, отключите `Motor PWM speed Sparted from PID speed`
2. `PID loop frequency` — как можно выше.

### Запуск и работа {#start-and-run}

1. Запустите Betaflight: `./obj/main/betaflight_SITL.elf`
2. Запустите Gazebo: `gazebo --verbose ./iris_arducopter_demo.world`
3. Подключите передатчик и летайте/тестируйте; для отправки `MSP_SET_RAW_RC` использовалось приложение, см. [код](https://github.com/cs8425/msp-controller).

:::note

Betaflight -> Gazebo `udp://127.0.0.1:9002`
Gazebo -> Betaflight `udp://127.0.0.1:9003`

UARTx привяжется к `tcp://127.0.0.1:576x`, когда порт будет открыт.

`eeprom.bin` размером 8192 байта служит для сохранения конфигурации.
Размер можно изменить в `src/main/target/SITL/pg.ld` >> `__FLASH_CONFIG_Size`

:::

## SITL в RealFlight 9 {#sitl-in-realflight-9}

[RealFlight](https://www.realflight.com/) — один из лучших коммерческих RC-симуляторов с точной симуляцией самолётов, вертолётов и мультикоптеров.
ArduPilot также предлагает [RealFlight SITL](https://ardupilot.org/dev/docs/sitl-with-realflight.html).
Для использования его может понадобиться приобрести в [Steam](https://store.steampowered.com/app/1070820/RealFlight_95S/) или на [официальном сайте](https://www.realflight.com/).

### Настройка {#setup}

Чтобы Betaflight SITL работал с RealFlight, нужны Windows 10 или Windows 11 с WSL.
Проверена конфигурация Ubuntu 20.04 в WSL2 на Windows 11 x64.
Также требуется [RealFlightBridge](https://github.com/xuhao1/RealFlightBridge).

В WSL2 нужно настроить Betaflight по [документу](/docs/development/building/Building-in-Windows).

Соберите Betaflight командой

```bash
$ make TARGET=SITL
```

В Windows скачайте RealFlightBridge командой

```bash
$ git clone https://github.com/xuhao1/RealFlightBridge.git
```

Импортируйте квадрокоптер для RealFlight и Betaflight из **models/Quadcopter X Betaflight - flightaxis_AV.RFX** в RealFlightBridge. Подробное руководство по импорту см. [здесь](https://ardupilot.org/dev/docs/sitl-with-realflight.html).
Кроме того, измените настройку RealFlight, чтобы разрешить API.
![](/img/sitl/rf_settings.jpg)

Также нужно подготовить контроллер для запуска SITL.
Рекомендуем использовать передатчик с OpenTX/EdgeTX как игровой контроллер. Кроме того, микшеры каналов 5 и 6 следует назначить на два переключателя для армирования и смены режима.
![](/img/sitl/transmitter.jpg)

### SITL {#sitl-1}

Для запуска SITL может потребоваться:

1. Откройте и выберите только что импортированную модель **Quadcopter X Betaflight - flightaxis** в RealFlight.
   ![](/img/sitl/select.jpg)

   После _редактирования_ модели в RealFlight нужно перезапустить RealFlight!

2. Запустите RealFlightBridge в **Windows** командой

   ```bash
   $ python betaflight_bridge.py
   ```

   RealFlightBridge в Windows нужно запустить **до** запуска Betaflight SITL.

3. Запустите Betaflight SITL.
   Сначала нужно узнать IP-адрес Windows в WSL.
   В WSL введите

   ```bash
   $ (ipconfig.exe | grep 'vEthernet (WSL)' -A4 | cut -d":" -f 2 | tail -n1 | sed -e 's/\s*//g')
   172.19.32.1
   $ ifconfig
   eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500
       inet 172.19.41.192 netmask 255.255.240.0  broadcast 172.19.47.255
       inet6 fe80::215:5dff:fea4:215d  prefixlen 64  scopeid 0x20<link>
       ether 00:15:5d:a4:21:5d  txqueuelen 1000  (Ethernet)
       RX packets 219079  bytes 32440158 (32.4 MB)
       RX errors 0  dropped 0  overruns 0  frame 0
       TX packets 145744  bytes 10533796 (10.5 MB)
       TX errors 0  dropped 0 overruns 0  carrier 0  collisions 0
   ```

   172.19.32.1 — пример вывода IP-адреса Windows, а 172.19.41.192 — ваш IP-адрес WSL. **Эти адреса меняются при каждой перезагрузке компьютера.**

   Затем перейдите в корень Betaflight и запустите SITL с этим IP.

   ```bash
   $ cd ~/develop/betaflight/
   $ ./obj/main/betaflight_SITL.elf 172.19.32.1
   The SITL will output to IP 172.19.32.1:9002 (Gazebo) and 172.19.32.1:9001 (RealFlightBridge)
   [system]Init...
   init PwmOut UDP link to gazebo 172.19.32.1:9002...0
   init PwmOut UDP link to RF9 172.19.32.1:9001...0
   start UDP server @9003...0
   start UDP server for RC input @9004...0
   [FLASH_Unlock] loaded 'eeprom.bin', size = 32768 / 32768
   [timer]Init...
   [data]new fdm 136 t:182.834571 from 0.0.0.0:0
   [data]new rc 40: t:182.834571 AETR: 1498 1501 1105 1501 AUX1-4: 1100 1899 1899 1100
   bind port 5761 for UART1
   unusedPinsInit
   ```

   После этого можно открыть приложение Betaflight в **Windows**, чтобы подключиться к RealFlight через **IP-адрес WSL**.
   ![](/img/sitl/betaflight.jpg)

   После подключения к Betaflight примените этот [DIFF-файл](/sitl/BTFL_quadcopter_rf9.txt) и назначьте переключатель армирования на своём контроллере.

4. Наконец, вы можете армировать и взлететь на квадрокоптере с Betaflight SITL в RealFlight своим контроллером.

![](/img/sitl/SITL_RF.jpg)

### Настройка под себя {#customize}

Если хотите создать собственную модель и расширить SITL, см. этот [документ](https://github.com/xuhao1/RealFlightBridge/blob/main/docs/realflight_protocol.md).
