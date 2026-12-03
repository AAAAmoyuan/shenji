import type { ContentEntry } from '@/lib/content-types';

/**
 * C1 最小验证数据。页面级内容在 src/content/pages.ts 中定义。
 */
export const contentEntries: ContentEntry[] = [
  {
    key: 'demo.ready',
    value: '内容已就绪：这段文字来自内容层。',
    status: 'ready',
    page: '基础验证',
    kind: 'text',
    en: { value: '', status: 'pending' },
  },
  {
    key: 'demo.pending',
    value: '',
    status: 'pending',
    page: '基础验证',
    note: '用于验证占位分支',
    kind: 'text',
    en: { value: '', status: 'pending' },
  },
];
