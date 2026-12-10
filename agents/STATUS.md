# Статус перевода

Обновлено: 2026-11-22

## Сейчас

- **Этап:** 8 — финальная вычитка (все фазы контента переведены)
- **Upstream:** `afec200f` (master, 2026-11-17)
- **Переведено:** 384 / 388 md-файлов (99%), 63 811 / 64 062 строк (100%)
- **UI:** навбар, футер, главная, download, support, privacy, stats, компоненты, поиск — готово
- **Предпросмотр:** production-сборка `npm run build` (каталог `build/`); dev-сервер не поднимать (решение от 2026-12-10)
- **Production-сборка:** OK
- **Следующий шаг:** финальная вычитка, страницы `src/pages`, две отстающие платы `docs/wiki/boards/archive`

## Прогресс по фазам

| Фаза | Содержание                                               | Файлы | Готово | Статус   |
| ---- | -------------------------------------------------------- | ----: | -----: | -------- |
| 0    | Импорт upstream, сборка, dev-сервер                      |     — |      — | готово   |
| 1    | `agents/`, инструменты, i18n `ru`, UI, категории, конфиг |     — |      — | готово   |
| 2    | `wiki/getting-started`, `wiki/app`                       |    32 |     32 | готово   |
| 3    | `wiki/guides/current`                                    |    94 |     94 | готово   |
| 4    | `wiki/tuning`, `wiki/release`, `wiki/guides/archive`     |    38 |     38 | готово   |
| 5    | `wiki/boards`                                            |   151 |    149 | почти    |
| 6    | `development`                                            |    56 |     56 | готово   |
| 7    | `sponsors`, `blog`, `src/pages`, компоненты              |    11 |     10 | почти    |
| 8    | Финальная вычитка, поиск, вёрстка                        |     — |      — | в работе |

Ниже порога `inventory` (15% кириллицы) остаются только файлы без описательной прозы: `docs/sponsors/partners.mdx` и `src/pages/sponsors.mdx` — тонкие обёртки вокруг компонентов, `docs/wiki/boards/archive/HAKRCF405.md` и `HAKRCF722.md` — таблицы пинов и идентификаторы. Переводить в них нечего.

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
- 2026-11-18 — фаза `docs/wiki/boards`: актуальные платы (`6bdade9`), legacy (`2e250b2`), малые (`26e0505`), средние (`5b74743`) и оставшиеся страницы архива (`c96338a`); якоря расставлены, verify и build OK. Переведено 149/151 файлов; 2 старых платы HAKRCF405/HAKRCF722 в архиве ниже порога `inventory` (тонкие обёртки).
- 2026-11-19 — фаза `docs/development`: малые страницы (`b76af51`), формат конфигурации/Atomic Barrier/EXST (`ddecdc9`), сборка и отладка (`91375ed`), API/OSD/Docker (`b756a47`), Parameter Groups и Plot Component (`ffe9d34`), сборка/отладка/SITL/MDX-справочник (`b5d8515`), стиль кодирования/создание конфигурации/стандарт разъёмов (`438e20e`); verify и build OK. Фаза `development` — 56/56 файлов.
- 2026-11-20 — завершающий батч `development`: `API/Dshot.mdx`, `Git.md`, `Defines.md`, `Blackbox-Internals.md`, `autopilot/SITL_Autopilot_Testing_Gazebo.md`, `manufacturer/manufacturer-design-guidelines.md`, `MSP-Protocol-Reference-Dev.md`; плюс `docs/sponsors/sponsors.mdx` и `partners.mdx` (`7e8e634`). MSP — 129 допустимых предупреждений (идентификаторы в таблицах), Blackbox — 1 (шаблон лога), остальные — 0; якоря проставлены, build OK.
- 2026-11-21 — переведены вводная страница вики `docs/wiki/wiki.md` и `docs/wiki/guides/guides.md` (`69724e1`); `inventory.mjs` теперь учитывает общие страницы `docs/wiki` и `docs/wiki/guides`. Итог: 381/385 файлов, 62 552/62 803 строк. Остались только тонкие обёртки (`partners.mdx`, `src/pages/sponsors.mdx`) и две платы-архива HAKRCF405/HAKRCF722, где переводить нечего — только таблицы пинов и идентификаторы.
- 2026-11-21 — финальная вычитка заголовков: переведены `SITL in Gazebo`, `Betaflight Connector Standard`, `GET and SET Commands`, `Betaflight 2025.12.xx CLI Parameters`, `Pull Requests`, `Flight Controller Design` (`505ef7e`); якоря сохранены, verify и build OK.
- 2026-11-22 — финальная вычитка: полный `verify` по 385 файлам — 0 структурных ошибок, 39 предупреждений (идентификаторы, JSX, frontmatter); исправлены якорь `Defines` с подчёркиванием (обход экранирования prettier через `<!-- prettier-ignore -->`), английские фразы на страницах `Missing`, `NERO`, `MICROSCISKY`, `ANYFCM7`, `BLUEJAYF4`, подписи разделов производителей; `inventory` — 381/385 файлов, build OK.
- 2026-11-22 — remote переехал: `origin` → `git@github.com:edombek/betaflight_ru.git`, `upstream` → английский `betaflight.com`; синхронизирован upstream `b46e82b` (LICENSE.md, CLA.md, LICENSES/, CONTRIBUTION.md, README.md, pull_request_template, копирайт `Betaflight LLC`, политика конфиденциальности), build и verify OK.
- 2026-12-10 — синхронизация upstream `b46e82b..8f0edf3` (13 коммитов): новый гайд «Flight Plan and Autopilot» (575 строк), вкладка Flight Plan в приложении, заметки к выпуску 2026.12 (973 строки), полностью переписанный SITL-гайд; переименование `betaflight-configurator` → `betaflight-app` в 27 файлах; сдвиг sidebar_position релиз-нотов; ESLint 9 / Tailwind 3.4, исправления поиска, скрипт индексации поиска, изображения Flight Plan; verify — 388 файлов, 0 ошибок; build OK; inventory — 384/388 файлов.
