import type { ContentEntry, PageContent, Section } from '@/lib/content';

export function sectionOf(page: PageContent, id: string): Section {
  const section = page.sections.find((item) => item.id === id);
  if (!section) {
    throw new Error(`[home] Missing section "${id}" on page "${page.id}"`);
  }
  return section;
}

export function entryOf(page: PageContent, key: string): ContentEntry {
  for (const section of page.sections) {
    const entry = section.entries.find((item) => item.key === key);
    if (entry) return entry;
    if (section.title.key === key) return section.title;
  }
  throw new Error(`[home] Missing content entry "${key}"`);
}

export function textOf(page: PageContent, key: string): string {
  const entry = entryOf(page, key);
  if (entry.status !== 'ready') {
    throw new Error(`[home] Entry "${key}" is still pending`);
  }
  return entry.value;
}
