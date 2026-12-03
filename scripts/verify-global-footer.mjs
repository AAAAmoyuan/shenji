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

const pages = [
  { path: '/', name: 'home', active: null },
  { path: '/products/', name: 'products', active: 'BASS产品' },
  { path: '/solutions/', name: 'solutions', active: '解决方案' },
  { path: '/insights/', name: 'insights', active: '新闻与洞察' },
  { path: '/about/', name: 'about', active: '关于我们' },
  { path: '/contact/', name: 'contact', active: '联系我们' },
];

const signatures = [];

for (const item of pages) {
  await page.goto(`${BASE}${item.path}`, { waitUntil: 'networkidle' });

  check(`${item.name} has a single GlobalFooter`, (await page.locator('footer').count()) === 1);
  check(
    `${item.name} uses flush GlobalFooter`,
    (await page.locator('.series-footer.global-footer').count()) === 1 &&
      (await page.locator('footer.site-footer--flush .global-footer').count()) === 1,
  );

  const brand = page.locator('.series-footer__brand-link');
  check(
    `${item.name} brand links home`,
    (await brand.getAttribute('href')) === '/' &&
      (await brand.getAttribute('aria-label')) === '返回首页',
  );
  check(
    `${item.name} brand name, en and tagline`,
    (await page.locator('.series-footer__brand-name').textContent())?.includes(
      '深圳声玑科技有限公司',
    ) === true &&
      (await page.locator('.series-footer__brand-en').textContent())?.trim() ===
        'shengji' &&
      (await page.locator('.series-footer__tagline').textContent())?.trim() ===
        '专注声学性能与创新，赋能美好生活',
  );

  const navLabels = await page
    .locator('.series-footer__nav a')
    .evaluateAll((links) => links.map((link) => link.textContent?.trim()));
  check(
    `${item.name} footer has five navigation items`,
    JSON.stringify(navLabels) ===
      JSON.stringify([
        'BASS产品',
        '解决方案',
        '新闻与洞察',
        '关于我们',
        '联系我们',
      ]),
  );
  const activeLabels = await page
    .locator('.series-footer__nav a[aria-current="page"]')
    .evaluateAll((links) => links.map((link) => link.textContent?.trim()));
  check(
    `${item.name} active footer item`,
    JSON.stringify(activeLabels) ===
      JSON.stringify(item.active ? [item.active] : []),
  );
  if (item.active) {
    check(
      `${item.name} active item has underline class`,
      (await page
        .locator('.series-footer__nav a.is-active')
        .textContent())?.trim() === item.active,
    );
  }

  check(
    `${item.name} search and language utilities`,
    (await page.locator('.series-footer__utilities .series-footer__icon[disabled]').count()) ===
      1 &&
      (await page
        .locator('.series-footer__utilities .series-footer__icon')
        .getAttribute('aria-label')) === '搜索（待确认）' &&
      JSON.stringify(
        await page
          .locator('.series-footer__lang')
          .evaluateAll((items) => items.map((el) => el.textContent?.trim())),
      ) === JSON.stringify(['CN', 'EN']),
  );

  check(
    `${item.name} divider and copyright`,
    (await page.locator('.series-footer__bottom--extended').count()) === 1 &&
      (await page.locator('.series-footer__copyright').textContent())?.includes(
        '© 2026',
      ) === true,
  );

  const policy = await page
    .locator('footer nav[aria-label="政策链接"] a')
    .evaluateAll((links) =>
      links.map((link) => [link.textContent?.trim(), link.getAttribute('href')]),
    );
  check(
    `${item.name} legal links`,
    JSON.stringify(policy) ===
      JSON.stringify([
        ['隐私政策', '/legal/privacy/'],
        ['使用条款', '/legal/terms/'],
        ['网站地图', '/sitemap.xml'],
      ]),
  );

  const socialLabels = await page
    .locator('.series-footer__social-icon')
    .evaluateAll((items) =>
      items.map((el) => [el.getAttribute('aria-label'), el.disabled]),
    );
  check(
    `${item.name} has three pending auxiliary icons`,
    socialLabels.length === 3 &&
      socialLabels.every(
        ([label, disabled]) =>
          label?.includes('待确认') === true && disabled === true,
      ),
  );

  check(
    `${item.name} has no empty or hash links`,
    (await page.locator('.series-footer a[href=""], .series-footer a[href="#"]').count()) === 0,
  );

  signatures.push(
    JSON.stringify({
      tagline: await page.locator('.series-footer__tagline').textContent(),
      navLabels,
      policy,
      socialCount: socialLabels.length,
      utilitySearch: await page
        .locator('.series-footer__utilities .series-footer__icon')
        .getAttribute('aria-label'),
      languages: await page
        .locator('.series-footer__lang')
        .evaluateAll((items) => items.map((el) => el.textContent?.trim())),
    }),
  );

  for (const [width, height, label] of [
    [390, 844, 'mobile'],
    [768, 1024, 'tablet'],
    [1440, 900, 'desktop'],
  ]) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(120);
    const layout = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      navLinks: document.querySelectorAll('.series-footer__nav a').length,
      policyLinks: document.querySelectorAll(
        'footer nav[aria-label="政策链接"] a',
      ).length,
      socialIcons: document.querySelectorAll('.series-footer__social-icon').length,
      copyright: Boolean(document.querySelector('.series-footer__copyright')),
    }));
    check(
      `${item.name} ${label} footer has no horizontal overflow`,
      layout.scrollWidth <= layout.innerWidth,
      `${layout.scrollWidth} > ${layout.innerWidth}`,
    );
    check(
      `${item.name} ${label} keeps footer content`,
      layout.navLinks === 5 &&
        layout.policyLinks === 3 &&
        layout.socialIcons === 3 &&
        layout.copyright,
    );
    if (item.name === 'products' && label === 'desktop') {
      check(
        'desktop footer navigation has separators',
        await page.evaluate(() => {
          const items = document.querySelectorAll('.series-footer__nav li');
          return (
            items.length === 5 &&
            getComputedStyle(items[1]).borderLeftWidth !== '0px'
          );
        }),
      );
    }
    if (item.name === 'products' && label === 'mobile') {
      check(
        'mobile footer navigation drops vertical separators',
        await page.evaluate(() => {
          const items = document.querySelectorAll('.series-footer__nav li');
          return getComputedStyle(items[1]).borderLeftWidth === '0px';
        }),
      );
    }
  }
  await page.setViewportSize({ width: 1440, height: 900 });
}

check(
  'all six pages share the same footer configuration',
  new Set(signatures).size === 1,
);

await page.goto(`${BASE}/technology/`, { waitUntil: 'networkidle' });
check(
  'out-of-scope pages keep the default footer',
  (await page.locator('.footer-nav').count()) === 1 &&
    (await page.locator('.series-footer').count()) === 0,
);

check('no console errors', consoleErrors.length === 0, consoleErrors.join(' | '));
await context.close();

const noJsContext = await browser.newContext({
  javaScriptEnabled: false,
  viewport: { width: 1280, height: 900 },
});
const noJsPage = await noJsContext.newPage();
await noJsPage.goto(`${BASE}/`, { waitUntil: 'networkidle' });
check(
  'no-JS keeps five nav links, three legal links and three icons',
  (await noJsPage.locator('.series-footer__nav a').count()) === 5 &&
    (await noJsPage.locator('footer nav[aria-label="政策链接"] a').count()) === 3 &&
    (await noJsPage.locator('.series-footer__social-icon').count()) === 3,
);
check(
  'no-JS keeps the single footer',
  (await noJsPage.locator('footer').count()) === 1,
);
await noJsContext.close();

await browser.close();

const failed = checks.filter((item) => !item.ok);
console.log(`\n${checks.length - failed.length}/${checks.length} checks passed.`);
if (failed.length > 0) {
  process.exit(1);
}
