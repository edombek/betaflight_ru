# Git и GitHub {#git-and-github}

Участие в разработке Betaflight включает подготовку среды разработки, создание форка репозитория и работу с Git. Этот документ содержит некоторые инструкции по работе с Git.

Заметки по установке для вашей среды см. в разделе [development/building](/docs/category/building).

## Начало работы {#getting-started}

### Клонирование форка на машину разработчика {#clone-your-fork-to-your-development-machine}

Сначала сделайте форк репозитория, с которым хотите работать, на сайте GitHub.

```bash
git clone https://github.com/<your-username>/betaflight.git
```

Чтобы клонировать конкретную ветку:

```bash
git clone -b <branch-name> https://github.com/<your-username>/betaflight.git
```

### SSH и HTTPS {#ssh-vs-https}

В примерах этого руководства используются HTTPS-URL. Если вы предпочитаете SSH (не нужно вводить учётные данные при каждом push), настройте SSH-ключ по [руководству GitHub по SSH](https://docs.github.com/en/authentication/connecting-to-github-with-ssh), а затем вместо HTTPS используйте SSH-URL:

```bash
git clone git@github.com:<your-username>/betaflight.git
```

Чтобы переключить существующий remote с HTTPS на SSH:

```bash
git remote set-url origin git@github.com:<your-username>/betaflight.git
```

### Настройка имени автора {#configure-your-identity}

Настройте это, чтобы в коммитах был правильный автор:

```bash
git config --global user.name "Your Name"
git config --global user.email "your@email.domain"
```

Если не настроить это, вы получите предупреждение, и исправить ситуацию нужно следующими командами:

```bash
git config --global --edit
git commit --amend --reset-author
```

### Рекомендуемая глобальная конфигурация {#recommended-global-configuration}

#### Windows {#windows}

```bash
git config --global core.autocrlf true
```

#### Linux/macOS {#linuxmacos}

```bash
git config --global core.autocrlf input
```

#### Кроссплатформенная {#cross-platform}

```bash
git config --global core.safecrlf warn
git config --global core.whitespace cr-at-eol
git config --global core.filemode false
```

### Настройка remote {#set-up-remotes}

```bash
git remote add upstream https://github.com/betaflight/betaflight.git
git remote -v
```

## Ежедневный рабочий процесс {#daily-workflow}

### Создание ветки и начало изменений {#create-a-branch-and-start-making-changes}

Всегда создавайте ветки функций от master в upstream, а не от локального master:

```bash
git fetch upstream
git checkout -b <branch-name> upstream/master
```

### Подготовка файлов и коммит {#stage-files-and-commit}

```bash
git add .
git commit -m "message"
git push origin <branch-name>
```

Примечание: `git commit -am` подготавливает и коммитит отслеживаемые файлы за один шаг, либо можно указать отдельные файлы.

### Как писать хорошие сообщения коммитов {#write-good-commit-messages}

Понятное сообщение коммита помогает ревьюерам и делает историю проекта полезной. Следуйте этим правилам:

- Используйте повелительное наклонение в теме: «Add gyro filter», а не «Added gyro filter»
- Держите тему короче 72 символов
- Отделяйте тему от тела пустой строкой
- В теле объясняйте **что** и **почему**, а не как

Пример:

```text
Add deadband support for RC channels

Without a deadband, small stick noise causes unnecessary PID updates.
This adds a configurable deadband threshold per channel.
```

### Исправление последнего коммита {#amend-your-last-commit}

Если нужно обновить последний коммит (исправить опечатку, добавить забытый файл), измените его, а не создавайте новый. Делайте это только до слияния PR — amend переписывает коммит и требует force push:

```bash
git commit --amend
git push origin <branch-name> --force-with-lease
```

`--force-with-lease` — более безопасная альтернатива `--force`. Он отказывается выполнять push, если кто-то другой пушил в ветку после вашего последнего fetch, и не даёт случайно перезаписать чужую работу.

### Откладывание незавершённой работы {#stash-work-in-progress}

Если нужно переключить ветку, но коммитить ещё рано:

```bash
git stash
```

Чтобы восстановить отложенные изменения:

```bash
git stash pop
```

Чтобы увидеть все отложенные наборы:

```bash
git stash list
```

## Сборка и тестирование перед push {#building-and-testing-before-you-push}

Всегда собирайте и запускайте юнит-тесты локально перед push изменений. Это выявляет проблемы раньше CI.

```bash
make TARGET=BETAFLIGHTF4  # Build for a specific target
make test                  # Run all unit tests
make junittest             # Run unit tests with JUnit output
```

После получения изменений из upstream или переключения веток всегда очищайте перед сборкой, чтобы избежать устаревших объектных файлов:

```bash
make clean
make TARGET=BETAFLIGHTF4
```

Подробности о создании отчётов о покрытии см. в разделе [Покрытие тестами](/docs/development/TestCoverage).

## Поддержание актуальности {#keeping-up-to-date}

### Обновление ветки master из upstream и синхронизация форка {#update-master-branch-with-upstream-and-sync-your-fork}

```bash
git checkout master
git fetch upstream
git merge --ff-only upstream/master
git push origin master
```

Если слияние не удаётся из-за локальных коммитов в master, можно сбросить ветку точь-в-точь как в upstream. **Это отбросит все локальные коммиты в master:**

```bash
git reset --hard upstream/master
git push origin master --force-with-lease
```

### Обновление локальной ветки изменениями из upstream {#update-your-local-branch-with-upstream-changes}

```bash
git checkout <branch-name>
git pull --rebase upstream master
```

### Обновление сабмодулей (config) {#update-submodules-config}

При работе над прошивкой иногда нужно сбросить сабмодуль config до состояния ветки master, поскольку он не должен входить ни в один PR.

```bash
git fetch upstream
git checkout upstream/master -- src/config
git submodule update src/config
git commit -m "Reset src/config submodule pointer"
```

### Работа с репозиторием config {#working-with-the-config-repository}

Конфигурации плат находятся в отдельном репозитории. Если вы добавляете или обновляете таргет, понадобится работать с обоими репозиториями:

```bash
git clone https://github.com/<your-username>/config.git
cd config
git remote add upstream https://github.com/betaflight/config.git
```

Конфигурации сгруппированы по производителям, поэтому таргет находится по пути `configs/<MANUFACTURER_ID>/<BOARD_NAME>/config.h`. Если вы работаете со старого форка, перебазируйтесь на текущий `master` перед добавлением таргета — до [config#1164](https://github.com/betaflight/config/pull/1164) в репозитории использовалась плоская структура `configs/<BOARD_NAME>/`.

Отправляйте изменения конфигурации отдельным PR в репозиторий config, из отдельной ветки, а не из `master` (PR из `master` закрываются автоматически). Не включайте изменения сабмодуля config в PR прошивки. Полные правила отправки см. в разделе [Требования к производителям](/docs/development/manufacturer/requirements-for-submission-of-targets).

### Разрешение конфликтов слияния {#resolve-merge-conflicts}

При rebase или слиянии могут возникнуть конфликты. Git добавляет в затронутые файлы маркеры конфликта — `<<<<<<< HEAD`, `=======` и `>>>>>>> upstream/master` — разделяя ваши изменения и входящие изменения.

Чтобы разрешить конфликт:

1. Откройте конфликтующие файлы и отредактируйте их, оставив правильный код
2. Удалите маркеры конфликта
3. Подготовьте разрешённые файлы:

```bash
git add <resolved-file>
```

4. Продолжите rebase или слияние:

```bash
git rebase --continue   # if rebasing
git merge --continue    # if merging
```

Чтобы прервать и начать заново:

```bash
git rebase --abort
```

## Отмена изменений {#undoing-changes}

### Снятие файла с подготовки {#unstage-a-file}

```bash
git restore --staged <file>
```

### Отмена изменений в конкретном файле {#discard-changes-to-a-specific-file}

Это безвозвратно отбрасывает незакоммиченные изменения в файле:

```bash
git restore <file>
```

### Отмена незапушенного коммита (с сохранением изменений) {#undo-an-unpushed-commit-keep-changes}

```bash
git reset HEAD^
```

### Отмена всех незакоммиченных изменений в отслеживаемых файлах {#discard-all-uncommitted-changes-to-tracked-files}

```bash
git reset --hard HEAD
```

Чтобы также удалить неотслеживаемые файлы и каталоги (например, артефакты сборки). **Это нельзя отменить:**

```bash
git clean -fd
```

### Отмена коммита {#revert-a-commit}

Чтобы отменить уже запушенный коммит, создав новый коммит с обратными изменениями:

```bash
git revert <commit-sha>
git push origin <branch-name>
```

Это безопаснее переписывания истории в общих ветках, потому что сохраняет журнал коммитов.

### Удаление ненужных коммитов из запушенной ветки {#remove-unwanted-commits-from-a-pushed-branch}

Используйте интерактивный rebase, чтобы удалить или отредактировать конкретные коммиты:

```bash
git checkout <branch-name>
git rebase -i origin/<branch-name>~2
git push origin <branch-name> --force-with-lease
```

Если это не удалось, сделайте резервную копию изменённых файлов (или используйте `git stash`), затем сбросьте и закоммитьте заново:

```bash
git reset --hard HEAD~
git stash pop
git add .
git commit -m "Make new commit"
git push origin <branch-name> --force-with-lease
```

## Просмотр изменений {#inspecting-changes}

### Просмотр незакоммиченных изменений {#see-uncommitted-changes}

```bash
git diff              # Unstaged changes
git diff --staged     # Staged changes (ready to commit)
```

### Просмотр истории коммитов файла {#see-commit-history-for-a-file}

```bash
git log -- src/main/cms/cms.c
```

### Компактная история коммитов {#view-a-compact-commit-history}

```bash
git log --oneline --graph --decorate
```

### Что изменилось в конкретном коммите {#see-what-changed-in-a-specific-commit}

```bash
git show <commit-sha>
```

### Сравнение двух веток {#compare-two-branches}

```bash
git diff master..<branch-name>
```

### Работа с тегами релизов {#working-with-release-tags}

Betaflight использует теги версий (например, `4.1.1`, `2025.12.0`) для обозначения релизов. Чтобы вывести список доступных тегов:

```bash
git tag
```

Чтобы переключиться на конкретный релиз (это переводит вас в состояние detached HEAD — безопасно для просмотра или сборки, но не для коммитов):

```bash
git checkout 2025.12.0
```

Чтобы создать ветку от тега, если вы собираетесь вносить изменения:

```bash
git checkout -b <branch-name> 2025.12.0
```

Чтобы узнать, к какому тегу вы ближе всего:

```bash
git describe --tags
```

Теги используются вместе с [бисекцией](#bisection), чтобы определить, какой релиз внёс ошибку.

## Работа с pull request {#working-with-pull-requests}

### Создание pull request {#creating-a-pull-request}

Перед созданием PR:

- **Никогда не создавайте PR из своей ветки `master`** — PR из master закрываются автоматически. Всегда используйте отдельную ветку.
- **Делайте PR сфокусированными** — каждый PR должен решать только одну задачу. Меньшие PR проще проверять и сливать.
- **Перебазируйтесь на последний upstream** перед открытием PR, чтобы избежать конфликтов.
- **Запустите `make test`**, чтобы убедиться, что юнит-тесты проходят.

После того как ветка запушена:

1. Перейдите в свой форк на GitHub
2. Нажмите «Compare & pull request»
3. Напишите понятное описание того, что делает PR и почему
4. Сошлитесь на связанные задачи (например, «Fixes #1234»)

После создания PR GitHub Actions автоматически соберёт ваши изменения и сообщит об ошибках. Подробнее о процессе ревью см. в разделе [Разработка](/docs/development).

### Быстрое тестирование PR {#quickly-testing-a-pr}

Чтобы получить и протестировать чужой PR локально:

```bash
git fetch upstream pull/<pr-number>/head:<pr-number>
git checkout <pr-number>
```

### Объединение коммитов {#squash-your-commits}

Запомните число коммитов в вашем PR, затем запустите интерактивный rebase:

```bash
git rebase -i HEAD~<number-of-commits>
```

- Вы увидите список коммитов, каждый начинается со слова «pick».
- Убедитесь, что самый верхний, первый коммит помечен «pick», и измените остальные ниже с «pick» на «squash». Это объединит каждый коммит с предыдущим, и так до тех пор, пока все коммиты не будут объединены в первый.
- Сохраните и закройте редактор.
- Вам предоставят возможность изменить сообщение коммита. То, что вы видите, — одно сообщение, содержащее все сообщения коммитов. Отредактируйте их по своему усмотрению.
- Снова сохраните и закройте редактор.
- Важно: если вы уже пушили коммиты в origin, а затем объединили их локально, придётся выполнить force push в свою ветку.

В конце обновите командой:

```bash
git push origin <branch-name> --force-with-lease
```

### Коммит в PR другого участника {#commit-to-a-pr-from-another-contributor}

Иногда нужно внести изменения в существующий PR. Перед этим спросите разрешение у участника. У участника также должна быть включена опция «Allow edits from maintainers» в его PR.

В примере подставьте имя участника, проект и ветку:

```bash
git remote add <contributor> https://github.com/<contributor>/betaflight.git
git fetch <contributor>
git checkout -b <branch-name> <contributor>/<branch-name>
```

Внесите изменения, закоммитьте и запушьте обратно в его форк:

```bash
git push <contributor> <branch-name>
```

После этого автор может получить изменения в свою локальную ветку командой:

```bash
git pull origin <branch-name>
```

### Продолжение работы на другой машине {#checkout-work-on-another-machine}

Если вы запушили ветку с одной машины и хотите продолжить работу с ней из другого клона:

```bash
git fetch origin
git checkout -b <branch-name> origin/<branch-name>
```

## Управление ветками разработки {#managing-development-branches}

При работе с несколькими ветками разработки, если ваш локальный репозиторий опережает master, новый PR включит эти коммиты. Чтобы решить эту проблему:

### Исправление существующей ветки {#fix-an-existing-branch}

```bash
git fetch upstream
git checkout <branch-name>
git rebase -i upstream/master
```

В редакторе удалите все коммиты, не входящие в PR, и сохраните файл.

```bash
git push origin <branch-name> --force-with-lease
```

## Продвинутые темы {#advanced}

### Cherry-pick коммита {#cherry-pick-a-commit}

Чтобы применить конкретный коммит из другой ветки к текущей ветке:

```bash
git cherry-pick <commit-sha>
```

Это полезно, когда нужен конкретный багфикс из другой ветки без слияния всего.

### Подпись коммитов с помощью GPG {#sign-your-commits-with-gpg}

См. [Управление проверкой подписи коммитов](https://docs.github.com/en/github/authenticating-to-github/managing-commit-signature-verification/generating-a-new-gpg-key) на GitHub.

При коммите добавьте флаг `-S`, чтобы подписать коммит, и введите выбранную ранее парольную фразу.

### Бисекция {#bisection}

Используйте `git bisect`, чтобы найти коммит, внёсший ошибку:

```bash
git bisect start
git bisect bad 4.1.2
git bisect good 4.1.1
```

Git автоматически переключится на коммит посередине между двумя версиями. Соберите и протестируйте его, затем сообщите git результат:

```bash
git bisect good  # if the bug is not present
git bisect bad   # if the bug is present
```

Повторяйте, пока git не определит проблемный коммит. По завершении:

```bash
git bisect reset
```

### Полезные псевдонимы Git {#useful-git-aliases}

Добавьте их в `~/.gitconfig`, чтобы ускорить типичные операции:

```ini
[alias]
    st = status
    co = checkout
    br = branch
    lg = log --oneline --graph --decorate --all
    unstage = restore --staged
    last = log -1 HEAD
    amend = commit --amend --no-edit
```

## См. также {#see-also}

- [Руководство по разработке](/docs/development) — общие правила участия, процесс PR и принципы кодирования
- [Стиль кодирования](/docs/development/CodingStyle) — требования к форматированию кода
- [Покрытие тестами](/docs/development/TestCoverage) — юнит-тесты и подробности покрытия
- [Сборка](/docs/category/building) — настройка среды сборки
