import { access, readdir, readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';

const DIST = 'dist';
/** 与 astro.config.mjs 的 base 对齐：子路径部署时链接带前缀，但产物目录不带。 */
const BASE = (process.env.BASE_PATH || '/').replace(/\/$/, '');

function stripBase(pathname) {
  if (!BASE) return pathname;
  if (pathname === BASE) return '/';
  if (pathname.startsWith(`${BASE}/`)) return pathname.slice(BASE.length);
  return pathname;
}
const ORIGIN = 'https://internal.invalid';

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      files.push(full);
    }
  }
  return files;
}

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

function candidatesFor(pathname) {
  if (pathname.endsWith('/')) {
    return [join(DIST, pathname, 'index.html')];
  }
  if (extname(pathname)) {
    return [join(DIST, pathname)];
  }
  return [join(DIST, pathname, 'index.html'), join(DIST, `${pathname}.html`)];
}

const htmlFiles = await walk(DIST);
const missing = [];

for (const source of htmlFiles) {
  const html = await readFile(source, 'utf8');
  const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);

  for (const href of hrefs) {
    if (
      !href ||
      href.startsWith('#') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      href.startsWith('javascript:')
    ) {
      continue;
    }

    let url;
    try {
      url = new URL(href, ORIGIN);
    } catch {
      continue;
    }
    if (url.origin !== ORIGIN) continue;

    const pathname = stripBase(decodeURIComponent(url.pathname));
    const candidates = candidatesFor(pathname);
    let found = false;
    for (const candidate of candidates) {
      if (await exists(candidate)) {
        found = true;
        break;
      }
    }

    if (!found) {
      missing.push({ source, target: href, candidates });
    }
  }
}

if (missing.length > 0) {
  console.error(`Found ${missing.length} broken internal link(s):`);
  for (const item of missing) {
    console.error(`  ${item.source} -> ${item.target}`);
    console.error(`    expected one of: ${item.candidates.join(', ')}`);
  }
  process.exit(1);
}

console.log(`Checked ${htmlFiles.length} HTML file(s); no broken internal links.`);
