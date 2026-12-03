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
const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
const page = await context.newPage();
const consoleErrors = [];
page.on('console', (message) => {
  if (message.type() === 'error') consoleErrors.push(message.text());
});
page.on('pageerror', (error) => consoleErrors.push(String(error)));

await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
check('home h1 count is 1', (await page.locator('h1').count()) === 1);

const primaryLabels = await page
  .locator('nav[aria-label="主导航"] .site-nav__desktop .nav-link')
  .evaluateAll((links) => links.map((link) => link.textContent?.trim()));
check(
  'primary nav has six items in order',
  JSON.stringify(primaryLabels) ===
    JSON.stringify([
      '首页',
      'Bass产品',
      '解决方案',
      '关于我们',
      '新闻与洞察',
      '联系我们',
    ]),
);
check(
  'primary nav excludes retained routes',
  !primaryLabels.includes('技术与研发') &&
    !primaryLabels.includes('能力与验证'),
);

const headerLayout = await page.evaluate(() => {
  const header = document.querySelector('.site-header');
  const main = document.querySelector('main');
  return {
    position: getComputedStyle(header).position,
    zIndex: Number(getComputedStyle(header).zIndex),
    mainTop: main.getBoundingClientRect().top,
  };
});
check(
  'header floats without occupying layout space',
  headerLayout.position === 'fixed' && headerLayout.mainTop === 0,
);
check('header is on the top layer', headerLayout.zIndex >= 1000);

await page.evaluate(() => {
  window.__clientNavMarker = 'alive';
  const header = document.querySelector('.site-header');
  if (header) header.setAttribute('data-test-persist', 'yes');
});

await page.getByRole('link', { name: 'Bass产品' }).first().click();
await page.waitForURL(`${BASE}/products/`);
await page.waitForTimeout(350);

check(
  'client-side navigation keeps window state',
  (await page.evaluate(() => window.__clientNavMarker)) === 'alive',
);
check(
  'header persists across navigation',
  (await page.evaluate(() =>
    document.querySelector('.site-header')?.getAttribute('data-test-persist'),
  )) === 'yes',
);
check('URL updates to /products/', page.url() === `${BASE}/products/`);
check(
  'active nav is Bass产品',
  (await page
    .locator('nav[aria-label="主导航"] [aria-current="page"]')
    .first()
    .textContent()) === 'Bass产品',
);
check(
  'page eyebrow clears the floating header',
  await page.evaluate(() => {
    const header = document.querySelector('.site-header').getBoundingClientRect();
    const eyebrow = document.querySelector('.series-hero__eyebrow').getBoundingClientRect();
    return eyebrow.top >= header.bottom;
  }),
);
check(
  'focus moves to main heading',
  await page.evaluate(() => {
    const active = document.activeElement;
    return active?.tagName === 'H1' || active?.id === 'main';
  }),
);

await page.evaluate(() => window.scrollTo(0, 700));
await page.waitForTimeout(200);
check(
  'header stays fixed while scrolled',
  await page.evaluate(() => document.querySelector('.site-header').getBoundingClientRect().top === 0),
);
await page.getByRole('link', { name: '关于我们' }).first().click();
await page.waitForURL(`${BASE}/about/`);
await page.waitForTimeout(350);
check('new page starts at top', (await page.evaluate(() => window.scrollY)) < 50);
check(
  'active nav is 关于我们',
  (await page
    .locator('nav[aria-label="主导航"] [aria-current="page"]')
    .first()
    .textContent()) === '关于我们',
);
check(
  'about page eyebrow clears the floating header',
  await page.evaluate(() => {
    const header = document.querySelector('.site-header').getBoundingClientRect();
    const eyebrow = document
      .querySelector('.about-hero__eyebrow')
      .getBoundingClientRect();
    return eyebrow.top >= header.bottom;
  }),
);

await page.goBack();
await page.waitForTimeout(350);
check('back returns to /products/', page.url() === `${BASE}/products/`);
check(
  'active nav after back is Bass产品',
  (await page
    .locator('nav[aria-label="主导航"] [aria-current="page"]')
    .first()
    .textContent()) === 'Bass产品',
);

await page.goBack();
await page.waitForTimeout(350);
check('second back returns home', page.url() === `${BASE}/`);
check(
  'active nav after second back is 首页',
  (await page
    .locator('nav[aria-label="主导航"] [aria-current="page"]')
    .first()
    .textContent()) === '首页',
);

await page.goto(`${BASE}/technology/`, { waitUntil: 'networkidle' });
check('direct access /technology/', (await page.locator('h1').textContent()) === '技术与研发');
check(
  'retained technology route has no primary nav active',
  (await page.locator('nav[aria-label="主导航"] [aria-current="page"]').count()) === 0,
);
await page.reload({ waitUntil: 'networkidle' });
check('refresh keeps /technology/', page.url() === `${BASE}/technology/`);
check('refresh keeps heading', (await page.locator('h1').textContent()) === '技术与研发');

await page.goto(`${BASE}/capabilities/`, { waitUntil: 'networkidle' });
check('direct access /capabilities/', (await page.locator('h1').textContent()) === '能力与验证');
check(
  'retained capabilities route has no primary nav active',
  (await page.locator('nav[aria-label="主导航"] [aria-current="page"]').count()) === 0,
);

await page.goto(`${BASE}/contact/`, { waitUntil: 'networkidle' });
check('direct access /contact/', (await page.locator('h1').textContent()) === '联系我们');
check(
  'active nav is 联系我们',
  (await page
    .locator('nav[aria-label="主导航"] [aria-current="page"]')
    .first()
    .textContent()) === '联系我们',
);
check(
  'contact page eyebrow clears the floating header',
  await page.evaluate(() => {
    const header = document.querySelector('.site-header').getBoundingClientRect();
    const eyebrow = document
      .querySelector('.contact-hero__eyebrow')
      .getBoundingClientRect();
    return eyebrow.top >= header.bottom;
  }),
);

await page.goto(`${BASE}/insights/`, { waitUntil: 'networkidle' });
check('direct access /insights/', (await page.locator('h1').textContent()) === '新闻与洞察');
check(
  'active nav is 新闻与洞察',
  (await page
    .locator('nav[aria-label="主导航"] [aria-current="page"]')
    .first()
    .textContent()) === '新闻与洞察',
);
check(
  'insights page eyebrow clears the floating header',
  await page.evaluate(() => {
    const header = document.querySelector('.site-header').getBoundingClientRect();
    const eyebrow = document
      .querySelector('.insights-hero__eyebrow')
      .getBoundingClientRect();
    return eyebrow.top >= header.bottom;
  }),
);

await page.goto(`${BASE}/products/acoustic-microspheres/c-series/`, {
  waitUntil: 'networkidle',
});
check('detail page direct access', (await page.locator('h1').textContent()) === 'C-BASS 声学功能微球');
check('detail page has one h1', (await page.locator('h1').count()) === 1);

const notFound = await page.goto(`${BASE}/does-not-exist/`, { waitUntil: 'networkidle' });
check('unknown path returns 404', notFound?.status() === 404);
check('custom 404 heading', (await page.locator('h1').textContent()) === '页面未找到');
check('404 has home link', (await page.getByRole('link', { name: '返回首页' }).count()) >= 1);

check(
  'no English links on Chinese pages',
  (await page.locator('a[href^="/en/"]').count()) === 0,
);
await page.goto(`${BASE}/en/`, { waitUntil: 'networkidle' });
check(
  '/en/ is noindex',
  (await page.locator('meta[name="robots"]').getAttribute('content'))?.includes('noindex') ===
    true,
);

// ── 二级子标签：hover / 键盘展开、跨页锚点、移动端折叠 ─────────────────
await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
await page.mouse.move(0, 0);
const panelCounts = await page
  .locator('.site-nav__desktop > .site-nav__item')
  .evaluateAll((items) =>
    items.map((item) => ({
      label: item.querySelector('.nav-link')?.textContent?.trim() ?? '',
      children: item.querySelectorAll('.nav-panel__link').length,
    })),
  );
check(
  'five primary items expose sub-tabs',
  panelCounts.filter((item) => item.children > 0).length === 5,
  JSON.stringify(panelCounts),
);
check(
  '首页 has no sub-tabs',
  panelCounts.find((item) => item.label === '首页')?.children === 0,
);

const solutionsItem = page.locator('.site-nav__item', { hasText: '解决方案' }).first();
const solutionsPanel = solutionsItem.locator('.nav-panel');
check(
  'desktop sub-tab panel is hidden before hover',
  (await solutionsPanel.evaluate((el) => getComputedStyle(el).visibility)) === 'hidden',
);
await solutionsItem.hover();
await page.waitForTimeout(400);
check(
  'hover reveals sub-tab panel',
  (await solutionsPanel.evaluate((el) => getComputedStyle(el).visibility)) === 'visible',
);
check(
  'solutions panel lists six sub-tabs',
  (await solutionsItem.locator('.nav-panel__link').count()) === 6,
);

await page.mouse.move(0, 0);
await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
await page
  .locator('.site-nav__item', { hasText: 'Bass产品' })
  .first()
  .locator('.nav-link')
  .focus();
await page.keyboard.press('Tab');
check(
  'keyboard can enter sub-tabs',
  await page.evaluate(() => Boolean(document.activeElement?.closest?.('.nav-panel'))),
);

await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
await page.locator('.site-nav__item', { hasText: '解决方案' }).first().hover();
await page.waitForTimeout(300);
await page.locator('a.nav-panel__link', { hasText: '声学性能' }).click();
await page.waitForURL(/#solutions-acoustic$/, { timeout: 5000 });
await page.waitForTimeout(700);
const anchorTop = await page.evaluate(() => {
  const el = document.getElementById('solutions-acoustic');
  const header = document.querySelector('.site-header');
  if (!el || !header) return null;
  return {
    top: Math.round(el.getBoundingClientRect().top),
    header: Math.round(header.getBoundingClientRect().height),
  };
});
check(
  'sub-tab jumps to section anchor below header',
  anchorTop !== null && anchorTop.top >= anchorTop.header - 2,
  JSON.stringify(anchorTop),
);

// 复位到默认 Footer 的页面，后续 footer 断言依赖该状态。
await page.goto(`${BASE}/en/`, { waitUntil: 'networkidle' });

const mobile = await context.newPage();
await mobile.setViewportSize({ width: 390, height: 844 });
await mobile.goto(`${BASE}/`, { waitUntil: 'networkidle' });
await mobile.locator('summary', { hasText: '菜单' }).click();
check('mobile menu opens', await mobile.locator('details[data-mobile-nav]').evaluate((el) => el.open));
const mobileLabels = await mobile
  .locator('details[data-mobile-nav] .nav-link')
  .evaluateAll((links) => links.map((link) => link.textContent?.trim()));
check(
  'mobile menu mirrors six primary items',
  JSON.stringify(mobileLabels) === JSON.stringify(primaryLabels),
);
await mobile.locator('details[data-mobile-nav] a[data-nav-path="/solutions/"]').click();
await mobile.waitForURL(`${BASE}/solutions/`);
await mobile.waitForTimeout(300);
check(
  'mobile menu closes after navigation',
  (await mobile.locator('details[data-mobile-nav]').evaluate((el) => el.open)) === false,
);
check(
  'mobile active nav is 解决方案',
  (await mobile
    .locator('details[data-mobile-nav] [aria-current="page"]')
    .first()
    .textContent()) === '解决方案',
);

await mobile.locator('summary', { hasText: '菜单' }).click();
await mobile.keyboard.press('Escape');
check(
  'Escape closes mobile menu',
  (await mobile.locator('details[data-mobile-nav]').evaluate((el) => el.open)) === false,
);
check(
  'Escape returns focus to summary',
  await mobile.evaluate(() => document.activeElement?.tagName === 'SUMMARY'),
);

await mobile.locator('summary', { hasText: '菜单' }).click();
const mobileToggle = mobile.locator('[data-nav-toggle]').first();
check(
  'mobile sub-tab starts collapsed',
  (await mobileToggle.getAttribute('aria-expanded')) === 'false',
);
await mobileToggle.click();
await mobile.waitForTimeout(200);
check(
  'mobile sub-tab expands',
  (await mobileToggle.getAttribute('aria-expanded')) === 'true' &&
    (await mobile.locator('[data-nav-sublist]').first().isVisible()),
);
await mobile.locator('[data-nav-sublist] a').first().click();
await mobile.waitForURL(`${BASE}/products/`, { timeout: 5000 });
await mobile.waitForTimeout(300);
check(
  'mobile menu closes after sub-tab navigation',
  (await mobile.locator('details[data-mobile-nav]').evaluate((el) => el.open)) === false,
);

const reduced = await context.newPage();
await reduced.emulateMedia({ reducedMotion: 'reduce' });
await reduced.goto(`${BASE}/`, { waitUntil: 'networkidle' });
const duration = await reduced
  .locator('.nav-link')
  .first()
  .evaluate((el) => getComputedStyle(el).transitionDuration);
const durationSeconds = duration.endsWith('ms')
  ? Number.parseFloat(duration) / 1000
  : Number.parseFloat(duration);
check(
  'reduced motion shortens transitions',
  Number.isFinite(durationSeconds) && durationSeconds <= 0.001,
  duration,
);

const unexpectedErrors = consoleErrors.filter(
  (message) => !message.includes('404 (Not Found)'),
);
check('no unexpected console errors', unexpectedErrors.length === 0, unexpectedErrors.join(' | '));

check(
  'footer mirrors 8 nav links',
  (await page.evaluate(
    () => document.querySelectorAll('footer nav[aria-label="页脚导航"] a').length,
  )) === 8,
);

await page.goto(`${BASE}/legal/privacy/`, { waitUntil: 'networkidle' });
check('legal page heading', (await page.locator('h1').textContent()) === '隐私政策');
check(
  'legal page is a placeholder',
  (await page.locator('[data-placeholder-key="legal.privacy"]').count()) === 1,
);

const noJsContext = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 900 } });
const noJsPage = await noJsContext.newPage();
await noJsPage.goto(`${BASE}/`, { waitUntil: 'networkidle' });
await noJsPage.getByRole('link', { name: 'Bass产品' }).first().click();
await noJsPage.waitForURL(`${BASE}/products/`);
check(
  'navigation works without JavaScript',
  (await noJsPage.locator('h1').textContent())?.includes('BASS') === true,
);
check(
  'active state is server-rendered without JavaScript',
  (await noJsPage
    .locator('nav[aria-label="主导航"] [aria-current="page"]')
    .first()
    .textContent()) === 'Bass产品',
);

// 无 JS 的移动端：子标签常显、折叠按钮不出现，链接仍可用。
const noJsMobileContext = await browser.newContext({
  javaScriptEnabled: false,
  viewport: { width: 390, height: 844 },
});
const noJsMobile = await noJsMobileContext.newPage();
await noJsMobile.goto(`${BASE}/`, { waitUntil: 'networkidle' });
await noJsMobile.locator('summary', { hasText: '菜单' }).click();
check(
  'no-JS mobile sub-tabs stay visible',
  (await noJsMobile.locator('[data-nav-sublist]').first().isVisible()) === true,
);
check(
  'no-JS mobile hides dead toggle buttons',
  (await noJsMobile.locator('[data-nav-toggle]').first().isVisible()) === false,
);
check(
  'no-JS mobile sub-tab links are reachable',
  (await noJsMobile.locator('details[data-mobile-nav] .nav-sublink').count()) === 20,
);
await noJsMobileContext.close();
await noJsContext.close();

await browser.close();

const failed = checks.filter((item) => !item.ok);
console.log(`\n${checks.length - failed.length}/${checks.length} checks passed.`);
if (failed.length > 0) {
  process.exit(1);
}
