# Статус перевода

Обновлено: 2026-11-18

## Сейчас

- **Этап:** 2 — основной контент вики
- **Upstream:** `afec200f` (master, 2026-11-17)
- **Переведено:** 173 / 383 md-файлов (45%), 36 681 / 62 935 строк (58%)
- **UI:** навбар, футер, главная, download, support, privacy, stats, компоненты, поиск — готово
- **Предпросмотр:** http://localhost:3000 (dev-сервер, горячая перезагрузка)
- **Production-сборка:** OK
- **Следующий шаг:** фаза 5 — `docs/wiki/boards` (151 файл, 13 331 строка)

## Прогресс по фазам

| Фаза | Содержание                                               | Файлы | Готово | Статус   |
| ---- | -------------------------------------------------------- | ----: | -----: | -------- |
| 0    | Импорт upstream, сборка, dev-сервер                      |     — |      — | готово   |
| 1    | `agents/`, инструменты, i18n `ru`, UI, категории, конфиг |     — |      — | готово   |
| 2    | `wiki/getting-started`, `wiki/app`                       |    32 |     32 | готово   |
| 3    | `wiki/guides/current`                                    |    94 |     94 | готово   |
| 4    | `wiki/tuning`, `wiki/release`, `wiki/guides/archive`     |    38 |     38 | готово   |
| 5    | `wiki/boards`                                            |   151 |      0 | в работе |
| 6    | `development`                                            |    56 |      0 | ожидает  |
| 7    | `sponsors`, `blog`, `src/pages`, компоненты              |    11 |      9 | в работе |
| 8    | Финальная вычитка, поиск, вёрстка                        |     — |      — | ожидает  |

## Блокеры

Нет.

## Журнал

- 2026-11-17 — импортирован upstream `afec200f`, базовая production-сборка проходит на Node 26.
- 2026-11-17 — включена локаль `ru`, переведены navbar/footer/категории/UI-строки, добавлены фиксы под кириллицу.
- 2026-11-17 — переведены UI-страницы и компоненты (`src/pages`, `src/components`, поиск).
- 2026-11-17 — переведён `docs/wiki/getting-started` целиком (8 файлов), `verify.mjs` и build проходят.
- 2026-11-17 — переведён блог (9 файлов) и все 24 файла `docs/wiki/app`; build и verify проходят.
- 2026-11-17 — первый батч `docs/wiki/guides/current` (14 небольших файлов); verify и build OK.
- 2026-11-17 — второй батч `docs/wiki/guides/current` (18 файлов до ~64 строк); verify и build OK.
- 2026-11-17 — третий батч `docs/wiki/guides/current` (8 файлов 90–115 строк); verify и build OK.
- 2026-11-17 — четвёртый батч `docs/wiki/guides/current` (6 файлов 119–133 строк); verify и build OK.
- 2026-11-17 — `verify.mjs` научился понимать indented-код, HTML-блоки и CRLF в upstream; проверены все 97 переведённых файлов.
- 2026-11-17 — пятый батч `docs/wiki/guides/current` (6 файлов 140–160 строк); verify и build OK.
- 2026-11-17 — шестой батч `docs/wiki/guides/current` (7 файлов 170–254 строки); verify и build OK.
- 2026-11-17 — седьмой батч `docs/wiki/guides/current` (7 файлов 265–308 строк: GPS, управление FPV-камерой, самолёт, Pinio, SmartAudio, принципы фристайла, регулировки в полёте); verify и build OK.
- 2026-11-17 — восьмой батч `docs/wiki/guides/current` (3 файла 329–379 строк: сервоприводы, Failsafe, фильтрация RPM DShot); verify и build OK.
- 2026-11-17 — девятый батч `docs/wiki/guides/current` (4 файла 398–448 строк: приёмники, микшер, VTX, режимы отладки); verify и build OK.
- 2026-11-17 — десятый батч `docs/wiki/guides/current` (12 файлов 67–91 строка: PSD-графики, дисплей, телеметрия ESC, Launch Control, IRC Tramp, serial passthrough, армирование, MSP-управление, SPI RX, Feed Forward 2.0, телеметрия, FPort); verify и build OK.
- 2026-11-18 — одиннадцатый батч `docs/wiki/guides/current` (3 крупных файла: Serial 482, GPS-Rescue 531, Magnetometer 614); `anchors.mjs` учитывает явные якоря upstream, `verify.mjs` игнорирует экранированный `<` и сообщает реальные номера строк; verify (1 предупреждение — индентированный код) и build OK.
- 2026-11-18 — двенадцатый батч `docs/wiki/guides/current` (LED-Strip-Functionality 826, PID-Tuning-Guide 996); 140 якорей, verify и build OK.
- 2026-11-18 — тринадцатый батч `docs/wiki/guides/current` (Cli 1204 строки, 47 якорей); verify и build OK.
- 2026-11-18 — четырнадцатый батч `guides/current` (Community-Presets 1732 строки, Betaflight-2025.12-CLI-commands 1527 строк) и пятнадцатый батч (FAQ 1729 строк); `guides/current` переведён полностью (94 файла), verify и build OK.
- 2026-11-18 — шестнадцатый батч `docs/wiki/release` (8 файлов release notes: 3.5, 4.0, 4.1, 4.2, 4.4, 4.5, 2025.12, 2026.6); build OK, коммит `a1f1361`.
- 2026-11-18 — семнадцатый батч `docs/wiki/release/older` (3.0, 3.1, 3.2, 3.4); `anchors.mjs` проставил 268 якорей, verify с 1 допустимым предупреждением (список значений протоколов), build OK, коммит `e36af5f`. Фаза `release` — 12/12 файлов.
- 2026-11-18 — восемнадцатый батч `docs/wiki/tuning` (6 файлов: 3.4, 3.5, 4.0, 4.1, 4.2, 4.3); якоря расставлены, verify и build OK, коммиты `edc6d25`, `5e90d3d`, `9ef0a8e`, `45b6ef2`. Фаза `tuning` — 6/6 файлов.
- 2026-11-18 — девятнадцатый батч `docs/wiki/guides/archive`: 16 малых страниц (`6ecac76`), затем крупные `DSHOT-ESC-Protocol-3-1`, `Gyro-And-Dterm-Filtering-Recommendations-3-1`, `Betaflight-4.0-CLI-commands`, `Betaflight-4.5-CLI-commands` (`98310a3`); якоря расставлены, verify и build OK. Фаза `guides/archive` — 20/20 файлов.
