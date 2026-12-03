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

await page.goto(`${BASE}/insights/`, { waitUntil: 'networkidle' });

check('insights page has exactly one h1', (await page.locator('h1').count()) === 1);
check(
  'h1 is 新闻与洞察',
  (await page.locator('.insights-hero__title').textContent())?.trim() ===
    '新闻与洞察',
);
check(
  'nav label is 新闻与洞察',
  (await page
    .locator('nav[aria-label="主导航"] [aria-current="page"]')
    .first()
    .textContent()) === '新闻与洞察',
);
check('page title mentions 新闻与洞察', (await page.title()).includes('新闻与洞察'));

const sectionOrder = await page
  .locator('.insights-page > section')
  .evaluateAll((sections) =>
    sections.map(
      (section) =>
        [...section.classList].find((name) => name.startsWith('insights-')) ?? '',
    ),
  );
check(
  'six content sections in order',
  JSON.stringify(sectionOrder) ===
    JSON.stringify([
      'insights-hero',
      'insights-breadcrumb',
      'insights-discover',
      'insights-latest',
      'insights-topics',
      'insights-cta',
    ]),
);

check(
  'hero eyebrow is NEWS & INSIGHTS',
  (await page.locator('.insights-hero__eyebrow').textContent())?.trim() ===
    'NEWS & INSIGHTS',
);
const heroLines = await page
  .locator('.insights-hero__description span')
  .evaluateAll((lines) => lines.map((line) => line.textContent?.trim()));
check(
  'hero has two description lines',
  JSON.stringify(heroLines) ===
    JSON.stringify([
      '关注声学材料创新，分享行业趋势、技术进展',
      '与应用实践，帮助客户把握更广阔的可能。',
    ]),
);
check(
  'hero has a decorative line and no CTA links',
  (await page.locator('.insights-hero__line').count()) === 1 &&
    (await page.locator('.insights-hero a').count()) === 0,
);
check(
  'hero uses a labelled CGI preview',
  (await page.locator('.insights-hero__media img').count()) === 1 &&
    (await page.locator('.insights-hero__media .config-image__preview').count()) === 1,
);
check(
  'hero eyebrow clears the floating header',
  await page.evaluate(() => {
    const header = document.querySelector('.site-header').getBoundingClientRect();
    const eyebrow = document
      .querySelector('.insights-hero__eyebrow')
      .getBoundingClientRect();
    return eyebrow.top >= header.bottom;
  }),
);

check(
  'breadcrumb has home and current page',
  (await page.locator('.insights-breadcrumb__item a').textContent())?.trim() ===
    '首页' &&
    (await page
      .locator('.insights-breadcrumb__item [aria-current="page"]')
      .textContent())?.trim() === '新闻与洞察' &&
    (await page.locator('.insights-breadcrumb__sep').count()) === 1,
);
check(
  'breadcrumb home links to / and current is aria-current',
  (await page
    .locator('.insights-breadcrumb__item a')
    .first()
    .getAttribute('href')) === '/',
);

const categories = await page
  .locator('.category-filter__item > span:first-child')
  .evaluateAll((items) => items.map((item) => item.textContent?.trim()));
check(
  'four categories in order',
  JSON.stringify(categories) ===
    JSON.stringify(['全部资讯', '企业动态', '技术洞察', '应用实践']),
);
check(
  'all category is selected by default',
  (await page.locator('[data-news-filter="all"]').getAttribute('aria-pressed')) ===
    'true' &&
    (await page.locator('[data-news-filter="all"]').getAttribute('class'))?.includes(
      'is-active',
    ) === true,
);

check(
  'featured card category and title',
  (await page.locator('.featured-card__category').textContent())?.trim() ===
    '技术洞察' &&
    (await page.locator('.featured-card__title').textContent())?.trim() ===
      '多孔声学材料如何优化有限腔室内的低频表现',
);
check(
  'featured card has two summary lines',
  (await page.locator('.featured-card__summary span').count()) === 2,
);

// 分类栏在「最新资讯」左侧，且与区块标题同一水平线。
check(
  'category column sits left of latest news on the same row',
  await page.evaluate(() => {
    const cat = document.querySelector('.category-filter');
    const title = document.querySelector('#insights-latest-title');
    if (!cat || !title) return false;
    const c = cat.getBoundingClientRect();
    const t = title.getBoundingClientRect();
    const sameRow = Math.abs(c.top - t.top) <= 8;
    const isLeft = c.right <= t.left;
    return sameRow && isLeft;
  }),
);
check(
  'featured card date and read link',
  (await page.locator('.featured-card__date').textContent())?.trim() ===
    '2026.10.12' &&
    (await page.locator('.featured-card a').count()) === 1,
);
check(
  'featured image is a labelled preview',
  (await page.locator('.featured-card__media img').count()) === 1 &&
    (await page.locator('.featured-card__media .config-image__preview').count()) === 1,
);
check(
  'featured card has no leftover decorative dots',
  (await page.locator('.featured-card__marks').count()) === 0,
);

check(
  'latest heading and more link',
  (await page.locator('#insights-latest-title').textContent())?.trim() ===
    '最新资讯' &&
    (await page.locator('.insights-latest__english').textContent())?.trim() ===
      'LATEST NEWS' &&
    (await page
      .locator('.insights-latest__head .config-link--pending')
      .count()) === 1,
);
check(
  'four latest cards',
  (await page.locator('[data-news-card]').count()) === 4,
);
const latestTitles = await page
  .locator('.article-card__title')
  .evaluateAll((items) => items.map((item) => item.textContent?.trim()));
check(
  'latest cards in order',
  JSON.stringify(latestTitles) ===
    JSON.stringify([
      'BASS 材料在智能手机扬声器中的应用实践',
      '声玑科技与行业伙伴达成深度合作',
      '面向音响设备的高性能声学材料方案',
      '从材料结构看声学性能优化',
    ]),
);
const latestDates = await page
  .locator('.article-card__date')
  .evaluateAll((items) => items.map((item) => item.textContent?.trim()));
check(
  'latest dates',
  JSON.stringify(latestDates) ===
    JSON.stringify(['2026.09.28', '2026.09.15', '2026.08.20', '2026.08.05']),
);
check(
  'latest cards have real read links and photos',
  (await page.locator('.article-card a').count()) === 4 &&
    (await page.locator('.article-card img').count()) === 4 &&
    (await page.locator('.article-card [data-placeholder-key]').count()) === 0,
);

const status = page.locator('[data-news-status]');
await page.locator('[data-news-filter="application"]').click();
await page.waitForTimeout(120);
check(
  'application filter shows two cards',
  (await page.locator('[data-news-card]:visible').count()) === 2 &&
    (await page
      .locator('[data-news-filter="application"]')
      .getAttribute('aria-pressed')) === 'true',
);
check(
  'filter status is announced',
  (await status.textContent())?.includes('显示 2 条资讯') === true,
);
await page.locator('[data-news-filter="company"]').click();
await page.waitForTimeout(120);
check(
  'company filter shows one card',
  (await page.locator('[data-news-card]:visible').count()) === 1 &&
    (await status.textContent())?.includes('显示 1 条资讯') === true,
);
await page.locator('[data-news-filter="tech"]').click();
await page.waitForTimeout(120);
check(
  'tech filter shows one card',
  (await page.locator('[data-news-card]:visible').count()) === 1,
);
await page.locator('[data-news-filter="all"]').click();
await page.waitForTimeout(120);
check(
  'all filter restores four cards',
  (await page.locator('[data-news-card]:visible').count()) === 4 &&
    (await status.textContent())?.includes('显示 4 条资讯') === true,
);

check(
  'three topic cards with titles',
  (await page.locator('.topic-card').count()) === 3 &&
    JSON.stringify(
      await page
        .locator('.topic-card__title')
        .evaluateAll((items) => items.map((item) => item.textContent?.trim())),
    ) === JSON.stringify(['材料技术', '应用场景', '行业趋势']),
);
check(
  'topic cards link out with decorative arrows',
  (await page.locator('a.topic-card').count()) === 3 &&
    (await page.locator('.topic-card__arrow').count()) === 3 &&
    (await page.locator('.topic-card__index').count()) === 3,
);
check(
  'topic one uses a preview image',
  (await page.locator('.topic-card img').count()) === 1 &&
    (await page.locator('.topic-card .config-image__preview').count()) === 1,
);
check(
  'topic two and three keep placeholders',
  (await page.locator('[data-placeholder-key="insights.topic.2.image"]').count()) ===
    1 &&
    (await page.locator('[data-placeholder-key="insights.topic.3.image"]').count()) ===
      1,
);

check(
  'CTA copy and real contact link',
  (await page.locator('.insights-cta__title').textContent())?.trim() ===
    '获取更多行业洞察' &&
    (await page.locator('.insights-cta__description').textContent())?.includes(
      '欢迎与我们交流',
    ) === true &&
    (await page.locator('.insights-cta__button').getAttribute('href')) ===
      '/contact/',
);
check(
  'CTA has a single action',
  (await page.locator('.insights-cta a, .insights-cta button').count()) === 1,
);

check('page has a single footer', (await page.locator('footer').count()) === 1);
check(
  'custom footer is flush',
  (await page.locator('footer.site-footer--flush .series-footer').count()) === 1,
);
check(
  'footer has five navigation links and active news link',
  (await page.locator('footer nav[aria-label="页脚导航"] a').count()) === 5 &&
    (await page
      .locator('footer nav[aria-label="页脚导航"] a[aria-current="page"]')
      .textContent()) === '新闻与洞察',
);
check(
  'footer brand, tagline and copyright',
  (await page.locator('.series-footer__brand-name').textContent())?.includes(
    '深圳声玑科技有限公司',
  ) === true &&
    (await page.locator('.series-footer__tagline').textContent())?.trim() ===
      '专注声学性能与创新，赋能美好生活' &&
    (await page.locator('.series-footer__copyright').textContent())?.includes(
      '© 2026',
    ) === true,
);
const policyLinks = await page
  .locator('footer nav[aria-label="政策链接"] a')
  .evaluateAll((items) =>
    items.map((item) => [item.textContent?.trim(), item.getAttribute('href')]),
  );
check(
  'footer policy links use real routes',
  JSON.stringify(policyLinks) ===
    JSON.stringify([
      ['隐私政策', '/legal/privacy/'],
      ['使用条款', '/legal/terms/'],
      ['网站地图', '/sitemap.xml'],
    ]),
);
check(
  'footer has three pending social icons',
  (await page.locator('.series-footer__social-icon[disabled]').count()) === 3 &&
    (await page
      .locator('.series-footer__utilities .series-footer__icon[disabled]')
      .count()) === 1,
);
check(
  'no fabricated empty or hash links',
  (await page.locator('a[href=""], a[href="#"]').count()) === 0,
);
check(
  'no forbidden legacy brand or year',
  !(await page.locator('body').innerText()).includes('PolyMole') &&
    !(await page.locator('body').innerText()).includes('生机科技') &&
    !(await page.locator('body').innerText()).includes('© 2024'),
);
check(
  'pending markers are rendered',
  (await page.locator('.pending-tag, [data-placeholder-key]').count()) > 0,
);

async function columnCount(selector) {
  return page.evaluate((currentSelector) => {
    const element = document.querySelector(currentSelector);
    return element
      ? getComputedStyle(element).gridTemplateColumns.split(' ').filter(Boolean).length
      : 0;
  }, selector);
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
    categories: document.querySelectorAll('.category-filter__item').length,
    latest: document.querySelectorAll('[data-news-card]').length,
    topics: document.querySelectorAll('.topic-card').length,
  }));
  check(
    `${label} has no horizontal overflow`,
    layout.scrollWidth <= layout.innerWidth,
    `${layout.scrollWidth} > ${layout.innerWidth}`,
  );
  check(
    `${label} keeps all content`,
    layout.categories === 4 && layout.latest === 4 && layout.topics === 3,
  );

  const latestLayoutColumns = await columnCount('.insights-latest__layout');
  const latestColumns = await columnCount('.insights-latest__grid');
  const topicColumns = await columnCount('.insights-topics__grid');

  if (label === 'desktop') {
    check(
      'desktop puts categories beside two-column latest news',
      latestLayoutColumns === 2 && latestColumns === 2 && topicColumns === 3,
    );
  }
  if (label === 'tablet') {
    check(
      'tablet uses two latest and two topics',
      latestColumns === 2 && topicColumns === 2,
    );
  }
  if (label === 'mobile') {
    check(
      'mobile uses single-column latest and topics',
      latestColumns === 1 && topicColumns === 1,
    );
  }
}

await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(`${BASE}/insights/`, { waitUntil: 'networkidle' });
check('no console errors', consoleErrors.length === 0, consoleErrors.join(' | '));
await context.close();

const noJsContext = await browser.newContext({
  javaScriptEnabled: false,
  viewport: { width: 1280, height: 900 },
});
const noJsPage = await noJsContext.newPage();
await noJsPage.goto(`${BASE}/insights/`, { waitUntil: 'networkidle' });
check(
  'no-JS keeps all six content sections',
  (await noJsPage.locator('.insights-page > section').count()) === 6,
);
check(
  'no-JS keeps 4 categories, 4 latest cards and 3 topics',
  (await noJsPage.locator('.category-filter__item').count()) === 4 &&
    (await noJsPage.locator('[data-news-card]').count()) === 4 &&
    (await noJsPage.locator('.topic-card').count()) === 3,
);
check(
  'no-JS keeps all latest cards visible and all category selected',
  (await noJsPage.locator('[data-news-card][hidden]').count()) === 0 &&
    (await noJsPage
      .locator('[data-news-filter="all"]')
      .getAttribute('aria-pressed')) === 'true',
);
check(
  'no-JS keeps the shared footer and policy links',
  (await noJsPage.locator('.series-footer').count()) === 1 &&
    (await noJsPage.locator('footer nav[aria-label="政策链接"] a').count()) === 3,
);
await noJsContext.close();

await browser.close();

const failed = checks.filter((item) => !item.ok);
console.log(`\n${checks.length - failed.length}/${checks.length} checks passed.`);
if (failed.length > 0) {
  process.exit(1);
}
