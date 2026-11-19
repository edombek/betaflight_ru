### Переменные ввода-вывода {#io-variables}

`gyroADC/8192*2000 = deg/s`

`gyroADC/4 ~ deg/s`

`rcCommand` — номинально `<-500 - 500>`, но масштабируется на `rcRate/100`, максимум +-1250

`inclination` — в 0.1 градуса, отклонение крена и тангажа от горизонтального положения
`max_angle_inclination` — в 0.1 градуса, по умолчанию 50 градусов (500)

`axisPID` — выход на микшер, добавляется к газу (`<1000-2000>`), диапазон выхода — `<minthrottle, maxthrottle>` (по умолчанию `<1150 - 1850>`)

### PID-контроллер 0, «MultiWii» (по умолчанию) {#pid-controller-0-multiwii-default}

#### Член выравнивания {#leveling-term}

```
error = constrain(2*rcCommand[axis], limit +- max_angle_inclination) - inclination[axis]
Pacc = constrain(P8[PIDLEVEL]/100 * error, limit +- 5 * D8[PIDLEVEL])
Iacc = intergrate(error, limit +-10000) * I8[PIDLEVEL] / 4096
```

#### Член гироскопа {#gyro-term}

```
Pgyro = rcCommand[axis];
error = rcCommand[axis] * 10 * 8 / pidProfile->P8[axis] - gyroADC[axis] / 4; (conversion so that error is in deg/s ?)
Igyro = integrate(error, limit +-16000) / 10 / 8  * I8[axis] / 100 (conversion back to mixer units ?)
```

сбрасывать I-член, если

- скорость вращения оси > +-64 град/с
- ось — YAW и rcCommand > +-100

##### Смешивание в зависимости от режима (yaw всегда от гироскопа) {#mode-dependent-mixyaw-is-always-from-gyro}

- HORIZON — пропорционально максимальному отклонению

```
  deflection = MAX(ABS(rcCommand[PITCH]), ABS(rcCommand[ROLL])) / 500 ; limit to 0.0 .. 1.0
  P = Pacc * (1-deflection) + Pgyro * deflection
  I = Iacc * (1-deflection) + Igyro * deflection
```

- gyro

```
  P = Pgyro
  I = Igyro
```

- ANGLE

```
  P = Pacc
  I = Iacc
```

#### Стабилизация гироскопа {#gyro-stabilization}

```
P -=  gyroADC[axis] / 4 * dynP8 / 10 / 8
D = -mean(diff(gyroADC[axis] / 4), over 3 samples) * 3 * dynD8 / 32
[equivalent to :]
D = - (gyroADC[axis]/4 - (<3 loops old>gyroADC[axis]/4)) * dynD8 / 32
```

Это можно рассматривать как сумму

- PI-контроллера (обрабатывает rcCommand, HORIZON/ANGLE); `Igyro` — единственный выход на основе gyroADC
- PD-контроллера (параметры dynP8/dynD8) с нулевой уставкой, действующего на gyroADC
