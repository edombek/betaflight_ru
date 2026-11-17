#!/usr/bin/env node
/**
 * Печатает следующий батч непереведённых файлов для указанной фазы.
 *
 * Использование:
 *   node tools/translate/next-batch.mjs --phase wiki/guides/current [--lines 1000] [--max-files 8]
 *   node tools/translate/next-batch.mjs --list-phases
 *
 * Вывод: список путей по одному в строке, затем строка "TOTAL: N файлов, M строк".
 * Удобно передавать субагенту как готовый список файлов.
 */
import fs from 'node:fs';
import path from 'node:path';

const PHASES = {
  'wiki/getting-started': 'docs/wiki/getting-started',
  'wiki/app': 'docs/wiki/app',
  'wiki/guides/current': 'docs/wiki/guides/current',
  'wiki/tuning': 'docs/wiki/tuning',
  'wiki/release': 'docs/wiki/release',
  'wiki/guides/archive': 'docs/wiki/guides/archive',
  'wiki/boards': 'docs/wiki/boards',
  development: 'docs/development',
  sponsors: 'docs/sponsors',
  blog: 'blog',
  'src/pages': 'src/pages',
};

const argv = process.argv.slice(2);
if (argv.includes('--list-phases')) {
  for (const p of Object.keys(PHASES)) console.log(p);
  process.exit(0);
}

function arg(name, def) {
  const i = argv.indexOf(`--${name}`);
  return i >= 0 ? argv[i + 1] : def;
}

const phase = arg('phase');
if (!phase || !PHASES[phase]) {
  console.error(`Укажите --phase из списка: ${Object.keys(PHASES).join(', ')}`);
  process.exit(2);
}
const budget = Number(arg('lines', 1000));
const maxFiles = Number(arg('max-files', 10));

function walk(dir) {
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
  if (!letters.length) return 0;
  return letters.filter((l) => /[А-Яа-яЁё]/.test(l)).length / letters.length;
}

const pending = walk(PHASES[phase])
  .map((file) => ({ file, lines: fs.readFileSync(file, 'utf8').split('\n').length }))
  .filter(({ file }) => cyrillicRatio(fs.readFileSync(file, 'utf8')) <= 0.15)
  .sort((a, b) => a.lines - b.lines || a.file.localeCompare(b.file));

const batch = [];
let lines = 0;
for (const item of pending) {
  if (batch.length >= maxFiles) break;
  if (batch.length > 0 && lines + item.lines > budget) continue;
  batch.push(item);
  lines += item.lines;
  if (lines >= budget) break;
}

for (const item of batch) console.log(item.file);
console.log(`TOTAL: ${batch.length} файл(ов), ${lines} строк(и); осталось ${pending.length} файл(ов) в фазе`);
