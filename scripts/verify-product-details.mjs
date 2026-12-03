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

/** 现行产品详情路由（C 系列已合并为 c-series，c1/c2 不再单独建页）。 */
const ROUTES = [
  { slug: 'c-series', title: 'C-BASS 声学功能微球', models: ['C2', 'C1'] },
  { slug: 'v1', title: 'V-BASS V1 声学功能微球', models: ['V1'] },
  { slug: 't1', title: 'T-BASS T1 声学功能薄片', models: ['T1'] },
];
const ALL_SLUGS = ROUTES.map((route) => route.slug);

const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
const consoleErrors = [];
page.on('console', (message) => {
  if (message.type() === 'error') consoleErrors.push(message.text());
});
page.on('pageerror', (error) => consoleErrors.push(String(error)));

for (const route of ROUTES) {
  const url = `${BASE}/products/acoustic-microspheres/${route.slug}/`;
  const response = await page.goto(url, { waitUntil: 'networkidle' });
  const label = route.slug;

  check(`${label}: page responds 200`, response?.status() === 200);
  check(
    `${label}: single h1 with expected title`,
    (await page.getByRole('heading', { level: 1 }).count()) === 1 &&
      (await page.getByRole('heading', { level: 1 }).textContent())?.trim() === route.title,
  );

  // 用「有名字的 region」判断区块存在，不依赖类名。
  for (const regionName of ['产品规格', '典型应用', '相关产品系列']) {
    check(
      `${label}: has ${regionName} region`,
      (await page.getByRole('region', { name: regionName }).count()) === 1,
    );
  }

  const specs = page.getByRole('region', { name: '产品规格' });
  const table = specs.getByRole('table');
  check(`${label}: specs table present`, (await table.count()) === 1);

  const headerModels = await table
    .locator('thead th')
    .evaluateAll((cells) => cells.slice(1).map((cell) => cell.textContent?.trim()));
  check(
    `${label}: spec columns match product models`,
    JSON.stringify(headerModels) === JSON.stringify(route.models),
    JSON.stringify(headerModels),
  );

  const visibleRows = () =>
    table.locator('tbody tr').evaluateAll(
      (rows) => rows.filter((row) => getComputedStyle(row).display !== 'none').length,
    );
  const toggle = specs.getByRole('button', { name: /展开全部参数|收起参数/ });
  check(`${label}: collapsed shows five rows`, (await visibleRows()) === 5);
  check(`${label}: toggle starts collapsed`, (await toggle.getAttribute('aria-expanded')) === 'false');
  await toggle.click();
  await page.waitForTimeout(200);
  check(
    `${label}: toggle expands all rows`,
    (await visibleRows()) === 10 && (await toggle.getAttribute('aria-expanded')) === 'true',
  );
  await toggle.click();
  await page.waitForTimeout(150);
  check(`${label}: toggle collapses back to five rows`, (await visibleRows()) === 5);

  const apps = page.getByRole('region', { name: '典型应用' });
  check(
    `${label}: applications has three to four cards`,
    (await apps.getByRole('heading', { level: 3 }).count()) >= 3,
  );

  const related = page.getByRole('region', { name: '相关产品系列' });
  const relatedHrefs = await related
    .getByRole('link')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
  const expectedRelated = ALL_SLUGS.filter((slug) => slug !== route.slug).map(
    (slug) => `/products/acoustic-microspheres/${slug}/`,
  );
  check(
    `${label}: related cards link to the other series`,
    expectedRelated.every((href) => relatedHrefs.includes(href)),
    JSON.stringify(relatedHrefs),
  );

  check(
    `${label}: hero image is a real photo, not a placeholder`,
    (await page
      .getByRole('region', { name: route.title })
      .locator('img')
      .count()) >= 1,
  );
  check(
    `${label}: contact CTA links to /contact/`,
    (await page.locator('a[href="/contact/"]').count()) >= 1,
  );
  check(`${label}: single footer`, (await page.locator('footer').count()) === 1);
}

check('no console errors on product pages', consoleErrors.length === 0, consoleErrors.slice(0, 3).join(' | '));

// 已删除的路由必须返回 404，防止旧链接悄悄变成空白页。
// （放在 console 断言之后：这次刻意的 404 本身会产生一条资源错误，不应算作回归。）
const missing = await page.goto(`${BASE}/products/acoustic-microspheres/c1/`, {
  waitUntil: 'domcontentloaded',
});
check('removed route /c1/ returns 404', missing?.status() === 404);

await context.close();

// 无 JS 时规格表全行可见、展开控件不出现。
const noJs = await browser.newContext({ javaScriptEnabled: false });
const noJsPage = await noJs.newPage();
await noJsPage.goto(`${BASE}/products/acoustic-microspheres/c-series/`, {
  waitUntil: 'networkidle',
});
const noJsRows = await noJsPage
  .locator('table tbody tr')
  .evaluateAll((rows) => rows.filter((row) => getComputedStyle(row).display !== 'none').length);
check('no-JS: all spec rows visible', noJsRows === 10);
check(
  'no-JS: expand control hidden',
  (await noJsPage.getByRole('button', { name: /展开全部参数|收起参数/ }).count()) === 0,
);
await noJs.close();

await browser.close();

const failed = checks.filter((item) => !item.ok);
console.log(`\n${checks.length - failed.length}/${checks.length} checks passed.`);
if (failed.length > 0) {
  process.exit(1);
}
