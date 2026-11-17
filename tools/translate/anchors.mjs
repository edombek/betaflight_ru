#!/usr/bin/env node
/**
 * Проставляет переведённым заголовкам исходные якоря Docusaurus:
 *
 *   ## Настройка PID {#PID-Tuning}
 *
 * Якорь вычисляется по английскому оригиналу из git, поэтому внутренние ссылки
 * с #anchor продолжают работать. Запускать до verify.mjs.
 *
 * Использование:
 *   node tools/translate/anchors.mjs docs/wiki/foo.md ...
 *   TRANSLATE_BASE=upstream/master node tools/translate/anchors.mjs <files>
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import GithubSlugger from 'github-slugger';

const BASE = process.env.TRANSLATE_BASE || 'upstream/master';
const args = process.argv.slice(2);

if (args.length === 0) {
  console.error('Укажите файлы: node tools/translate/anchors.mjs <files...>');
  process.exit(2);
}

function gitShow(file) {
  try {
    return execFileSync('git', ['show', `${BASE}:${file}`], { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 });
  } catch {
    return null;
  }
}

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

/** Возвращает индексы строк-заголовков вне код-блоков. */
function headingLines(lines) {
  const result = [];
  let open = null;
  for (let i = 0; i < lines.length; i++) {
    const fence = lines[i].match(/^\s*(`{3,}|~{3,})(.*)$/);
    if (!open && fence) {
      open = fence[1][0];
      continue;
    }
    if (open) {
      const close = lines[i].match(/^\s*(`{3,}|~{3,})\s*$/);
      if (close && close[1][0] === open) open = null;
      continue;
    }
    if (/^#{1,6}\s+/.test(lines[i])) result.push(i);
  }
  return result;
}

let failed = false;

for (const file of args) {
  const rel = path.relative(process.cwd(), path.resolve(file)).split(path.sep).join('/');
  if (!fs.existsSync(file)) {
    console.error(`✗ ${rel}: файл не существует`);
    failed = true;
    continue;
  }
  const original = gitShow(rel);
  if (original === null) {
    console.log(`- ${rel}: нет в ${BASE}, якоря не проставляются`);
    continue;
  }

  const originalLines = original.split('\n');
  const originalHeadingIdx = headingLines(originalLines);
  const slugger = new GithubSlugger();
  const expected = originalHeadingIdx.map((i) => {
    const m = originalLines[i].match(/^#{1,6}\s+(.*)$/);
    const raw = m[1];
    // явный якорь в оригинале имеет приоритет над вычисленным слагом
    const explicit = raw.match(/\s*\{#([^}]+)\}\s*$/);
    const slug = slugger.slug(plainHeading(raw));
    return explicit ? explicit[1] : slug;
  });

  const text = fs.readFileSync(file, 'utf8');
  const lines = text.split('\n');
  const idx = headingLines(lines);

  if (idx.length !== expected.length) {
    console.error(`✗ ${rel}: заголовков ${idx.length}, в оригинале ${expected.length} — выровняйте структуру`);
    failed = true;
    continue;
  }

  let changed = 0;
  const problems = [];
  idx.forEach((lineIdx, n) => {
    const line = lines[lineIdx];
    const m = line.match(/^(#{1,6}\s+)(.*?)(\s*\{#([^}]+)\})?\s*$/);
    if (!m) return;
    const prefix = m[1];
    let heading = m[2];
    const existing = m[4] || null;
    if (existing) {
      if (existing !== expected[n]) {
        problems.push(`строка ${lineIdx + 1}: якорь "{#${existing}}" вместо ожидаемого "{#${expected[n]}}"`);
      }
      return;
    }
    heading = heading.replace(/\s+$/, '');
    lines[lineIdx] = `${prefix}${heading} {#${expected[n]}}`;
    changed++;
  });

  if (problems.length) {
    problems.forEach((p) => console.error(`✗ ${rel}: ${p}`));
    failed = true;
    continue;
  }

  if (changed) {
    fs.writeFileSync(file, lines.join('\n'), 'utf8');
  }
  console.log(`✓ ${rel}: якорей добавлено ${changed}`);
}

if (failed) process.exit(1);
