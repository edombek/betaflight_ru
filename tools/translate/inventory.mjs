#!/usr/bin/env node
/**
 * Прогресс перевода по фазам.
 *
 * Использование:
 *   node tools/translate/inventory.mjs
 *   node tools/translate/inventory.mjs --files   # список неготовых файлов
 */
import fs from 'node:fs';
import path from 'node:path';

const PHASES = [
  ['wiki (общие страницы)', 'docs/wiki', { shallow: true }],
  ['wiki/guides (общие)', 'docs/wiki/guides', { shallow: true }],
  ['wiki/getting-started', 'docs/wiki/getting-started'],
  ['wiki/app', 'docs/wiki/app'],
  ['wiki/guides/current', 'docs/wiki/guides/current'],
  ['wiki/tuning', 'docs/wiki/tuning'],
  ['wiki/release', 'docs/wiki/release'],
  ['wiki/guides/archive', 'docs/wiki/guides/archive'],
  ['wiki/boards', 'docs/wiki/boards'],
  ['development', 'docs/development'],
  ['sponsors', 'docs/sponsors'],
  ['blog', 'blog'],
  ['src/pages', 'src/pages'],
];

const showFiles = process.argv.includes('--files');

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) out.push(full);
  }
  return out;
}

function cyrillicRatio(text) {
  const visible = text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`\n]*`/g, ' ')
    .replace(/^---[\s\S]*?---/m, ' ');
  const letters = visible.match(/\p{L}/gu) || [];
  if (letters.length === 0) return 0;
  const cyr = letters.filter((l) => /[А-Яа-яЁё]/.test(l)).length;
  return cyr / letters.length;
}

let totalFiles = 0;
let totalLines = 0;
let translatedFiles = 0;
let translatedLines = 0;
const pending = [];

console.log('| Фаза | Файлов | Строк | Переведено | % |');
console.log('| --- | ---: | ---: | ---: | ---: |');

for (const [name, dir, options] of PHASES) {
  const files = options?.shallow
    ? fs
        .readdirSync(dir, { withFileTypes: true })
        .filter((e) => e.isFile() && /\.mdx?$/.test(e.name))
        .map((e) => path.join(dir, e.name))
    : walk(dir);
  let lines = 0;
  let done = 0;
  let doneLines = 0;
  for (const f of files) {
    const text = fs.readFileSync(f, 'utf8');
    const n = text.split('\n').length;
    lines += n;
    if (cyrillicRatio(text) > 0.15) {
      done++;
      doneLines += n;
    } else {
      pending.push({ file: f, lines: n });
    }
  }
  totalFiles += files.length;
  totalLines += lines;
  translatedFiles += done;
  translatedLines += doneLines;
  const pct = files.length ? ((done / files.length) * 100).toFixed(0) : '—';
  console.log(`| ${name} | ${files.length} | ${lines} | ${done} | ${pct}% |`);
}

console.log(`| **Итого** | **${totalFiles}** | **${totalLines}** | **${translatedFiles}** | **${((translatedFiles / totalFiles) * 100).toFixed(0)}%** |`);
console.log('');
console.log(`Строк переведено: ${translatedLines} / ${totalLines} (${((translatedLines / totalLines) * 100).toFixed(0)}%)`);

if (showFiles) {
  pending.sort((a, b) => a.file.localeCompare(b.file));
  console.log('\nНе переведено:');
  for (const p of pending) console.log(`  ${p.file} (${p.lines} стр.)`);
}
