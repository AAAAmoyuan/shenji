import type {
  BassSeriesPageV2,
  ContentEntry,
  SeriesPageAsset,
  SeriesPageLink,
  SeriesRowConfig,
} from '@/lib/content-types';
import { siteFooterConfig } from './site-footer';

const PAGE = 'Bass产品';
const entries: ContentEntry[] = [];

function ready(key: string, value: string, note?: string): ContentEntry {
  const entry: ContentEntry = {
    key,
    value,
    status: 'ready',
    page: PAGE,
    kind: 'text',
    note,
    en: { value: '', status: 'pending' },
  };
  entries.push(entry);
  return entry;
}

function pending(
  key: string,
  note: string,
  kind: ContentEntry['kind'] = 'text',
): ContentEntry {
  const entry: ContentEntry = {
    key,
    value: '',
    status: 'pending',
    page: PAGE,
    kind,
    note,
    en: { value: '', status: 'pending' },
  };
  entries.push(entry);
  return entry;
}

function routeLink(key: string, href: string, label: string): SeriesPageLink {
  return {
    href,
    status: 'ready',
    behavior: 'link',
    label: ready(key, label),
  };
}

function readyAsset(assetKey: string): SeriesPageAsset {
  return {
    assetKey,
    status: 'ready',
  };
}

const rows: SeriesRowConfig[] = [
  {
    id: 'cBass',
    tone: 'light',
    code: 'C-BASS',
    name: ready('products.bassV2.cBass.name', 'C-BASS'),
    subtitle: ready('products.bassV2.cBass.subtitle', '球形结构 · 高效低频'),
    description: [
      ready(
        'products.bassV2.cBass.description.1',
        '经典球形多孔结构，兼顾低频表现与',
      ),
      ready(
        'products.bassV2.cBass.description.2',
        '稳定性，适用于高端音频与精密声学模组。',
      ),
    ],
    materialImage: readyAsset('products.bassV2.cBass.material.preview'),
    materialCaption: ready(
      'products.bassV2.cBass.materialCaption',
      'C-BASS 球形碳球',
    ),
    detailLink: routeLink(
      'products.bassV2.cBass.detailLink',
      '/products/acoustic-microspheres/c-series/',
      '查看详情',
    ),
  },
  {
    id: 'vBass',
    tone: 'cool',
    code: 'V-BASS',
    name: ready('products.bassV2.vBass.name', 'V-BASS'),
    subtitle: ready('products.bassV2.vBass.subtitle', '球形结构 · 灵活适配'),
    description: [
      ready(
        'products.bassV2.vBass.description.1',
        '优化的孔径与密度设计，兼顾低频效率',
      ),
      ready(
        'products.bassV2.vBass.description.2',
        '与结构适配，适用于多种非全频模组方案。',
      ),
    ],
    materialImage: readyAsset('products.bassV2.vBass.material.preview'),
    materialCaption: ready(
      'products.bassV2.vBass.materialCaption',
      'V-BASS 球形碳球',
    ),
    detailLink: routeLink(
      'products.bassV2.vBass.detailLink',
      '/products/acoustic-microspheres/v1/',
      '查看详情',
    ),
  },
  {
    id: 'tBass',
    tone: 'light',
    code: 'T-BASS',
    name: ready('products.bassV2.tBass.name', 'T-BASS'),
    subtitle: ready('products.bassV2.tBass.subtitle', '薄片结构 · 空间优化'),
    description: [
      ready(
        'products.bassV2.tBass.description.1',
        '薄片状材料，提供更灵活的声学模组方案，',
      ),
      ready(
        'products.bassV2.tBass.description.2',
        '适用于特殊结构与大尺寸声腔场景。',
      ),
    ],
    materialImage: readyAsset('products.bassV2.tBass.material'),
    materialCaption: ready(
      'products.bassV2.tBass.materialCaption',
      'T-BASS 薄片材料',
    ),
    detailLink: routeLink(
      'products.bassV2.tBass.detailLink',
      '/products/acoustic-microspheres/t1/',
      '查看详情',
    ),
  },
];

pending(
  'products.bassV2.hero.backgroundPosition',
  '待确认：Hero 背景裁切位置',
);
pending(
  'products.bassV2.hero.overlay',
  '待确认：是否需要轻微左侧渐变',
);

export const bassSeriesPageV2: BassSeriesPageV2 = {
  hero: {
    eyebrow: ready('products.bassV2.hero.eyebrow', 'BASS PRODUCT SERIES'),
    title: ready('products.bassV2.hero.title', 'BASS 产品系列'),
    description: [
      ready(
        'products.bassV2.hero.description.1',
        '多样化的材料形态，满足不同声学模组',
      ),
      ready(
        'products.bassV2.hero.description.2',
        '与终端应用需求。',
      ),
    ],
    backgroundImage: readyAsset('products.bassV2.hero.preview'),
    backgroundPosition: {
      value: '70% 50%',
      status: 'pending',
      note: '待确认：Hero 背景裁切位置',
    },
    overlay: {
      status: 'pending',
      note: '待确认：是否需要轻微左侧渐变；当前使用开发预览 scrim',
    },
  },
  rows,
  footer: siteFooterConfig,
};

export const bassV2Entries: ContentEntry[] = entries;
