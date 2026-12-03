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

await page.goto(`${BASE}/contact/`, { waitUntil: 'networkidle' });

check('contact page has exactly one h1', (await page.locator('h1').count()) === 1);
check(
  'h1 is 联系我们',
  (await page.locator('h1').textContent())?.trim() === '联系我们',
);
check(
  'nav label is 联系我们',
  (await page
    .locator('nav[aria-label="主导航"] [aria-current="page"]')
    .first()
    .textContent()) === '联系我们',
);
check('page title mentions 联系我们', (await page.title()).includes('联系我们'));

const sectionOrder = await page
  .locator('.contact-page > section')
  .evaluateAll((sections) =>
    sections.map(
      (section) =>
        [...section.classList].find((name) => name.startsWith('contact-')) ?? '',
    ),
  );
check(
  'five content sections in order',
  JSON.stringify(sectionOrder) ===
    JSON.stringify([
      'contact-hero',
      'contact-info',
      'contact-message',
      'contact-cooperation',
      'contact-cta',
    ]),
);

check(
  'hero eyebrow is CONTACT US',
  (await page.locator('.contact-hero__eyebrow').textContent())?.trim() ===
    'CONTACT US',
);
check(
  'hero text order and authoritative company',
  (await page.locator('.contact-hero__subtitle').textContent())?.trim() ===
    '以材料创新，拓展声学边界' &&
    (await page.locator('.contact-hero__company').textContent())?.includes(
      '深圳声玑科技有限公司',
    ) === true,
);
check(
  'hero has a decorative blue line',
  (await page.locator('.contact-hero__line').count()) === 1,
);
check(
  'hero uses a labelled CGI preview',
  (await page.locator('.contact-hero__media img').count()) === 1 &&
    (await page.locator('.contact-hero__media .config-image__preview').count()) === 1,
);
check(
  'hero has no CTA links',
  (await page.locator('.contact-hero a').count()) === 0,
);
check(
  'hero eyebrow clears the floating header',
  await page.evaluate(() => {
    const header = document.querySelector('.site-header').getBoundingClientRect();
    const eyebrow = document
      .querySelector('.contact-hero__eyebrow')
      .getBoundingClientRect();
    return eyebrow.top >= header.bottom;
  }),
);

const infoItems = await page
  .locator('.contact-info__item')
  .evaluateAll((items) => items.map((item) => item.dataset.contactItem));
check(
  'four contact rows in order',
  JSON.stringify(infoItems) === JSON.stringify(['pin', 'phone', 'mail', 'clock']),
);
const infoLabels = await page
  .locator('.contact-info__label')
  .evaluateAll((elements) => elements.map((el) => el.textContent?.trim()));
check(
  'contact row labels',
  JSON.stringify(infoLabels) ===
    JSON.stringify(['公司地址', '联系电话', '邮箱', '工作时间']),
);
check(
  'phone uses D-29 value and tel link',
  (await page.locator('.contact-info__item[data-contact-item="phone"] .contact-info__value')
    .textContent())?.trim() === '13675604767' &&
    (await page
      .locator('.contact-info__item[data-contact-item="phone"] a')
      .getAttribute('href')) === 'tel:13675604767',
);
check(
  'phone shows contact person',
  (await page
    .locator('.contact-info__item[data-contact-item="phone"] .contact-info__secondary')
    .textContent())?.includes('杨磊') === true,
);
check(
  'pending address, email and business hours',
  (await page.locator('[data-placeholder-key="contact.address"]').count()) === 1 &&
    (await page.locator('[data-placeholder-key="contact.email"]').count()) === 1 &&
    (await page.locator('[data-placeholder-key="contact.businessHours"]').count()) === 1,
);
check(
  'no reference sample phone or sejitek email',
  !(await page.locator('body').innerText()).includes('+86 0755 1234 5678') &&
    !(await page.locator('body').innerText()).includes('info@sejitek.com'),
);
check(
  'office image uses a real photo, not a placeholder',
  (await page.locator('[data-placeholder-key="contact.office.image"]').count()) === 0 &&
    (await page.locator('.contact-info img').count()) >= 1,
);

// 表单已按 replace-contact-form-with-direct-links 改为直连方式（tel / mailto）：
// 断言改为「可点击的直连链接 + 页面上不存在空壳表单」。
const actions = page.locator('[data-contact-actions] a[data-contact-action]');
check('two direct-contact actions', (await actions.count()) === 2);
check(
  'phone action dials the confirmed number',
  (await page.locator('a[data-contact-action="tel"]').getAttribute('href')) ===
    'tel:13675604767',
);
check(
  'mail action opens a mailto with subject',
  (await page
    .locator('a[data-contact-action="mail"]')
    .getAttribute('href'))?.startsWith('mailto:info@shengji.tech') === true,
);
check(
  'contact actions expose accessible names',
  (await page.locator('a[data-contact-action="tel"]').innerText()).includes('拨打电话') &&
    (await page.getByRole('link', { name: /发送邮件/ }).count()) === 1,
);
check(
  'no unbacked form left on the page',
  (await page.locator('form').count()) === 0 &&
    (await page.getByRole('button', { name: /提交留言/ }).count()) === 0,
);
check(
  'address and business hours shown as extras',
  (await page.locator('.contact-extras__label').count()) === 2 &&
    (await page.locator('.contact-extras').innerText()).includes('办公地址') &&
    (await page.locator('.contact-extras').innerText()).includes('工作时间'),
);

check(
  'map renders a real amap preview',
  (await page.locator('[data-map-schematic] img[src*="amap"]').count()) === 1,
);
check(
  'map shows a real address, not a placeholder',
  (await page.locator('.contact-map__address').count()) === 1 &&
    (await page.locator('.contact-map__address').innerText()).trim().length > 8 &&
    (await page.locator('.contact-map [data-placeholder-key]').count()) === 0,
);
check(
  'map button opens amap in a new tab',
  (await page
    .locator('a.contact-map__button')
    .getAttribute('href'))?.startsWith('https://uri.amap.com/') === true &&
    (await page.locator('a.contact-map__button').getAttribute('target')) === '_blank',
);

check(
  'four cooperation entries',
  (await page.locator('.cooperation-item').count()) === 4,
);
const cooperationTitles = await page
  .locator('.cooperation-item__title')
  .evaluateAll((elements) => elements.map((el) => el.textContent?.trim()));
check(
  'cooperation titles in order',
  JSON.stringify(cooperationTitles) ===
    JSON.stringify(['产品咨询', '商务合作', '技术支持', '其他咨询']),
);
check(
  'cooperation descriptions keep pending markers',
  (await page.locator('.cooperation-item__description .pending-tag').count()) === 4,
);

async function messageSectionTop() {
  return page.evaluate(() =>
    Math.round(document.getElementById('contact-message').getBoundingClientRect().top),
  );
}

await page.locator('.cooperation-item').first().click();
await page.waitForTimeout(700);
check(
  'cooperation entry scrolls to the contact-message section',
  Math.abs(await messageSectionTop()) < 120,
  `top=${await messageSectionTop()}`,
);

check(
  'CTA title and button',
  (await page.locator('.contact-cta__title').textContent())?.trim() ===
    '让声学更好地服务于未来' &&
    (await page.locator('.contact-cta__button').innerText()).includes('立即联系'),
);
await page.locator('.contact-cta__button').click();
await page.waitForTimeout(700);
check(
  'CTA scrolls to the contact-message section',
  Math.abs(await messageSectionTop()) < 120,
  `top=${await messageSectionTop()}`,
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
    info: document.querySelectorAll('.contact-info__item').length,
    actions: document.querySelectorAll('[data-contact-action]').length,
    cooperation: document.querySelectorAll('.cooperation-item').length,
    map: document.querySelectorAll('[data-map-schematic]').length,
  }));
  check(
    `${label} has no horizontal overflow`,
    layout.scrollWidth <= layout.innerWidth,
    `${layout.scrollWidth} > ${layout.innerWidth}`,
  );
  check(
    `${label} keeps all content`,
    layout.info === 4 && layout.actions === 2 && layout.cooperation === 4 && layout.map === 1,
  );

  const infoColumns = await columnCount('.contact-info__layout');
  const messageColumns = await columnCount('.contact-message__layout');
  const cooperationColumns = await columnCount('.contact-cooperation__list');

  if (label === 'desktop') {
    check(
      'desktop uses info/message two columns and four cooperation entries',
      infoColumns === 2 && messageColumns === 2 && cooperationColumns === 4,
    );
  }
  if (label === 'tablet') {
    check(
      'tablet keeps readable content with two cooperation columns',
      cooperationColumns === 2,
    );
  }
  if (label === 'mobile') {
    check(
      'mobile stacks message and cooperation into one column',
      messageColumns === 1 && cooperationColumns === 1,
    );
  }
}

await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(`${BASE}/contact/`, { waitUntil: 'networkidle' });
check('no console errors', consoleErrors.length === 0, consoleErrors.join(' | '));
await context.close();

// 触屏设备（hover: none）走另一条分支：tel 为主操作、mailto 为次操作。
// 注意这与视口宽度无关，由 `(hover: hover) and (pointer: fine)` 决定，必须用触摸上下文验证。
const touchContext = await browser.newContext({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
});
const touchPage = await touchContext.newPage();
await touchPage.goto(`${BASE}/contact/`, { waitUntil: 'networkidle' });
check(
  'touch device surfaces the phone action',
  await touchPage.locator('a[data-contact-action="tel"]').isVisible(),
);
check(
  'touch device demotes the mail action',
  (await touchPage
    .locator('a[data-contact-action="mail"]')
    .getAttribute('class'))?.includes('contact-action--secondary') === true,
);
await touchContext.close();

const noJsContext = await browser.newContext({
  javaScriptEnabled: false,
  viewport: { width: 1280, height: 900 },
});
const noJsPage = await noJsContext.newPage();
await noJsPage.goto(`${BASE}/contact/`, { waitUntil: 'networkidle' });
check(
  'no-JS keeps all five content sections',
  (await noJsPage.locator('.contact-page > section').count()) === 5,
);
check(
  'no-JS keeps 4 contact rows, 2 direct actions and 4 cooperation entries',
  (await noJsPage.locator('.contact-info__item').count()) === 4 &&
    (await noJsPage.locator('[data-contact-action]').count()) === 2 &&
    (await noJsPage.locator('.cooperation-item').count()) === 4,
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
