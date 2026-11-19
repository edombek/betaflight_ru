# Сборка в Eclipse {#building-in-eclipse}

Как собирать, тестировать и отлаживать Betaflight в Eclipse на Linux, Windows и macOS.

> Примечание
> Это руководство рассчитано на инструменты эпохи Eclipse Luna (2014–2016) и сохранено как историческая справка. Оно не поддерживается. Предпочитайте актуальные инструкции по сборке (приложение Betaflight, облачная сборка или поддерживаемые IDE). Если вы всё же используете Eclipse, учитывайте, что пути, плагины и меню могут отличаться.

## Контрольный список {#checklist}

Используйте этот список, чтобы ничего не пропустить. Указанные ниже версии были актуальны и верны на январь 2016 года.

- [ ] [Скачайте и установите](http://www.oracle.com/technetwork/java/javase/downloads/jdk8-downloads-2133151.html) последнюю (на тот момент 1.8) 64-битную Oracle JDK [подробнее](#install-the-jdk)
- [ ] [Скачайте и установите](https://eclipse.org/downloads/packages/eclipse-ide-cc-developers/lunasr2) Eclipse Luna (4.4) 64bit CDT edition, **NB:** не Mars и не Neon [подробнее](#install-eclipse)
- [ ] [Скачайте и установите](https://launchpad.net/gcc-arm-embedded/4.9/4.9-2015-q3-update) инструментарий GCC ARM Embedded 4.9-2015-q3-update [подробнее](#install-arm-toolchain)
- [ ] _Только для Windows:_ [скачайте и установите](https://github.com/gnuarmeclipse/windows-build-tools/releases) последние GNU ARM Eclipse Windows Build Tools
- [ ] _Только для Windows:_ скачайте и установите [Cygwin](http://cygwin.com/install.html) или [MinGW MSYS](http://sourceforge.net/projects/mingw/files/latest/download)
- [ ] При необходимости [скачайте и установите](https://github.com/gnuarmeclipse/openocd/releases) последний GNU ARM Eclipse OpenOCD [подробнее](#install-openocd)
- [ ] _Только для Linux:_ [настройте UDEV](http://gnuarmeclipse.github.io/openocd/install/#udev) для распознавания USB JTAG-программаторов
- [ ] _Только для Windows:_ [скачайте и установите](http://www.st.com/web/en/catalog/tools/FM147/SC1887/PF260219) драйверы ST-Link / ST-LinkV2. Эти драйверы работают в Windows 10, даже если ST их ещё не упоминает.
- [ ] При необходимости [скачайте и установите](https://github.com/gnuarmeclipse/qemu/releases) последний GNU ARM Eclipse QEMU [подробнее](#install-qemu)
- [ ] Добавьте в Eclipse новый сайт обновлений с именем «GNU ARM Eclipse Plugins» и URL «http://gnuarmeclipse.sourceforge.net/updates» и установите все предлагаемые компоненты
- [ ] Настройте [рекомендуемые параметры рабочего пространства](http://gnuarmeclipse.github.io/eclipse/workspace/preferences/)
- [ ] Получите исходный код betaflight [подробнее](#checkout-betaflight)
- [ ] _Только для Windows:_ добавьте каталог bin из msys или cygwin в путь проекта
- [ ] Соберите код через _Project menu -> Build All_ [подробнее](#build)
- [ ] Запустите тесты, создав и выполнив make-цель с именем «test»
- [ ] Настройте отладку [подробнее](#configure-debugging)

## Подробные заметки {#extended-notes}

### Установка JDK {#install-the-jdk}

[Минимальная версия JDK](http://gnuarmeclipse.github.io/plugins/install/#java), поддерживаемая GNU Arm Eclipse, — 1.7, но вместо неё рекомендуется актуальная последняя 1.8. Хотя рекомендуется Oracle JDK, [они также поддерживают](http://gnuarmeclipse.github.io/plugins/install/#java) OpenJDK.

### Установка Eclipse {#install-eclipse}

Сейчас для GNU Arm Tools предпочтительна Eclipse Luna v4.4. Минимальная версия Eclipse — Kepler 4.3. Максимальная — Mars 4.5, хотя GNU Arm Eclipse её не тестирует и [известно, что кое-что сломано](http://gnuarmeclipse.github.io/plugins/install/#eclipse--cdt). Eclipse Neon на тот момент не выпущена.

Рекомендуется CDT v8.6.0 из поставки Eclipse Luna CDT. Минимальная версия CDT — 8.3.

Предпочтительна 64-битная Eclipse, но можно использовать и 32-битную; запускайте её на 32-битной JDK.

### Установка инструментария ARM {#install-arm-toolchain}

Минимальная версия — 4.8-2014-q2. Максимальная и рекомендуемая на тот момент — 4_9-2015q3.

GNU ARM Tools не рекомендует добавлять инструментарий в переменную окружения PATH. Так можно устанавливать несколько версий без конфликтов. Если вы установите только одну версию, добавление её в PATH может упростить работу вне Eclipse.

Оставьте каталоги установки по умолчанию, чтобы плагины GNU ARM могли найти инструментарий.

### Установка OpenOCD {#install-openocd}

OpenOCD нужен, если вы будете отлаживать на реальном оборудовании, например на отладочной плате STM32F3DISCOVERY. Для простой сборки Betaflight или запуска тестов он не требуется.

### Установка QEMU {#install-qemu}

Сейчас в эмуляторе QEMU не выполняются тесты, поэтому эта установка полностью необязательна. Она полезна для проверки установки: можно скомпилировать и запустить демо blinky.

### Получение Betaflight {#checkout-betaflight}

Если вы будете предлагать изменения в betaflight, [сделайте форк репозитория](https://help.github.com/articles/fork-a-repo/) на GitHub и получите свою копию.

В Eclipse перейдите в _File -> Import_ и выберите _Git -> Projects from Git_

![проекты из git](../assets/building-in-eclipse/checkout-betaflight-001.PNG)

Выберите _Clone URI_

![URI для клонирования](../assets/building-in-eclipse/checkout-betaflight-002.PNG)

Введите URI https://github.com/betaflight/betaflight, а если вы сделали форк, введите свой URI. Для форка потребуется указать данные аутентификации

![ввод URI](../assets/building-in-eclipse/checkout-betaflight-003.PNG)

В диалоге выбора ветвей снимите выбор со всех ветвей и оставьте только _master_

![выбор ветвей для клонирования](../assets/building-in-eclipse/checkout-betaflight-004.PNG)

Выберите каталог назначения по умолчанию

![каталог назначения](../assets/building-in-eclipse/checkout-betaflight-005.PNG)

Когда загрузка завершится, выберите _Use the New Project wizard_ и нажмите Finish

![завершение](../assets/building-in-eclipse/checkout-betaflight-006.PNG)

Выберите _C/C++ -> Makefile Project with Existing Code_

![проект Makefile](../assets/building-in-eclipse/checkout-betaflight-007.PNG)

Введите betaflight как имя проекта и укажите в качестве расположения существующего кода свой домашний каталог -> git -> betaflight. Убедитесь, что отмечены языки C (betaflight) и C++ (tests). В настройках Indexer выберите инструментарий Cross ARM GCC. Нажмите Finish.

![завершение получения кода](../assets/building-in-eclipse/checkout-betaflight-008.PNG)

Задайте цели сборки и отладки: откройте свойства проекта -> C/C++ Build и выберите вкладку Behavior. Замените `all` в поле сборки на `TARGET=[your_target] DEBUG=GDB` (например, STM32F4DISCOVERY).

![сборка](../assets/building-in-eclipse/checkout-betaflight-012.PNG)

Только в Windows добавьте каталог bin из msys или cygwin в путь проекта: щёлкните проект правой кнопкой и выберите свойства

![свойства](../assets/building-in-eclipse/checkout-betaflight-009.PNG)

Измените переменную path в _C/C++ Build -> Environment_

![изменение path](../assets/building-in-eclipse/checkout-betaflight-010.PNG)

Допишите полный путь к нужному каталогу bin

![добавление каталога bin](../assets/building-in-eclipse/checkout-betaflight-011.PNG)

### Сборка {#build}

Выберите project -> build all

![собрать всё](../assets/building-in-eclipse/checkout-betaflight-013.PNG)

### Настройка отладки {#configure-debugging}

Выберите debug -> debug configurations

![конфигурации отладки](../assets/building-in-eclipse/checkout-betaflight-014.PNG)

Создайте новую конфигурацию OpenOCD для приложения obj\main\betaflight_XXX.elf (этот файл создаётся на шаге сборки выше)

![конфигурации отладки](../assets/building-in-eclipse/checkout-betaflight-015.PNG)

Добавьте подходящий параметр конфигурации платы openocd для вашей отладочной платформы

![цель openocd](../assets/building-in-eclipse/checkout-betaflight-016.PNG)

Добавьте цель в избранное меню отладки

![избранное отладки](../assets/building-in-eclipse/checkout-betaflight-017.PNG)
