import { mkdir, writeFile } from 'node:fs/promises';
import { chromium, webkit } from 'playwright-core';

const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:4326';
const BROWSER = process.env.BROWSER ?? 'chrome';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const viewports = [
  [320, 568],
  [375, 812],
  [390, 844],
  [430, 932],
  [844, 390],
  [768, 1024],
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
];

const pages = [
  '/',
  '/products/',
  '/solutions/',
  '/technology/',
  '/capabilities/',
  '/about/',
  '/insights/',
  '/contact/',
  '/products/acoustic-microspheres/c-series/',
  '/products/acoustic-microspheres/v1/',
  '/products/acoustic-microspheres/t1/',
  '/legal/privacy/',
  '/en/',
  '/does-not-exist/',
];

const launchOptions =
  BROWSER === 'edge'
    ? { channel: 'msedge', headless: true }
    : BROWSER === 'webkit'
      ? { headless: true }
      : { executablePath: CHROME, headless: true };

const engine = BROWSER === 'webkit' ? webkit : chromium;
const browser = await engine.launch(launchOptions);
const browserVersion = browser.version();
const context = await browser.newContext();
const results = [];
const breakpointChecks = [];

for (const [width, height] of viewports) {
  const page = await context.newPage();
  await page.setViewportSize({ width, height });

  for (const path of pages) {
    const response = await page.goto(BASE + path, { waitUntil: 'networkidle' });
    const data = await page.evaluate(() => {
      const header = document.querySelector('.site-header');
      const headerRect = header?.getBoundingClientRect();
      const first = document.querySelector(
        '.hero__eyebrow, .page-hero__eyebrow, .product-detail__eyebrow, .pd-eyebrow, .not-found__code, .legal-page__eyebrow, .en-placeholder__eyebrow, .about-hero__eyebrow, .contact-hero__eyebrow, .insights-hero__eyebrow',
      );
      const firstRect = first?.getBoundingClientRect();
      const interactive = [...document.querySelectorAll('a,button,summary')].filter((el) => {
        const style = getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        return (
          style.display !== 'none' &&
          style.visibility !== 'hidden' &&
          rect.width > 0 &&
          rect.height > 0
        );
      });
      const small = interactive
        .filter((el) => {
          const rect = el.getBoundingClientRect();
          return rect.width < 44 || rect.height < 44;
        })
        .map((el) => {
          const rect = el.getBoundingClientRect();
          return {
            tag: el.tagName,
            text: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 24),
            width: Math.round(rect.width),
            height: Math.round(rect.height),
          };
        });
      const images = [...document.images].map((image) => ({
        src: image.getAttribute('src') ?? '',
        alt: image.alt,
        width: image.getAttribute('width'),
        height: image.getAttribute('height'),
        naturalWidth: image.naturalWidth,
        naturalHeight: image.naturalHeight,
      }));

      return {
        status: null,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        headerPosition: header ? getComputedStyle(header).position : null,
        headerHeight: headerRect ? Math.round(headerRect.height) : null,
        headerBottom: headerRect ? Math.round(headerRect.bottom) : null,
        firstContentTop: firstRect ? Math.round(firstRect.top) : null,
        overlap: headerRect && firstRect ? firstRect.top < headerRect.bottom : null,
        navMode:
          getComputedStyle(document.querySelector('.site-nav__desktop')).display !== 'none'
            ? 'desktop'
            : 'mobile',
        footerNavLinks: document.querySelectorAll(
          'footer nav[aria-label="页脚导航"] a',
        ).length,
        hasSearch: document.querySelectorAll('input[type="search"], [role="search"]').length,
        formCount: document.querySelectorAll('form').length,
        langLinkCount: document.querySelectorAll('a[href^="/en/"]').length,
        headerBackground: header ? getComputedStyle(header).backgroundColor : null,
        keyLinks: ['/products/', '/solutions/', '/contact/'].map(
          (path) => document.querySelectorAll(`a[href="${path}"]`).length,
        ),
        images,
        small,
      };
    });

    data.status = response?.status() ?? null;
    data.viewport = `${width}x${height}`;
    data.path = path;

    if (data.navMode === 'mobile') {
      await page.locator('summary', { hasText: '菜单' }).click();
      data.mobilePanel = await page.evaluate(() => {
        const panel = document.querySelector('.site-nav__mobile-panel');
        const rect = panel?.getBoundingClientRect();
        return rect
          ? {
              left: Math.round(rect.left),
              right: Math.round(rect.right),
              viewport: window.innerWidth,
              inside: rect.left >= 0 && rect.right <= window.innerWidth,
              overflow: document.documentElement.scrollWidth - window.innerWidth,
            }
          : null;
      });
      await page.keyboard.press('Escape');
    }

    results.push(data);
  }

  await page.close();
}

const breakpointWidths = [479, 480, 767, 768, 1023, 1024, 1439, 1440];
const breakpointPage = await context.newPage();
for (const width of breakpointWidths) {
  await breakpointPage.setViewportSize({ width, height: 900 });
  await breakpointPage.goto(BASE + '/', { waitUntil: 'networkidle' });
  breakpointChecks.push(
    await breakpointPage.evaluate((currentWidth) => {
      const header = document.querySelector('.site-header').getBoundingClientRect();
      const first = document.querySelector('.hero__eyebrow, .page-hero__eyebrow').getBoundingClientRect();
      return {
        width: currentWidth,
        navMode:
          getComputedStyle(document.querySelector('.site-nav__desktop')).display !== 'none'
            ? 'desktop'
            : 'mobile',
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        headerHeight: Math.round(header.height),
        overlap: first.top < header.bottom,
      };
    }, width),
  );
}
await breakpointPage.close();

await context.close();
await browser.close();

const failures = results.filter((result) => {
  // 首页、五个内容页与四个产品详情页使用 GlobalFooter（5 项导航）；其余页面继续使用默认 Footer（8 项）。
  const expectedFooterLinks = [
    '/',
    '/products/',
    '/solutions/',
    '/about/',
    '/contact/',
    '/insights/',
    '/products/acoustic-microspheres/c-series/',
    '/products/acoustic-microspheres/v1/',
    '/products/acoustic-microspheres/t1/',
  ].includes(result.path)
    ? 5
    : 8;
  return result.status !== 200 && result.status !== 404
    ? true
    : result.overflow > 1 ||
        result.overlap === true ||
        result.small.length > 0 ||
        result.footerNavLinks !== expectedFooterLinks ||
        result.keyLinks.some((count) => count === 0) ||
        result.headerBackground === 'rgba(0, 0, 0, 0)' ||
        result.headerBackground === 'transparent' ||
        (result.mobilePanel && !result.mobilePanel.inside);
});

const breakpointFailures = breakpointChecks.filter((check) => {
  const expected = check.width >= 1024 ? 'desktop' : 'mobile';
  return check.navMode !== expected || check.overflow > 1 || check.overlap;
});

const externalRequests = [];
await engine.launch(launchOptions).then(async (probe) => {
  const page = await probe.newPage({ viewport: { width: 390, height: 844 } });
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.origin !== new URL(BASE).origin) externalRequests.push(request.url());
  });
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.close();
  await probe.close();
});

const summary = {
  browser: BROWSER,
  browserVersion,
  baseUrl: BASE,
  generatedAt: new Date().toISOString(),
  viewports: viewports.map(([width, height]) => `${width}x${height}`),
  pages,
  totals: {
    checks: results.length,
    failures: failures.length,
    breakpointFailures: breakpointFailures.length,
    externalRequests: externalRequests.length,
  },
  breakpointChecks,
  failures,
  results,
};

await mkdir('docs', { recursive: true });
const output = `docs/responsive-audit-${BROWSER}.json`;
await writeFile(output, JSON.stringify(summary, null, 2), 'utf8');

for (const check of breakpointChecks) {
  const expected = check.width >= 1024 ? 'desktop' : 'mobile';
  console.log(
    `breakpoint ${check.width}px nav=${check.navMode} expected=${expected} header=${check.headerHeight} overflow=${check.overflow} overlap=${check.overlap}`,
  );
}

for (const [width, height] of viewports) {
  const viewportResults = results.filter((result) => result.viewport === `${width}x${height}`);
  const viewportFailures = viewportResults.filter((result) =>
    failures.includes(result),
  );
  console.log(
    `${width}x${height} checks=${viewportResults.length} failures=${viewportFailures.length} nav=${viewportResults[0]?.navMode} header=${viewportResults[0]?.headerHeight} maxOverflow=${Math.max(...viewportResults.map((result) => result.overflow))}`,
  );
}

console.log(`\nBrowser: ${BROWSER} ${browserVersion}`);
console.log(`Checks: ${results.length}, failures: ${failures.length}`);
console.log(`Breakpoint failures: ${breakpointFailures.length}`);
console.log(`External requests: ${externalRequests.length}`);
console.log(`Report: ${output}`);

if (failures.length > 0 || breakpointFailures.length > 0) {
  process.exit(1);
}
