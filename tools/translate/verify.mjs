#!/usr/bin/env node
/**
 * Структурная проверка перевода относительно английского оригинала.
 *
 * Использование:
 *   node tools/translate/verify.mjs docs/wiki/foo.md docs/wiki/bar.md
 *   TRANSLATE_BASE=upstream/master node tools/translate/verify.mjs <files>
 *
 * Проверяет:
 *  - совпадение код-блоков (количество и содержимое);
 *  - совпадение инлайн-кода (множество);
 *  - совпадение целей ссылок и путей изображений;
 *  - совпадение ключей frontmatter и неизменность служебных значений;
 *  - совпадение количества заголовков и наличие исходных якорей;
 *  - предупреждения об оставшемся английском тексте.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import GithubSlugger from 'github-slugger';

const BASE = process.env.TRANSLATE_BASE || 'upstream/master';
const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Укажите файлы: node tools/translate/verify.mjs <files...>');
  process.exit(2);
}

const errors = [];
const warnings = [];

function rel(p) {
  return path.relative(process.cwd(), path.resolve(p)).split(path.sep).join('/');
}

function gitShow(file) {
  try {
    // upstream местами хранит файлы с CRLF — сравниваем в нормализованном виде
    return execFileSync('git', ['show', `${BASE}:${file}`], { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 }).replace(/\r\n/g, '\n');
  } catch {
    return null;
  }
}

function sourceOf(original, translated) {
  if (original !== null) return { text: original, origin: BASE };
  return { text: translated, origin: 'translated (нет в базовой ревизии)' };
}

function scanFences(text) {
  const lines = text.split('\n');
  const fences = [];
  let open = null;
  for (const line of lines) {
    const m = line.match(/^\s*(`{3,}|~{3,})(.*)$/);
    if (!open && m) {
      open = { char: m[1][0], len: m[1].length, info: m[2].trim(), body: [] };
      continue;
    }
    if (open) {
      const close = line.match(/^\s*(`{3,}|~{3,})\s*$/);
      if (close && close[1][0] === open.char && close[1].length >= open.len) {
        fences.push({ info: open.info, body: open.body.join('\n') });
        open = null;
      } else {
        open.body.push(line);
      }
    }
  }
  if (open) fences.push({ info: open.info, body: open.body.join('\n') });
  return { fences, lines };
}

const INDENTED = /^(?: {4,}|\t)/;
const HTML_START = /^ {0,3}<(?:[A-Za-z][\w-]*|!--|\?|!\[CDATA\[|\/)/;

function isFenceOnly(line) {
  return /^\s*(`{3,}|~{3,})\s*$/.test(line);
}

/**
 * Indented-блок может начаться только после пустой строки, закрывающего
 * фенса или в начале документа: иначе 4 пробела — это продолжение
 * абзаца/пункта списка, а не код.
 */
function canStartIndented(lines, i) {
  if (i === 0) return true;
  const prev = lines[i - 1];
  return !prev.trim() || isFenceOnly(prev);
}

function stripFences(text) {
  const { lines } = scanFences(text);
  const out = [];
  let open = null;
  for (const line of lines) {
    const m = line.match(/^\s*(`{3,}|~{3,})(.*)$/);
    if (!open && m) {
      open = m[1][0];
      continue;
    }
    if (open) {
      const close = line.match(/^\s*(`{3,}|~{3,})\s*$/);
      if (close && close[1][0] === open) open = null;
      continue;
    }
    out.push(line);
  }
  return out.join('\n');
}

/**
 * Дополнительно к фенсам убирает indented-код и HTML-блоки: внутри них
 * сырой '<' безопасен и не ломает MDX.
 */
function stripCodeForMdx(text) {
  const lines = text.split('\n');
  const out = lines.map(() => '');
  let open = null;
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const fence = line.match(/^\s*(`{3,}|~{3,})(.*)$/);
    if (!open && fence) {
      open = fence[1][0];
      i++;
      continue;
    }
    if (open) {
      const close = line.match(/^\s*(`{3,}|~{3,})\s*$/);
      if (close && close[1][0] === open) open = null;
      i++;
      continue;
    }
    if (INDENTED.test(line) && line.trim() && canStartIndented(lines, i)) {
      while (i < lines.length) {
        const l = lines[i];
        if (INDENTED.test(l)) {
          i++;
          continue;
        }
        if (!l.trim()) {
          let j = i;
          while (j < lines.length && !lines[j].trim()) j++;
          if (j < lines.length && INDENTED.test(lines[j])) {
            i++;
            continue;
          }
        }
        break;
      }
      continue;
    }
    if (HTML_START.test(line)) {
      while (i < lines.length && lines[i].trim()) i++;
      continue;
    }
    out[i] = line;
    i++;
  }
  return out.join('\n');
}

function matchAll(re, text) {
  return [...text.matchAll(re)].map((m) => m[1]);
}

function multiset(list) {
  const map = new Map();
  for (const item of list) map.set(item, (map.get(item) || 0) + 1);
  return map;
}

function sameMultiset(a, b) {
  if (a.size !== b.size) return false;
  for (const [k, v] of a) if (b.get(k) !== v) return false;
  return true;
}

function diffMultiset(a, b) {
  const res = [];
  const keys = new Set([...a.keys(), ...b.keys()]);
  for (const k of keys) {
    const av = a.get(k) || 0;
    const bv = b.get(k) || 0;
    if (av !== bv) res.push(`${JSON.stringify(k)}: было ${av}, стало ${bv}`);
  }
  return res.slice(0, 10);
}

function parseFrontmatter(text) {
  const lines = text.split('\n');
  if (lines[0]?.trim() !== '---') return { keys: [], blocks: new Map() };
  const blocks = new Map();
  let key = null;
  let buf = [];
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (line.trim() === '---') break;
    const m = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (m) {
      if (key) blocks.set(key, buf.join('\n'));
      key = m[1];
      buf = [line];
    } else if (key) {
      buf.push(line);
    }
  }
  if (key) blocks.set(key, buf.join('\n'));
  return { keys: [...blocks.keys()], blocks };
}

const PROTECTED = new Set([
  'slug', 'id', 'sidebar_position', 'sidebar_class_name', 'sidebar_custom_props',
  'tags', 'authors', 'date', 'draft', 'unlisted', 'hide_table_of_contents',
  'pagination_next', 'pagination_prev', 'displayed_sidebar', 'parse_number_prefixes',
]);

function plainHeading(text) {
  return text
    .replace(/\s*\{#[^}]+\}\s*$/, '')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/`+/g, '')
    .replace(/\*\*|__|\*/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function headings(text) {
  const lines = scanFences(text).lines;
  const result = [];
  let open = null;
  for (const line of lines) {
    const fence = line.match(/^\s*(`{3,}|~{3,})(.*)$/);
    if (!open && fence) {
      open = fence[1][0];
      continue;
    }
    if (open) {
      const close = line.match(/^\s*(`{3,}|~{3,})\s*$/);
      if (close && close[1][0] === open) open = null;
      continue;
    }
    const m = line.match(/^(#{1,6})\s+(.*)$/);
    if (m) {
      const explicit = m[2].match(/\s*\{#([^}]+)\}\s*$/);
      result.push({
        level: m[1].length,
        text: m[2].replace(/\s*\{#[^}]+\}\s*$/, ''),
        id: explicit ? explicit[1] : null,
      });
    }
  }
  return result;
}

function englishLeftovers(text) {
  const body = stripFences(text);
  const lines = body.split('\n').filter((l) => l.trim() && !l.trim().startsWith('---'));
  const found = [];
  for (const line of lines) {
    const cyrillic = (line.match(/[А-Яа-яЁё]/g) || []).length;
    if (cyrillic > 0) continue;
    if (/^#{1,6}\s/.test(line) && !/[A-Za-z]{4,}\s+[A-Za-z]{4,}/.test(line)) continue;
    const cleaned = line
      .replace(/`[^`]*`/g, ' ')
      .replace(/https?:\/\/\S+/g, ' ')
      .replace(/\[[^\]]*\]\([^)]*\)/g, ' ')
      .replace(/[|>*_#-]/g, ' ');
    const words = cleaned.match(/[A-Za-z][A-Za-z'-]{2,}/g) || [];
    if (words.length >= 8) found.push(line.trim().slice(0, 160));
  }
  return found;
}

for (const file of args) {
  const target = rel(file);
  if (!fs.existsSync(file)) {
    errors.push(`${target}: файл не существует`);
    continue;
  }
  const translated = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const original = gitShow(target);
  const src = sourceOf(original, translated);

  if (original === null) {
    warnings.push(`${target}: нет в ${BASE} — проверка структуры пропущена`);
    continue;
  }
  if (original === translated) {
    warnings.push(`${target}: файл не изменён относительно ${BASE}`);
  }

  const fileErrors = [];

  // Код-блоки
  const aFences = scanFences(original).fences;
  const bFences = scanFences(translated).fences;
  if (aFences.length !== bFences.length) {
    fileErrors.push(`код-блоков: было ${aFences.length}, стало ${bFences.length}`);
  } else {
    aFences.forEach((f, i) => {
      if (f.info !== bFences[i].info) {
        fileErrors.push(`код-блок #${i + 1}: язык "${f.info}" -> "${bFences[i].info}"`);
      }
      if (f.body !== bFences[i].body) {
        fileErrors.push(`код-блок #${i + 1}: изменилось содержимое`);
      }
    });
  }

  // Инлайн-код
  const aInline = multiset(matchAll(/`([^`\n]+)`/g, stripFences(original)));
  const bInline = multiset(matchAll(/`([^`\n]+)`/g, stripFences(translated)));
  if (!sameMultiset(aInline, bInline)) {
    fileErrors.push(`инлайн-код: ${diffMultiset(aInline, bInline).join('; ')}`);
  }

  // Ссылки
  const aLinks = multiset(matchAll(/(?<!!)\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g, stripFences(original)));
  const bLinks = multiset(matchAll(/(?<!!)\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g, stripFences(translated)));
  if (!sameMultiset(aLinks, bLinks)) {
    fileErrors.push(`ссылки: ${diffMultiset(aLinks, bLinks).join('; ')}`);
  }

  // Изображения
  const aImgs = multiset(matchAll(/!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g, stripFences(original)));
  const bImgs = multiset(matchAll(/!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g, stripFences(translated)));
  if (!sameMultiset(aImgs, bImgs)) {
    fileErrors.push(`изображения: ${diffMultiset(aImgs, bImgs).join('; ')}`);
  }

  // Frontmatter
  const aFm = parseFrontmatter(original);
  const bFm = parseFrontmatter(translated);
  const aKeys = [...aFm.keys].sort();
  const bKeys = [...bFm.keys].sort();
  if (aKeys.join(',') !== bKeys.join(',')) {
    fileErrors.push(`frontmatter: ключи ${aKeys.join(',')} -> ${bKeys.join(',')}`);
  }
  // prettier приводит кавычки в YAML к одинарным — сравниваем служебные
  // значения без учёта стиля кавычек (одинарные и двойные эквивалентны).
  const canonFm = (v) => (v == null ? null : v.replace(/'([^'\n]*)'/g, '"$1"'));
  for (const key of PROTECTED) {
    const av = aFm.blocks.get(key);
    const bv = bFm.blocks.get(key);
    if (canonFm(av) !== canonFm(bv)) {
      fileErrors.push(`frontmatter: служебное поле "${key}" изменено`);
    }
  }

  // MDX-безопасность: сырой '<' вне кода ломает сборку
  const mdxSafe = stripCodeForMdx(translated)
    .replace(/`[^`\n]*`/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$[^$\n]*\$/g, ' ')
    .split('\n');
  mdxSafe.forEach((line, i) => {
    // '\<' — валидное экранирование в MDX, не считаем сырым символом
    if (/<(?![A-Za-z/!?])/.test(line.replace(/\\</g, ' '))) {
      fileErrors.push(`MDX: сырой '<' в строке ${i + 1} — используйте &lt; или переформулируйте`);
    }
  });

  // Заголовки и якоря
  const aH = headings(original);
  const bH = headings(translated);
  if (aH.length !== bH.length) {
    fileErrors.push(`заголовков: было ${aH.length}, стало ${bH.length}`);
  } else {
    const slugger = new GithubSlugger();
    aH.forEach((h, i) => {
      const slug = slugger.slug(plainHeading(h.text));
      // в оригинале может быть явный якорь — он имеет приоритет
      const expected = h.id || slug;
      if (bH[i].id !== expected) {
        fileErrors.push(
          `якорь заголовка #${i + 1} "${bH[i].text.slice(0, 60)}": ожидался "{#${expected}}", получен ${bH[i].id ? `"{#${bH[i].id}}"` : 'отсутствует'}`,
        );
      }
    });
  }

  if (fileErrors.length) {
    errors.push({ file: target, fileErrors });
  }

  const leftovers = englishLeftovers(translated);
  if (leftovers.length) {
    warnings.push({ file: target, leftovers });
  }
}

for (const e of errors) {
  if (typeof e === 'string') {
    console.error(`\n✗ ${e}`);
    continue;
  }
  console.error(`\n✗ ${e.file}`);
  for (const msg of e.fileErrors) console.error(`   - ${msg}`);
}
for (const w of warnings) {
  if (typeof w.file === 'string' && w.leftovers) {
    console.warn(`\n! ${w.file}: возможен непереведённый текст (${w.leftovers.length} строк)`);
    for (const l of w.leftovers.slice(0, 5)) console.warn(`   · ${l}`);
  } else {
    console.warn(`! ${w}`);
  }
}

const fileCount = args.length;
if (errors.length) {
  console.error(`\nПроверено ${fileCount} файл(ов): ошибок ${errors.length}, предупреждений ${warnings.length}`);
  process.exit(1);
}
console.log(`\n✓ Проверено ${fileCount} файл(ов): структурных ошибок нет, предупреждений ${warnings.length}`);
