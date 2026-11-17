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
| 3    | `docs/wiki/guides/current`                                          |      94 | 21 113 | ~20 (6 крупных файлов отдельно) | ожидает  |
| 4    | `docs/wiki/tuning`, `docs/wiki/release`, `docs/wiki/guides/archive` |      38 | 11 712 |                             ~10 | ожидает  |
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

| Батч | Файлы                           | Коммит  | verify | build |
| ---- | ------------------------------- | ------- | ------ | ----- |
| 1    | инфраструктура, UI, категории   | 903ab05 | —      | OK    |
| 2    | UI-страницы и компоненты        | —       | —      | OK    |
| 3    | `docs/wiki/getting-started` (8) | —       | OK     | OK    |
| 4    | `blog` (9)                      | —       | OK     | OK    |
| 5    | `docs/wiki/app` (11 из 24)      | —       | OK     | OK    |
