# Сборка DFU_Flash {#building-dfu_flash}

Требования: python3, python3-intelhex

### Сборка и прошивка через dfu-util: {#make-and-flash-via-dfu-util}

Для Betaflight 4.5 и новее используйте следующий синтаксис команды:

```
make CONFIG=TARGETNAME dfu_flash
```

Где `TARGETNAME` — указанный действительный таргет полётного контроллера.

Пример:

```
make CONFIG=MATEKF405AIO dfu_flash
```
