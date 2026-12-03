import { aboutPage, aboutEntries } from '../content/about-page';
import { bassSeriesPageV2, bassV2Entries } from '../content/bass-series-page-v2';
import { contactEntries, contactPage } from '../content/contact-page';
import { insightsEntries, insightsPage } from '../content/insights-page';
import { contentEntries } from '../content/manifest';
import { pageContents } from '../content/pages';
import { productDetailEntries } from '../content/product-details';
import { siteFooterEntries } from '../content/site-footer';
import { solutionsEntries, solutionsPage } from '../content/solutions-page';
import { getRoute, type PageId } from './routes';
import type {
  AboutPageConfig,
  BassSeriesPageV2,
  ContactPageConfig,
  ContentEntry,
  InsightsPageConfig,
  PageContent,
  Section,
  SectionKind,
  SeriesFooterConfig,
  SolutionsPageConfig,
} from './content-types';

// 类型仍从 content.ts 统一对外暴露，组件层不需要改导入路径。
export type * from './content-types';
export * from './map';

export interface ContentStore {
  get(key: string): Promise<ContentEntry | undefined>;
  list(page?: string): Promise<ContentEntry[]>;
  listPending(): Promise<ContentEntry[]>;
  getPage(id: PageId): Promise<PageContent>;
  listPages(): Promise<PageContent[]>;
  getBassSeriesPageV2(): Promise<BassSeriesPageV2>;
  getSolutionsPage(): Promise<SolutionsPageConfig>;
  getAboutPage(): Promise<AboutPageConfig>;
  getContactPage(): Promise<ContactPageConfig>;
  getInsightsPage(): Promise<InsightsPageConfig>;
}

const pageById = new Map<PageId, PageContent>();
const pageIds = new Set<string>();
const pagePaths = new Set<string>();
const allEntries: ContentEntry[] = [
  ...contentEntries,
  ...bassV2Entries,
  ...siteFooterEntries,
  ...solutionsEntries,
  ...aboutEntries,
  ...contactEntries,
  ...insightsEntries,
  ...productDetailEntries,
];

for (const page of pageContents) {
  if (pageIds.has(page.id)) {
    throw new Error(`[content] Duplicate page id: "${page.id}"`);
  }
  if (pagePaths.has(page.path)) {
    throw new Error(`[content] Duplicate page path: "${page.path}"`);
  }
  pageIds.add(page.id);
  pagePaths.add(page.path);

  const route = getRoute(page.id);
  if (route.path !== page.path) {
    throw new Error(
      `[content] Page "${page.id}" path "${page.path}" does not match route "${route.path}"`,
    );
  }

  if (page.title.status !== 'ready' || page.purpose.status !== 'ready') {
    throw new Error(`[content] Page "${page.id}" must have ready title and purpose`);
  }
  if (!page.en.path.startsWith('/en/')) {
    throw new Error(`[content] Page "${page.id}" English path must start with /en/`);
  }
  if (page.sections.length === 0) {
    throw new Error(`[content] Page "${page.id}" must contain at least one section`);
  }

  for (const section of page.sections) {
    if (section.entries.length === 0) {
      throw new Error(
        `[content] Section "${section.id}" on page "${page.id}" must contain entries`,
      );
    }
    for (const entry of section.entries) {
      if (entry.page !== page.title.value) {
        throw new Error(
          `[content] Entry "${entry.key}" page label must match "${page.title.value}"`,
        );
      }
      allEntries.push(entry);
    }
  }

  pageById.set(page.id, page);
}

const entryByKey = new Map<string, ContentEntry>();
for (const entry of allEntries) {
  if (entryByKey.has(entry.key)) {
    throw new Error(`[content] Duplicate content key: "${entry.key}"`);
  }
  if (entry.status !== 'pending' && entry.status !== 'ready') {
    throw new Error(`[content] Invalid status for "${entry.key}"`);
  }
  if (entry.status === 'pending' && entry.value !== '') {
    throw new Error(
      `[content] Pending entry "${entry.key}" must not carry public value`,
    );
  }
  if (entry.en && entry.en.status === 'pending' && entry.en.value !== '') {
    throw new Error(
      `[content] Pending English entry "${entry.key}" must not carry public value`,
    );
  }
  entryByKey.set(entry.key, entry);
}

export const contentStore: ContentStore = {
  async get(key) {
    return entryByKey.get(key);
  },
  async list(page) {
    return allEntries.filter((entry) => !page || entry.page === page);
  },
  async listPending() {
    return allEntries.filter((entry) => entry.status === 'pending');
  },
  async getPage(id) {
    const page = pageById.get(id);
    if (!page) {
      throw new Error(`[content] Unknown page: "${id}"`);
    }
    return page;
  },
  async listPages() {
    return [...pageById.values()];
  },
  async getBassSeriesPageV2() {
    return bassSeriesPageV2;
  },
  async getSolutionsPage() {
    return solutionsPage;
  },
  async getAboutPage() {
    return aboutPage;
  },
  async getContactPage() {
    return contactPage;
  },
  async getInsightsPage() {
    return insightsPage;
  },
};

export async function requireEntry(key: string): Promise<ContentEntry> {
  const entry = await contentStore.get(key);
  if (!entry) {
    throw new Error(`[content] Unknown content key: "${key}"`);
  }
  return entry;
}
