# QA

## Чек-лист на каждый батч

- [ ] `node tools/translate/verify.mjs <файлы>` — без ошибок
- [ ] `node tools/translate/anchors.mjs <файлы>` — якоря проставлены
- [ ] `npm run build` — успешно, нет битых ссылок/якорей
- [ ] нет брошенных английских абзацев (кроме технических названий)
- [ ] термины соответствуют `agents/GLOSSARY.md`
- [ ] `agents/STATUS.md` обновлён
- [ ] коммит и push в `origin/main`

## Что проверяет `verify.mjs`

- совпадение количества и содержимого код-блоков;
- совпадение множества инлайн-кода (команды и параметры не потеряны);
- совпадение целей ссылок и путей изображений;
- совпадение ключей frontmatter и неизменность служебных значений;
- совпадение количества заголовков и наличие явных якорей;
- отсутствие сырого `<` вне кода (MDX ломает сборку);
- эвристика на оставшийся английский текст (предупреждение).

Дополнительно глазами: заголовки без кириллицы. `verify.mjs` их не ловит, если
в заголовке мало слов. Быстрая проверка:

```bash
node -e '
const fs=require("fs"),{execSync}=require("child_process");
for (const f of execSync("git diff --name-only -- docs blog",{encoding:"utf8"}).split("\n").filter(f=>/\.mdx?$/.test(f))) {
  const lines=fs.readFileSync(f,"utf8").split("\n"); let open=null;
  lines.forEach((l,i)=>{const m=l.match(/^\s*(`{3,}|~{3,})/); if(!open&&m){open=m[1][0];return}
    if(open){if(/^\s*(`{3,}|~{3,})\s*$/.test(l)&&l.trim()[0]===open)open=null;return}
    const h=l.match(/^(#{1,6})\s+(.*)$/);
    if(h&&!/[А-Яа-яЁё]/.test(h[2])) console.log(f+":"+(i+1)+": "+l.trim());});
}'
```

Названия продуктов, вкладок приложения и команд могут оставаться английскими —
такие строки разбираются вручную.

## Результаты

| Дата       | Батч                             | verify | build | Примечание                                                                                                                                                                                                                                    |
| ---------- | -------------------------------- | ------ | ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-11-17 | инфраструктура                   | —      | OK    | базовая сборка до перевода                                                                                                                                                                                                                    |
| 2026-11-17 | UI, getting-started, blog, app   | OK     | OK    | 28 md-файлов; 2 предупреждения — идентификаторы                                                                                                                                                                                               |
| 2026-11-17 | `guides/current` (батч 1)        | OK     | OK    | 14 небольших файлов                                                                                                                                                                                                                           |
| 2026-11-17 | `guides/current` (батч 2)        | OK     | OK    | 18 файлов до ~64 строк                                                                                                                                                                                                                        |
| 2026-11-17 | `guides/current` (батч 3)        | OK     | OK    | 8 файлов 90–115 строк                                                                                                                                                                                                                         |
| 2026-11-17 | `guides/current` (батч 4)        | OK     | OK    | 6 файлов 119–133 строк                                                                                                                                                                                                                        |
| 2026-11-17 | `guides/current` (батч 5)        | OK     | OK    | 6 файлов: 3D, RunCam, Deep-Dive, OSD, Position/Dynamic Idle                                                                                                                                                                                   |
| 2026-11-17 | `guides/current` (батч 6)        | OK     | OK    | 7 файлов: Barometer, Build Options, GPS Rescue, Soft Mounting, Blackbox, Battery, Profiles                                                                                                                                                    |
| 2026-11-17 | `guides/current` (батч 7)        | OK     | OK    | 7 файлов: GPS, FPV camera control, fixed wing, Pinio, SmartAudio, freestyle, in-flight adjustments; 3 предупреждения — идентификаторы                                                                                                         |
| 2026-11-17 | `guides/current` (батч 8)        | OK     | OK    | 3 файла: servos, Failsafe, DShot RPM filtering                                                                                                                                                                                                |
| 2026-11-17 | `guides/current` (батч 9)        | OK     | OK    | 4 файла: приёмники, микшер, VTX, режимы отладки                                                                                                                                                                                               |
| 2026-11-17 | `guides/current` (батч 10)       | OK     | OK    | 12 файлов 67–91 строка: PSD, дисплей, телеметрия ESC, Launch Control, IRC Tramp, serial passthrough, армирование, MSP, SPI RX, FF 2.0                                                                                                         |
| 2026-11-18 | `guides/current` (батч 11)       | OK     | OK    | 3 крупных файла: Serial, GPS-Rescue, Magnetometer; 1 предупреждение — индентированный код `serialpassthrough`                                                                                                                                 |
| 2026-11-18 | `guides/current` (батч 12)       | OK     | OK    | `LED-Strip-Functionality`, `PID-Tuning-Guide`; 140 якорей, предупреждений нет                                                                                                                                                                 |
| 2026-11-18 | `guides/current` (батч 13)       | OK     | OK    | `Cli` — полный справочник переменных CLI; таблицы переведены, имена и значения не тронуты                                                                                                                                                     |
| 2026-11-18 | `guides/current` (батч 14)       | OK     | OK    | `Community-Presets` (40 якорей), `Betaflight-2025.12-CLI-commands`; проза переведена, CLI-дампы не тронуты                                                                                                                                    |
| 2026-11-18 | `guides/current` (батч 15)       | OK     | OK    | `FAQ` (132 якоря, 1729 строк); 1 предупреждение — комментарий внутри кода                                                                                                                                                                     |
| 2026-11-18 | `wiki/release` (батч 16)         | OK     | OK    | 8 release notes (3.5–2026.6); предупреждения только по спискам имён участников                                                                                                                                                                |
| 2026-11-18 | `wiki/release/older` (батч 17)   | OK     | OK    | 3.0, 3.1, 3.2, 3.4; 268 якорей; 1 предупреждение — список значений протоколов моторов                                                                                                                                                         |
| 2026-11-18 | `wiki/tuning` (батч 18)          | OK     | OK    | 6 файлов: 3.4, 3.5, 4.0, 4.1, 4.2, 4.3; код-блоки вставлены байт-в-байт; предупреждений нет                                                                                                                                                   |
| 2026-11-18 | `wiki/guides/archive` (батч 19)  | OK     | OK    | 16 малых страниц: спец. прошивки, Spektrum, failsafe, unified targets                                                                                                                                                                         |
| 2026-11-18 | `wiki/guides/archive` (батч 20)  | OK     | OK    | `DSHOT-ESC-Protocol-3-1` (11 код-блоков байт-в-байт), `Gyro-And-Dterm-Filtering-Recommendations-3-1` (1 предупреждение — схема пути сигнала)                                                                                                  |
| 2026-11-18 | `wiki/guides/archive` (батч 21)  | OK     | OK    | `Betaflight-4.0-CLI-commands`, `Betaflight-4.5-CLI-commands`; CLI-дампы и параметры не тронуты                                                                                                                                                |
| 2026-11-18 | `wiki/boards/current`            | OK     | OK    | актуальные платы; названия плат, таргетов и пинов не тронуты                                                                                                                                                                                  |
| 2026-11-18 | `wiki/boards/legacy`             | OK     | OK    | устаревшие платы; статусы и идентификаторы сохранены                                                                                                                                                                                          |
| 2026-11-18 | `wiki/boards/archive` (3 батча)  | OK     | OK    | малые, средние и оставшиеся страницы; 149/151 файлов, 2 старых платы ниже порога `inventory`                                                                                                                                                  |
| 2026-11-19 | `development` (батчи 1–7)        | OK     | OK    | малые страницы, конфигурация, сборка/отладка, API/OSD/Docker, Parameter Groups, MDX-справочник, стиль кодирования и стандарт разъёмов                                                                                                         |
| 2026-11-20 | `development` + `sponsors`       | OK     | OK    | MSP (129 предупреждений — идентификаторы в таблицах), Blackbox (1 — шаблон лога), DShot, Git, Defines, Gazebo, гайдлайны производителей, спонсоры                                                                                             |
| 2026-11-21 | общие страницы вики и заголовки  | OK     | OK    | `wiki.md`, `guides.md`; переведены оставшиеся английские заголовки разделов; `inventory` — 381/385 файлов                                                                                                                                     |
| 2026-11-22 | финальная вычитка                | OK     | OK    | полный прогон `verify` по 385 файлам: 0 структурных ошибок, 39 предупреждений (идентификаторы, JSX, frontmatter); исправлены якорь `Defines`, забытые английские фразы и подписи на страницах плат                                            |
| 2026-11-22 | синхронизация upstream `b46e82b` | OK     | OK    | юридические файлы (`LICENSE.md`, `CLA.md`, `LICENSES/`, `pull_request_template`), README/CONTRIBUTION, копирайт `Betaflight LLC` в конфиге и `i18n/ru/.../footer.json`, политика конфиденциальности; build и verify OK                        |
| 2026-12-10 | синхронизация upstream `8f0edf3` | OK     | OK    | 13 коммитов: новые страницы Flight Plan (гайд, вкладка, release notes 2026.12), переписанный SITL-гайд, переименование configurator→app в 27 файлах, ESLint 9/Tailwind 3.4, поиск; anchors 148 якорей, verify 388 файлов — 0 ошибок, build OK |
