# Синхронизация с betaflight.com

Цель: при обновлении оригинала переводить только изменения, а не весь сайт заново.

## Почему не merge

Перевод сделан **на месте**: файлы в `docs/` заменены русскими. Поэтому
`git merge upstream/master` даст конфликт почти в каждом файле. Вместо этого
изменения upstream переносятся по diff, как патчи.

История upstream в `main` сохранена, поэтому английская версия любого файла
доступна командой:

```bash
git show <commit>:docs/wiki/...md
```

## Процесс

1. Обновить и сравнить:

   ```bash
   git fetch upstream master
   node -e "console.log(require('./agents/upstream.json').translated_from)"
   git diff --stat <translated_from>..upstream/master -- docs blog src docusaurus.config.mjs package.json package-lock.json
   ```

2. Получить список изменённых файлов:

   ```bash
   git diff --name-status <translated_from>..upstream/master -- docs blog src
   ```

3. Для каждого изменённого переведённого файла посмотреть только изменения:

   ```bash
   git diff <translated_from>..upstream/master -- docs/wiki/path/file.md
   ```

   Перевести/внести только изменённые куски, сохраняя уже переведённый текст.

4. Обработать особые случаи:

   - новый файл (`A`) — перевести целиком;
   - удалённый (`D`) — удалить и починить ссылки;
   - переименованный (`R`) — `git mv`, поправить ссылки;
   - изменения в коде (`src/`, `docusaurus.config.mjs`, `package.json`) — перенести
     вручную или мержем конкретного файла, если он не переводился.

5. Проверить:

   ```bash
   node tools/translate/verify.mjs <изменённые файлы>
   node tools/translate/anchors.mjs <изменённые файлы>
   npm run build
   ```

6. Обновить `agents/upstream.json` (`translated_from`, `last_sync_check`),
   `agents/STATUS.md`, при необходимости `agents/QA.md`.

7. Коммит и push:

   ```bash
   git add -A
   git commit -m "sync: upstream <short-sha>"
   git push origin main
   ```

## Проверка, что ничего не забыли

```bash
# файлы, изменённые в upstream, но не тронутые у нас с момента синхронизации
git diff --name-only <translated_from>..upstream/master -- docs blog src
```

Если файл в списке, а в переводе он не обновлён — синхронизация не завершена.
После переноса всех изменений обновите `translated_from` на актуальный SHA.
