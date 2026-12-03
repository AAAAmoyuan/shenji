import { chromium, webkit } from 'playwright-core';

const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:4322';
const BROWSER = process.env.BROWSER ?? 'chrome';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const checks = [];
function check(name, condition, detail = '') {
  checks.push({ name, ok: Boolean(condition), detail });
  if (!condition) {
    console.error(`FAIL: ${name}${detail ? ` (${detail})` : ''}`);
  } else {
    console.log(`PASS: ${name}`);
  }
}

const launchOptions =
  BROWSER === 'edge'
    ? { channel: 'msedge', headless: true }
    : BROWSER === 'webkit'
      ? { headless: true }
      : { executablePath: CHROME, headless: true };
const engine = BROWSER === 'webkit' ? webkit : chromium;
const browser = await engine.launch(launchOptions);

const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
const consoleErrors = [];
page.on('console', (message) => {
  if (message.type() === 'error') consoleErrors.push(message.text());
});
page.on('pageerror', (error) => consoleErrors.push(String(error)));

await page.goto(`${BASE}/products/`, { waitUntil: 'networkidle' });

check('products page has exactly one h1', (await page.locator('h1').count()) === 1);
check(
  'h1 is BASS 产品系列',
  (await page.locator('h1').textContent())?.trim() === 'BASS 产品系列',
);
check(
  'nav label is Bass产品',
  (await page
    .locator('nav[aria-label="主导航"] [aria-current="page"]')
    .first()
    .textContent()) === 'Bass产品',
);
check('page title mentions Bass产品', (await page.title()).includes('Bass产品'));

check(
  'hero eyebrow is exact',
  (await page.locator('.series-hero__eyebrow').textContent())?.trim() ===
    'BASS PRODUCT SERIES',
);
check(
  'hero description has two lines',
  (await page.locator('.series-hero__description span').count()) === 2,
);
check(
  'hero has decorative blue line',
  (await page.locator('.series-hero__line').count()) === 1,
);
check(
  'hero has no CTA links',
  (await page.locator('.series-hero a').count()) === 0,
);

const codes = await page
  .locator('.series-row__code')
  .evaluateAll((elements) => elements.map((el) => el.textContent?.trim()));
check('three series rows in order', JSON.stringify(codes) === JSON.stringify(['C-BASS', 'V-BASS', 'T-BASS']));
check('application scenario cards are removed', (await page.locator('.series-card').count()) === 0);
check(
  'applications heading no longer rendered',
  (await page.locator('.series-row').first().textContent())?.includes('典型应用场景') === false,
);

const materials = await page.locator('.series-row').evaluateAll((rows) =>
  rows.map((row) => ({
    hasImage: Boolean(row.querySelector('.series-row__material img')),
    placeholders: row.querySelectorAll('.series-row__material [data-placeholder-key]').length,
    caption: row.querySelector('.series-row__material figcaption')?.textContent?.trim() ?? '',
  })),
);
check(
  'each series shows a real material image',
  materials.length === 3 && materials.every((item) => item.hasImage && item.placeholders === 0),
  JSON.stringify(materials),
);
check(
  'material captions keep series order',
  JSON.stringify(materials.map((item) => item.caption)) ===
    JSON.stringify(['C-BASS 球形碳球', 'V-BASS 球形碳球', 'T-BASS 薄片材料']),
  JSON.stringify(materials.map((item) => item.caption)),
);

const pendingHrefs = await page
  .locator('a[aria-disabled="true"], a[data-pending-link]')
  .count();
check('no disabled links expose a fabricated href', pendingHrefs === 0);
check(
  'detail links point to their product pages',
  JSON.stringify(
    await page
      .locator('.series-row__detail a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href'))),
  ) ===
    JSON.stringify([
      '/products/acoustic-microspheres/c-series/',
      '/products/acoustic-microspheres/v1/',
      '/products/acoustic-microspheres/t1/',
    ]),
);

check('custom footer rendered once', (await page.locator('.series-footer').count()) === 1);
check('page has a single footer element', (await page.locator('footer').count()) === 1);
check(
  'site footer is flush on this page',
  (await page.locator('footer.site-footer--flush').count()) === 1,
);
check(
  'footer brand uses authoritative name',
  (await page.locator('.series-footer__brand-name').textContent())?.includes(
    '深圳声玑科技有限公司',
  ) === true,
);
check(
  'footer does not use SEJITEK',
  !(await page.locator('footer').textContent())?.includes('SEJITEK'),
);
check(
  'footer has five navigation links',
  (await page.locator('footer nav[aria-label="页脚导航"] a').count()) === 5,
);
check(
  'footer copyright uses 2026',
  (await page.locator('.series-footer__copyright').textContent())?.includes('© 2026') ===
    true,
);
check(
  'footer utilities are pending controls',
  (await page.locator('.series-footer__utilities .series-footer__icon[disabled]').count()) === 1 &&
    (await page.locator('.series-footer__lang').count()) === 2,
);

for (const [width, height, label, sideBySide] of [
  [390, 844, 'mobile', false],
  [768, 1024, 'tablet', true],
  [1440, 900, 'desktop', true],
]) {
  await page.setViewportSize({ width, height });
  await page.waitForTimeout(150);
  const layout = await page.evaluate(() => {
    const rows = [...document.querySelectorAll('.series-row')];
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      figures: document.querySelectorAll('.series-row__material img').length,
      beside: rows.every((row) => {
        const left = row.querySelector('.series-row__left')?.getBoundingClientRect();
        const figure = row.querySelector('.series-row__material')?.getBoundingClientRect();
        if (!left || !figure) return false;
        return figure.left > left.right - 1;
      }),
      stacked: rows.every((row) => {
        const left = row.querySelector('.series-row__left')?.getBoundingClientRect();
        const figure = row.querySelector('.series-row__material')?.getBoundingClientRect();
        if (!left || !figure) return false;
        return figure.top >= left.bottom - 1;
      }),
    };
  });
  check(
    `${label} has no horizontal overflow`,
    layout.scrollWidth <= layout.innerWidth,
    `${layout.scrollWidth} > ${layout.innerWidth}`,
  );
  check(`${label} keeps three material figures`, layout.figures === 3);
  check(
    `${label} layout keeps copy and material apart`,
    sideBySide ? layout.beside : layout.stacked,
    `width=${width}`,
  );
}

await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(`${BASE}/products/`, { waitUntil: 'networkidle' });
check('no console errors', consoleErrors.length === 0, consoleErrors.join(' | '));
await context.close();

const noJsContext = await browser.newContext({
  javaScriptEnabled: false,
  viewport: { width: 1280, height: 900 },
});
const noJsPage = await noJsContext.newPage();
await noJsPage.goto(`${BASE}/products/`, { waitUntil: 'networkidle' });
check(
  'no-JS keeps all three rows',
  (await noJsPage.locator('.series-row').count()) === 3,
);
check(
  'no-JS keeps three material figures',
  (await noJsPage.locator('.series-row__material img').count()) === 3,
);
check(
  'no-JS keeps the custom footer',
  (await noJsPage.locator('.series-footer').count()) === 1,
);
await noJsContext.close();

await browser.close();

const failed = checks.filter((item) => !item.ok);
console.log(`\n${checks.length - failed.length}/${checks.length} checks passed.`);
if (failed.length > 0) {
  process.exit(1);
}
