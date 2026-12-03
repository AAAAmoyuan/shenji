import type { PageContent } from '@/lib/content';
import { getRoute } from '@/lib/routes';

export interface AlternateLink {
  hreflang: string;
  href: string;
}

/**
 * Only emit alternates when the English translation is actually ready.
 * Untranslated pages must not advertise an English counterpart.
 */
export function getAlternates(
  page: PageContent,
  site: URL | undefined,
): AlternateLink[] {
  if (!site || page.en.status !== 'ready') {
    return [];
  }

  return [
    {
      hreflang: 'zh-CN',
      href: new URL(getRoute(page.id).path, site).toString(),
    },
    {
      hreflang: 'en',
      href: new URL(page.en.path, site).toString(),
    },
    {
      hreflang: 'x-default',
      href: new URL(getRoute(page.id).path, site).toString(),
    },
  ];
}
