import type { ContentEntry } from '@/lib/content';

export function text(entry: ContentEntry): string {
  if (entry.status !== 'ready') {
    throw new Error(`[products-v2] Entry "${entry.key}" is still pending`);
  }
  return entry.value;
}
