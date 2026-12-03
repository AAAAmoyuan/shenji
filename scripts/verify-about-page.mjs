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

await page.goto(`${BASE}/about/`, { waitUntil: 'networkidle' });

check('about page has exactly one h1', (await page.locator('h1').count()) === 1);
check(
  'h1 is 关于我们',
  (await page.locator('h1').textContent())?.trim() === '关于我们',
);
check(
  'nav label is 关于我们',
  (await page
    .locator('nav[aria-label="主导航"] [aria-current="page"]')
    .first()
    .textContent()) === '关于我们',
);
check('page title mentions 关于我们', (await page.title()).includes('关于我们'));

const sectionOrder = await page
  .locator('.about-page > section')
  .evaluateAll((sections) =>
    sections.map(
      (section) =>
        [...section.classList].find((name) => name.startsWith('about-')) ?? '',
    ),
  );
check(
  'five content sections in order',
  JSON.stringify(sectionOrder) ===
    JSON.stringify([
      'about-hero',
      'about-history',
      'about-profile',
      'about-team',
      'about-support',
    ]),
);

check(
  'hero eyebrow is ABOUT US',
  (await page.locator('.about-hero__eyebrow').textContent())?.trim() === 'ABOUT US',
);
check(
  'hero subtitle and company name',
  (await page.locator('.about-hero__subtitle').textContent())?.trim() ===
    '以材料创新，拓展声学边界' &&
    (await page.locator('.about-hero__company').textContent())?.includes(
      '深圳声玑科技有限公司',
    ) === true,
);
check(
  'hero has no CTA links',
  (await page.locator('.about-hero a').count()) === 0,
);
check(
  'hero background is pending',
  (await page.locator('.about-hero__note .pending-tag').count()) === 1,
);
check(
  'hero eyebrow clears the floating header',
  await page.evaluate(() => {
    const header = document.querySelector('.site-header').getBoundingClientRect();
    const eyebrow = document
      .querySelector('.about-hero__eyebrow')
      .getBoundingClientRect();
    return eyebrow.top >= header.bottom;
  }),
);

const years = await page
  .locator('.about-timeline__year')
  .evaluateAll((elements) => elements.map((el) => el.textContent?.trim()));
check(
  'timeline has exactly six years in order',
  JSON.stringify(years) ===
    JSON.stringify(['2017', '2018', '2019', '2020', '2025', '2026']),
);
const timelineTexts = await page
  .locator('.about-timeline__item')
  .evaluateAll((items) =>
    items.map((item) => (item.textContent ?? '').replace(/\s+/g, ' ').trim()),
  );
check(
  'timeline rows have filled descriptions',
  timelineTexts.length === 6 &&
    timelineTexts.every((text) => text.length > 8) &&
    (await page.locator('.about-timeline__item .pending-tag').count()) === 0,
);
check(
  'history has a preview image labelled non-final',
  (await page.locator('.about-history__media img').count()) === 1 &&
    (await page.locator('.about-history__media .config-image__preview').count()) === 1,
);

check(
  'profile uses a real office photo',
  (await page.locator('.about-profile__media img').count()) === 1 &&
    (await page.locator('.about-profile__media [data-placeholder-key]').count()) === 0,
);
check(
  'about actions only render when they have a real target',
  (await page.locator('.about-action[aria-disabled="true"]').count()) === 0 &&
    (await page.evaluate(() =>
      [...document.querySelectorAll('.about-action')].every(
        (el) => el.tagName === 'A' && Boolean(el.getAttribute('href')),
      ),
    )),
);

check(
  'four team cards',
  (await page.locator('.about-team__card').count()) === 4,
);
check(
  'team cards keep portrait, identity and bio placeholders',
  (await page
    .locator('.about-team__card')
    .evaluateAll((cards) =>
      cards.every(
        (card) =>
          card.querySelectorAll('[data-placeholder-key^="about.team."]').length >= 1 &&
          card.querySelectorAll('.pending-tag').length >= 3,
      ),
    )) === true,
);
check(
  'team cards are not links',
  (await page.locator('.about-team__card a').count()) === 0,
);

const headers = await page
  .locator('.about-support__table thead th')
  .evaluateAll((elements) => elements.map((el) => el.textContent?.trim()));
check(
  'support table headers',
  JSON.stringify(headers) === JSON.stringify(['序号', '单位', '支持类型']),
);
const rowNumbers = await page
  .locator('.about-support__number')
  .evaluateAll((elements) => elements.map((el) => el.textContent?.trim()));
check(
  'support table has three rows 01-03',
  JSON.stringify(rowNumbers) === JSON.stringify(['01', '02', '03']),
);
const supportText =
  (await page.locator('.about-support__table').textContent()) ?? '';
check(
  'support cells are filled with organisations and types',
  (await page.locator('.about-support__table .pending-tag').count()) === 0 &&
    supportText.includes('深圳市发改委') &&
    supportText.includes('深圳市科技局') &&
    supportText.includes('h公司'),
);

check(
  'eight equipment images',
  (await page.locator('.about-equipment__item').count()) === 8,
);
check(
  'equipment shows seven photos and one pending slot',
  (await page.locator('.about-equipment__item').count()) === 8 &&
    (await page.locator('.about-equipment__item img').count()) === 7 &&
    (await page.locator('.about-equipment__item [data-placeholder-key]').count()) === 1,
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
  (await page.locator('.pending-tag, [data-placeholder-key]').count()) > 0,
);

async function blockRows(selector) {
  return page
    .locator(selector)
    .evaluateAll(
      (elements) =>
        new Set(elements.map((el) => Math.round(el.getBoundingClientRect().top))).size,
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
    years: document.querySelectorAll('.about-timeline__year').length,
    team: document.querySelectorAll('.about-team__card').length,
    rows: document.querySelectorAll('.about-support__table tbody tr').length,
    equipment: document.querySelectorAll('.about-equipment__item').length,
    teamColumns: getComputedStyle(document.querySelector('.about-team__grid'))
      .gridTemplateColumns.split(' ').length,
    equipmentColumns: getComputedStyle(document.querySelector('.about-equipment'))
      .gridTemplateColumns.split(' ').length,
    supportColumns: getComputedStyle(document.querySelector('.about-support__row'))
      .gridTemplateColumns.split(' ').length,
  }));
  check(
    `${label} has no horizontal overflow`,
    layout.scrollWidth <= layout.innerWidth,
    `${layout.scrollWidth} > ${layout.innerWidth}`,
  );
  check(
    `${label} keeps all content`,
    layout.years === 6 && layout.team === 4 && layout.rows === 3 && layout.equipment === 8,
  );
  if (label === 'desktop') {
    check(
      'desktop uses two-column sections and four-column team',
      layout.supportColumns === 2 && layout.teamColumns === 4 && layout.equipmentColumns === 4,
    );
    check('desktop team cards are one row', (await blockRows('.about-team__card')) === 1);
  }
  if (label === 'tablet') {
    check(
      'tablet team is two columns and support is stacked',
      layout.teamColumns === 2 && layout.supportColumns === 1 && layout.equipmentColumns === 2,
    );
  }
  if (label === 'mobile') {
    check(
      'mobile team is one column and equipment two columns',
      layout.teamColumns === 1 && layout.equipmentColumns === 2 && layout.supportColumns === 1,
    );
  }
}

await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(`${BASE}/about/`, { waitUntil: 'networkidle' });
check('no console errors', consoleErrors.length === 0, consoleErrors.join(' | '));
await context.close();

const noJsContext = await browser.newContext({
  javaScriptEnabled: false,
  viewport: { width: 1280, height: 900 },
});
const noJsPage = await noJsContext.newPage();
await noJsPage.goto(`${BASE}/about/`, { waitUntil: 'networkidle' });
check(
  'no-JS keeps all five content sections',
  (await noJsPage.locator('.about-page > section').count()) === 5,
);
check(
  'no-JS keeps 6 years, 4 team cards, 3 rows and 8 equipment images',
  (await noJsPage.locator('.about-timeline__year').count()) === 6 &&
    (await noJsPage.locator('.about-team__card').count()) === 4 &&
    (await noJsPage.locator('.about-support__table tbody tr').count()) === 3 &&
    (await noJsPage.locator('.about-equipment__item').count()) === 8,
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
