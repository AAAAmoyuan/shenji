/**
 * 校验子路径部署产物的 base 前缀是否完整。
 *
 * 用法：BASE_PATH=/shenji/ node scripts/verify-base-prefix.mjs
 * 前提：dist 已用同一个 BASE_PATH 构建。
 */
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const DIST = 'dist';
const BASE = (process.env.BASE_PATH || '/').replace(/\/$/, '');

if (!BASE) {
  console.log('BASE_PATH 为空（根路径部署），无需校验前缀。');
  process.exit(0);
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

const files = await walk(DIST);
const problems = [];

for (const file of files) {
  const html = await readFile(file, 'utf8');
  const urls = [
    ...html.matchAll(/\s(?:href|src)="([^"]+)"/g),
    ...html.matchAll(/srcset="([^"]+)"/g),
  ].map((match) => match[1]);

  for (const value of urls) {
    // srcset 一格里含多个「url 宽度」
    const candidates = value.includes(',') ? value.split(',').map((part) => part.trim().split(/\s+/)[0]) : [value];
    for (const url of candidates) {
      if (!url || !url.startsWith('/')) continue;
      if (url.startsWith('//')) continue;
      if (url === `${BASE}/` || url === BASE) continue;
      if (!url.startsWith(`${BASE}/`)) {
        problems.push({ file, url });
      }
    }
  }
}

if (problems.length > 0) {
  console.error(`发现 ${problems.length} 处未加 ${BASE} 前缀的站内路径：`);
  for (const item of problems.slice(0, 20)) {
    console.error(`  ${item.file} -> ${item.url}`);
  }
  process.exit(1);
}

console.log(`Checked ${files.length} HTML file(s); all internal paths carry "${BASE}/".`);
