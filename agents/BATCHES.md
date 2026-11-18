# План батчей

Батч — это набор файлов, который переводит одна сессия субагента и который
проверяется и коммитится целиком. Размер батча: примерно 800–1200 строк или
до 10 файлов, крупные файлы идут отдельно.

Актуальный список непереведённых файлов фазы:

```bash
node tools/translate/next-batch.mjs --phase wiki/guides/current --lines 1000 --max-files 8
```

## Фазы

| Фаза | Каталог                                                             |  Файлов |  Строк |                   Батчей (план) | Статус   |
| ---- | ------------------------------------------------------------------- | ------: | -----: | ------------------------------: | -------- |
| 2    | `docs/wiki/getting-started` + `docs/wiki/app`                       |      32 |  3 373 |                             3–4 | готово   |
| 3    | `docs/wiki/guides/current`                                          |      94 | 21 113 | ~20 (6 крупных файлов отдельно) | готово   |
| 4    | `docs/wiki/tuning`, `docs/wiki/release`, `docs/wiki/guides/archive` |      38 | 11 712 |                             ~10 | готово   |
| 5    | `docs/wiki/boards`                                                  |     151 | 13 180 |                             ~12 | ожидает  |
| 6    | `docs/development`                                                  |      56 | 12 733 |                             ~10 | ожидает  |
| 7    | `docs/sponsors`, `blog`, `src/pages`, UI-компоненты                 | 11 + UI |   ~560 |                              ~2 | в работе |
| 8    | Финальная вычитка и вёрстка                                         |       — |      — |                               — | ожидает  |

## Крупные файлы (переводить отдельными батчами)

| Файл                                                              | Строк |
| ----------------------------------------------------------------- | ----: |
| `docs/development/MSP-Protocol-Reference-Dev.md`                  | 2 259 |
| `docs/wiki/guides/current/Betaflight-2025.12-CLI-commands.md`     | 2 098 |
| `docs/wiki/guides/archive/Betaflight-4.5-CLI-commands.md`         | 2 040 |
| `docs/wiki/guides/current/Community-Presets.md`                   | 1 731 |
| `docs/wiki/guides/current/FAQ.md`                                 | 1 729 |
| `docs/wiki/guides/archive/Betaflight-4.0-CLI-commands.md`         | 1 211 |
| `docs/wiki/guides/current/Cli.md`                                 | 1 204 |
| `docs/wiki/guides/current/PID-Tuning-Guide.md`                    |   996 |
| `docs/development/manufacturer/manufacturer-design-guidelines.md` |   898 |
| `docs/wiki/guides/current/LED-Strip-Functionality.md`             |   826 |
| `docs/wiki/tuning/4-3-Tuning-Notes.md`                            |   804 |
| `docs/development/Blackbox-Internals.md`                          |   719 |

## Отметки о выполнении

| Батч | Содержание                                                  | Коммит  | verify | build |
| ---- | ----------------------------------------------------------- | ------- | ------ | ----- |
| 1    | инфраструктура, i18n `ru`, UI, категории, строгая сборка    | 903ab05 | —      | OK    |
| 2    | UI, getting-started, blog, app (часть 1)                    | dbd9c46 | OK     | OK    |
| 3    | оставшиеся вкладки `docs/wiki/app`                          | 16f3a1e | OK     | OK    |
| 4    | `guides/current`, батч 1 (14 файлов до ~40 строк)           | 3635a72 | OK     | OK    |
| 5    | `guides/current`, батч 2 (18 файлов до ~64 строк)           | a40beee | OK     | OK    |
| 6    | `guides/current`, батч 3 (8 файлов 90–115 строк)            | 606988c | OK     | OK    |
| 7    | `guides/current`, батч 4 (6 файлов 119–133 строк)           | 8712c60 | OK     | OK    |
| 8    | `guides/current`, батч 5 (6 файлов 140–160 строк)           | cbb4ea0 | OK     | OK    |
| 9    | `guides/current`, батч 6 (7 файлов 170–254 строки)          | ced4aff | OK     | OK    |
| 10   | `guides/current`, батч 7 (7 файлов 265–308 строк)           | fc1fdb8 | OK     | OK    |
| 11   | `guides/current`, батч 8 (3 файла 329–379 строк)            | dcf6a8d | OK     | OK    |
| 12   | `guides/current`, батч 9 (4 файла 398–448 строк)            | e3bd8d9 | OK     | OK    |
| 13   | `guides/current`, батч 10 (12 файлов 67–91 строка)          | bb396a1 | OK     | OK    |
| 14   | `guides/current`, батч 11 (3 крупных файла 482–614)         | 4dc16c6 | OK     | OK    |
| 15   | `guides/current`, батч 12 (LED Strip 826, PID Tuning 996)   | 603b824 | OK     | OK    |
| 16   | `guides/current`, батч 13 (Cli, 1204 строки)                | 553a9ba | OK     | OK    |
| 17   | `guides/current`, батч 14 (Community-Presets, CLI-commands) | 59c2efc | OK     | OK    |
| 18   | `guides/current`, батч 15 (FAQ, 1729 строк)                 | 5d3734c | OK     | OK    |
| 19   | `wiki/release` (8 release notes)                            | a1f1361 | OK     | OK    |
| 20   | `wiki/release/older` (3.0, 3.1, 3.2, 3.4)                   | e36af5f | OK     | OK    |
| 21   | `wiki/tuning` (3.4, 3.5, 4.0, 4.1, 4.2, 4.3)                | 45b6ef2 | OK     | OK    |
| 22   | `guides/archive`, батч 1 (16 малых страниц)                 | 6ecac76 | OK     | OK    |
| 23   | `guides/archive`, батч 2 (DSHOT, Gyro/Dterm)                | 98310a3 | OK     | OK    |
| 24   | `guides/archive`, батч 3 (CLI 4.0 и 4.5)                    | 98310a3 | OK     | OK    |
