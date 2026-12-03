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

await page.goto(`${BASE}/solutions/`, { waitUntil: 'networkidle' });

check('solutions page has exactly one h1', (await page.locator('h1').count()) === 1);
check(
  'h1 is 声学材料解决方案',
  (await page.locator('h1').textContent())?.trim() === '声学材料解决方案',
);
check(
  'nav label is 解决方案',
  (await page
    .locator('nav[aria-label="主导航"] [aria-current="page"]')
    .first()
    .textContent()) === '解决方案',
);
check('page title mentions 解决方案', (await page.title()).includes('解决方案'));

const sectionOrder = await page
  .locator('.solutions-page > section')
  .evaluateAll((sections) =>
    sections.map(
      (section) =>
        section.className
          .split(' ')
          .find((name) => name.startsWith('sol-')) ?? '',
    ),
  );
check(
  'seven content sections in order',
  JSON.stringify(sectionOrder) ===
    JSON.stringify([
      'sol-hero',
      'sol-principle',
      'sol-acoustic',
      'sol-advantages',
      'sol-applications',
      'sol-series',
      'sol-engineering',
    ]),
);

check(
  'hero eyebrow is SOLUTIONS',
  (await page.locator('.sol-hero__eyebrow').textContent())?.trim() === 'SOLUTIONS',
);
check(
  'hero has subtitle and description',
  (await page.locator('.sol-hero__subtitle').textContent())?.trim() ===
    '以材料创新，拓展声学边界' &&
    (await page.locator('.sol-hero__description').count()) === 1,
);
check(
  'hero has decorative line and no CTA',
  (await page.locator('.sol-hero__line').count()) === 1 &&
    (await page.locator('.sol-hero a').count()) === 0,
);

check('three principle cards', (await page.locator('.principle-card').count()) === 3);
check(
  'two principle arrows',
  (await page.locator('.principle-arrow').count()) === 2,
);
const principleTitles = await page
  .locator('.principle-card h3')
  .evaluateAll((elements) => elements.map((el) => el.textContent?.trim()));
check(
  'principle order',
  JSON.stringify(principleTitles) ===
    JSON.stringify([
      '多孔结构',
      '空气分子动态吸附与脱附',
      '后腔压力调节',
    ]),
);
check(
  'principle cards have two description lines',
  (await page
    .locator('.principle-card')
    .evaluateAll((cards) =>
      cards.every((card) => card.querySelectorAll('p span').length === 2),
    )) === true,
);

check(
  'four advantage items',
  (await page.locator('.sol-advantages__items li').count()) === 4,
);
const advantageTitles = await page
  .locator('.sol-advantages__items h3')
  .evaluateAll((elements) => elements.map((el) => el.textContent?.trim()));
check(
  'advantage order',
  JSON.stringify(advantageTitles) ===
    JSON.stringify([
      '低频表现优化',
      '有限空间适配',
      '多孔结构设计',
      '规格与工艺适配',
    ]),
);
check(
  'advantages left image is a placeholder, not spheres',
  (await page.locator('.sol-advantages__feature [data-placeholder-key]').count()) === 1 &&
    (await page.locator('.sol-advantages__feature img').count()) === 0,
);
check(
  'four advantage icon placeholders',
  (await page.locator('.sol-advantages__items .icon-slot[data-icon-pending]').count()) === 4,
);

check(
  'four application cards',
  (await page.locator('.application-card').count()) === 4,
);
const applicationTitles = await page
  .locator('.application-card h3')
  .evaluateAll((elements) => elements.map((el) => el.textContent?.trim()));
check(
  'application order',
  JSON.stringify(applicationTitles) ===
    JSON.stringify(['智能终端', '智能穿戴', '音响设备', '办公设备']),
);
check(
  'application cards are not links',
  (await page.locator('.application-card a').count()) === 0,
);

check(
  'three product series cards',
  (await page.locator('.product-series-card').count()) === 3,
);
const seriesTitles = await page
  .locator('.product-series-card h3')
  .evaluateAll((elements) => elements.map((el) => el.textContent?.trim()));
check(
  'product series order',
  JSON.stringify(seriesTitles) === JSON.stringify(['C-BASS', 'V-BASS', 'T-BASS']),
);
check(
  'series cards have dark overlays',
  (await page.locator('.product-series-card__overlay').count()) === 3,
);
check(
  'T-BASS uses a sheet photo, not spheres',
  (await page
    .locator('.product-series-card')
    .nth(2)
    .locator('[data-placeholder-key]')
    .count()) === 0 &&
    (await page.locator('.product-series-card').nth(2).locator('img').count()) === 1,
);

check(
  'five engineering steps',
  (await page.locator('.engineering-step').count()) === 5,
);
const stepTitles = await page
  .locator('.engineering-step h3')
  .evaluateAll((elements) => elements.map((el) => el.textContent?.trim()));
check(
  'engineering step order',
  JSON.stringify(stepTitles) ===
    JSON.stringify([
      '需求沟通',
      '材料选型',
      '送样测试',
      '工艺与质量确认',
      '商务及供应安排',
    ]),
);
check(
  'four engineering arrows',
  (await page.locator('.engineering-arrow').count()) === 4,
);
check(
  'contact button links to contact page',
  (await page.locator('a.support-button[href="/contact/"]').count()) === 1,
);
check(
  'five engineering icon placeholders',
  (await page.locator('.engineering-step .icon-slot[data-icon-pending]').count()) === 5,
);

check('page has a single footer', (await page.locator('footer').count()) === 1);
check(
  'custom footer is flush',
  (await page.locator('footer.site-footer--flush .series-footer').count()) === 1,
);
check(
  'footer has five navigation links',
  (await page.locator('footer nav[aria-label="页脚导航"] a').count()) === 5,
);
check(
  'footer brand uses authoritative name',
  (await page.locator('.series-footer__brand-name').textContent())?.includes(
    '深圳声玑科技有限公司',
  ) === true,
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
check(
  'no fabricated empty or hash links',
  (await page.locator('a[href=""], a[href="#"]').count()) === 0,
);
check(
  'pending markers are rendered',
  (await page.locator('.pending-tag, [data-icon-pending]').count()) > 0,
);

async function applicationRows() {
  return page
    .locator('.application-card')
    .evaluateAll(
      (cards) =>
        new Set(cards.map((card) => Math.round(card.getBoundingClientRect().top))).size,
    );
}

for (const [width, height, label] of [
  [390, 844, 'mobile'],
  [768, 1024, 'tablet'],
  [1440, 900, 'desktop'],
]) {
  await page.setViewportSize({ width, height });
  await page.waitForTimeout(150);
  const layout = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth,
    principles: document.querySelectorAll('.principle-card').length,
    advantages: document.querySelectorAll('.sol-advantages__items li').length,
    applications: document.querySelectorAll('.application-card').length,
    series: document.querySelectorAll('.product-series-card').length,
    steps: document.querySelectorAll('.engineering-step').length,
  }));
  check(
    `${label} has no horizontal overflow`,
    layout.scrollWidth <= layout.innerWidth,
    `${layout.scrollWidth} > ${layout.innerWidth}`,
  );
  check(
    `${label} keeps all content`,
    layout.principles === 3 &&
      layout.advantages === 4 &&
      layout.applications === 4 &&
      layout.series === 3 &&
      layout.steps === 5,
  );
  if (label === 'desktop') {
    check('desktop application cards are one row', (await applicationRows()) === 1);
  }
  if (label === 'tablet') {
    check('tablet application cards are two rows', (await applicationRows()) === 2);
  }
}

await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(`${BASE}/solutions/`, { waitUntil: 'networkidle' });
check('no console errors', consoleErrors.length === 0, consoleErrors.join(' | '));
await context.close();

const noJsContext = await browser.newContext({
  javaScriptEnabled: false,
  viewport: { width: 1280, height: 900 },
});
const noJsPage = await noJsContext.newPage();
await noJsPage.goto(`${BASE}/solutions/`, { waitUntil: 'networkidle' });
check(
  'no-JS keeps all seven content sections',
  (await noJsPage.locator('.solutions-page > section').count()) === 7,
);
check(
  'no-JS keeps 3 principles, 4 advantages, 4 applications, 3 series, 5 steps',
  (await noJsPage.locator('.principle-card').count()) === 3 &&
    (await noJsPage.locator('.sol-advantages__items li').count()) === 4 &&
    (await noJsPage.locator('.application-card').count()) === 4 &&
    (await noJsPage.locator('.product-series-card').count()) === 3 &&
    (await noJsPage.locator('.engineering-step').count()) === 5,
);
check(
  'no-JS keeps the shared footer',
  (await noJsPage.locator('.series-footer').count()) === 1,
);
await noJsContext.close();

await browser.close();

const failed = checks.filter((item) => !item.ok);
console.log(`\n${checks.length - failed.length}/${checks.length} checks passed.`);
if (failed.length > 0) {
  process.exit(1);
}
