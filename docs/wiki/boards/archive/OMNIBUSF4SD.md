# OMNIBUSF4SD {#omnibusf4sd}

## Описание {#description}

Это вариант других плат [OmnibusF4](/docs/wiki/boards/archive/OMNIBUSF4) с несколько иной конфигурацией.

Этот таргет подходит ко многим вариантам, включая платы 20x20 без SD-ридера.

## Примечание о I2C {#note-about-i2c}

В конфигурационном файле Betaflight выводы UART3 Tx и Rx заданы как B10 и B11 соответственно.

Однако на некоторых платах площадки i2c SCL и SDA соединены параллельно с площадками TX3 и RX3. Очевидно, что одновременно может работать только одна из двух функций.

Если вы хотите использовать компас или другое устройство i2c на такой плате, подключите SCL к площадке TX3/SCL, а SDA — к RX3/SDA, и перенастройте Betaflight так:

```
resource SERIAL_TX 3 none
resource I2C_SCL 1 B10

resource SERIAL_RX 3 none
resource I2C_SDA 1 B11
```

Чтобы вернуть обычную конфигурацию:

```
resource I2C_SCL 1 none
resource serial_tx 3 B10

resource I2C_SDA 1 none
resource serial_rx 3 B11
```

Может потребоваться подтягивающий резистор 2.2 кОм от 3.3V к каждой из линий SDA и SCL, но это нужно не всегда.

Дополнительная информация: https://docs.px4.io/v1.12/en/flight_controller/omnibus_f4_sd.html
