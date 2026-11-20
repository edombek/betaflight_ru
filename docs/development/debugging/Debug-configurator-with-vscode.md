# Отладка Configurator в VSCode на Windows {#debugging-configurator-in-vscode-on-windows}

Отлаживать приложение Betaflight можно в Visual Studio Code — это более удобная среда, чем DevTools.
Эта процедура проверена только на Windows 10.

Убедитесь, что используете Configurator 10.8+ после слияния этого PR:
https://github.com/betaflight/betaflight-configurator/pull/2607

В VSCode создайте файл launch.json (в папке .vscode) с такой конфигурацией:
<br/>

```JSON
{
    "version": "0.2.0",
    "configurations": [
        {
            "name": "Launch Betaflight",
            "type": "nwjs",
            "request": "launch",
            "runtimeExecutable": "${workspaceRoot}/debug/betaflight-configurator/win64/betaflight-configurator.exe",
            "runtimeArgs": [
                "${workspaceRoot}",
                "--remote-debugging-port=9222"
            ],
            "port": 9222,
            "nwjsVersion": "any",
            "webRoot":"${workspaceRoot}/src",
            "preLaunchTask": "build and copy package.json",
            "postDebugTask": "delete package.json",
        },
        {
            "type": "nwjs",
            "request": "attach",
            "name": "Attach to Betaflight",
            "port": 9222,
            "webRoot":"${workspaceRoot}/src/js",
            "verbose":true,
            "reloadAfterAttached": true
        }
    ]
}
```

<br/>
Создайте файл tasks.json в папке .vscode с таким содержимым:
<br/>

```JSON
{
    "version": "2.0.0",
    "tasks": [
        {
            "label": "delete package.json",
            "type": "shell",
            "command": "rm .\\src\\package.json",
            "problemMatcher": [],
            "group": {
                "kind": "build",
                "isDefault": true
            },
            "presentation": {
                "showReuseMessage": false
            }
        },
        {
            "label": "build debug no start",
            "type": "shell",
            "command": "yarn gulp debug-no-start; copy -Path package.json -Destination .\\src\\package.json -Force",
            "problemMatcher": [],
            "group": {
                "kind": "build",
                "isDefault": true
            },
            "presentation": {
                "showReuseMessage": false
            }
        },
        {
            "label": "copy package.json",
            "type": "shell",
            "command": "copy -Path package.json -Destination .\\src\\package.json -Force",
            "problemMatcher": [],
            "group": {
                "kind": "build",
                "isDefault": true
            },
            "presentation": {
                "showReuseMessage": false
            }
        },
        {
            "label": "build and copy package.json",
            "dependsOn": [
                "build debug no start",
                "copy package.json"
            ],
            "presentation": {
                "showReuseMessage": false
            }
        }
    ]
}
```

<br/>
Нажмите F5 в Visual Studio Code и отлаживайте прямо в своём коде.

Файлам нужна небольшая доработка.

## Отладка Configurator в VSCode на Linux {#debugging-configurator-in-vscode-on-linux}

1. В VSCode обязательно установите Debugger for NWjs.
2. В своём проекте создайте в папке .vscode файлы launch.json и tasks.json.

Содержимое launch.json

```
{
    // Use IntelliSense to learn about possible attributes.
    // Hover to view descriptions of existing attributes.
    // For more information, visit: https://go.microsoft.com/fwlink/?linkid=830387
    "version": "0.2.0",
    "configurations": [
        {
            "name": "Launch Betaflight",
            "type": "nwjs",
            "request": "launch",
            "runtimeExecutable": "${workspaceRoot}/debug/betaflight-configurator/linux64/betaflight-configurator",
            "runtimeArgs": [
                "${workspaceRoot}",
                "--remote-debugging-port=9222"
            ],
            "port": 9222,
            "nwjsVersion": "any",
            "webRoot": "${workspaceRoot}/src",
            "preLaunchTask": "build and copy package.json",
            "postDebugTask": "delete package.json",
        },
        {
            "type": "nwjs",
            "request": "attach",
            "name": "Attach to Betaflight",
            "port": 9222,
            "webRoot": "${workspaceRoot}/src/js",
            "verbose": true,
            "reloadAfterAttached": true
        }
    ]
}
```

Содержимое `tasks.json`

```
{
    "version": "2.0.0",
    "tasks": [
        {
            "label": "delete package.json",
            "type": "shell",
            "command": "rm ./src/package.json",
            "problemMatcher": [],
            "group": {
                "kind": "build",
                "isDefault": true
            },
            "presentation": {
                "showReuseMessage": false
            }
        },
        {
            "label": "build debug no start",
            "type": "shell",
            "command": "yarn gulp debug-no-start; cp package.json ./src/package.json",
            "problemMatcher": [],
            "group": {
                "kind": "build",
                "isDefault": true
            },
            "presentation": {
                "showReuseMessage": false
            }
        },
        {
            "label": "copy package.json",
            "type": "shell",
            "command": "cp package.json ./src/package.json",
            "problemMatcher": [],
            "group": {
                "kind": "build",
                "isDefault": true
            },
            "presentation": {
                "showReuseMessage": false
            }
        },
        {
            "label": "build and copy package.json",
            "dependsOn": [
                "build debug no start",
                "copy package.json"
            ],
            "presentation": {
                "showReuseMessage": false
            }
        }
    ]
}
```
