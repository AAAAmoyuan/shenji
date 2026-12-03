import type {
  ContentEntry,
  InsightsArticle,
  InsightsCtaConfig,
  InsightsHeroConfig,
  InsightsPageConfig,
  InsightsTopic,
  SeriesPageAsset,
  SeriesPageLink,
} from '@/lib/content-types';
import { siteFooterConfig } from './site-footer';

const PAGE = '新闻与洞察';
const entries: ContentEntry[] = [];

function ready(key: string, value: string, note?: string): ContentEntry {
  return push({
    key,
    value,
    status: 'ready',
    page: PAGE,
    kind: 'text',
    note,
    en: { value: '', status: 'pending' },
  });
}

function pending(
  key: string,
  note: string,
  kind: ContentEntry['kind'] = 'text',
): ContentEntry {
  return push({
    key,
    value: '',
    status: 'pending',
    page: PAGE,
    kind,
    note,
    en: { value: '', status: 'pending' },
  });
}

function push(entry: ContentEntry): ContentEntry {
  entries.push(entry);
  return entry;
}

function readyLink(
  key: string,
  href: string,
  note: string,
  label?: ContentEntry,
): SeriesPageLink {
  push({
    key,
    value: href,
    status: 'ready',
    page: PAGE,
    kind: 'document',
    note,
    en: { value: '', status: 'pending' },
  });
  return {
    href,
    status: 'ready',
    behavior: 'link',
    label,
    note,
  };
}

function pendingLink(
  key: string,
  note: string,
  label?: ContentEntry,
): SeriesPageLink {
  pending(key, note, 'document');
  return {
    href: null,
    status: 'pending',
    behavior: 'disabled',
    label,
    note,
  };
}

function previewAsset(assetKey: string, note: string): SeriesPageAsset {
  return {
    assetKey,
    status: 'pending',
    preview: true,
    note,
  };
}

function placeholderAsset(assetKey: string, note: string): SeriesPageAsset {
  return {
    assetKey,
    status: 'pending',
    note,
  };
}

const hero: InsightsHeroConfig = {
  eyebrow: ready('insights.hero.eyebrow', 'NEWS & INSIGHTS'),
  title: ready('insights.hero.title', '新闻与洞察'),
  description: [
    ready(
      'insights.hero.description.1',
      '关注声学材料创新，分享行业趋势、技术进展',
    ),
    ready(
      'insights.hero.description.2',
      '与应用实践，帮助客户把握更广阔的可能。',
    ),
  ],
  backgroundImage: previewAsset(
    'insights.hero.preview',
    '待确认：新闻与洞察 Hero 微孔球体原图；当前复用 CGI 开发预览，非最终素材',
  ),
  backgroundPosition: {
    value: '72% 50%',
    status: 'pending',
    note: '待确认：Hero 背景裁切位置',
  },
  overlay: {
    status: 'pending',
    note: '待确认：Hero 遮罩强度；当前使用开发预览 scrim',
  },
};

const breadcrumb = [
  {
    label: ready('insights.breadcrumb.home', '首页'),
    href: '/',
  },
  {
    label: ready('insights.breadcrumb.current', '新闻与洞察'),
    href: null,
  },
];

const categoryAll = ready('insights.category.all', '全部资讯');
const categoryCompany = ready('insights.category.company', '企业动态');
const categoryTech = ready('insights.category.tech', '技术洞察');
const categoryApplication = ready('insights.category.application', '应用实践');

const categoryItems = [
  { key: 'all', label: categoryAll },
  { key: 'company', label: categoryCompany },
  { key: 'tech', label: categoryTech },
  { key: 'application', label: categoryApplication },
].map((item) => ({
  ...item,
  link: pendingLink(
    `insights.category.${item.key}.link`,
    '待确认：分类采用本页筛选还是路由跳转；当前实现本页筛选',
  ),
}));

const categories = {
  title: ready('insights.categories.title', '内容分类'),
  items: categoryItems,
};

const readLabel = ready('insights.read.label', '阅读详情');
const topicLinkLabel = ready('insights.topics.link.label', '查看专题');

const featuredArticle: InsightsArticle = {
  image: previewAsset(
    'insights.featured.preview',
    '待确认：精选资讯大图；当前复用 CGI 多孔球体开发预览，非最终素材',
  ),
  categoryKey: 'tech',
  category: categoryTech,
  title: ready(
    'insights.featured.title',
    '多孔声学材料如何优化有限腔室内的低频表现',
    '参考图可辨识标题；正式文章标题待确认',
  ),
  summary: [
    ready(
      'insights.featured.summary.1',
      '通过多孔结构与声学耦合设计，声玑科技的声学增强材料',
      '项目品牌口径使用「声玑科技」；参考图可辨识为「生机科技」，不采用',
    ),
    ready(
      'insights.featured.summary.2',
      '在有限腔室空间内实现更优的低频响应与音质表现。',
      '参考图可辨识摘要；正式文章摘要待确认',
    ),
  ],
  date: ready('insights.featured.date', '2026.10.12'),
  link: readyLink(
    'insights.featured.link',
    '/insights/article/acoustics-performance-cavity/',
    '精选文章详情路由',
    readLabel,
  ),
};

const featured = {
  article: featuredArticle,
  decorativeMarks: pending(
    'insights.featured.decorativeMarks',
    '待确认：精选卡蓝色小圆点的含义；当前仅作 aria-hidden 装饰，不实现轮播控制',
  ),
};

function latestArticle(
  index: number,
  slug: string,
  categoryKey: string,
  category: ContentEntry,
  title: string,
  summary: string,
  date: string,
  image: SeriesPageAsset,
  titleNote?: string,
): InsightsArticle {
  return {
    image,
    categoryKey,
    category,
    title: ready(
      `insights.latest.${index}.title`,
      title,
      titleNote ?? '参考图可辨识标题；正式文章标题待确认',
    ),
    summary: [
      ready(
        `insights.latest.${index}.summary`,
        summary,
        '参考图可辨识摘要；正式文章摘要待确认',
      ),
    ],
    date: ready(`insights.latest.${index}.date`, date),
    link: readyLink(
      `insights.latest.${index}.link`,
      `/insights/article/${slug}/`,
      `最新资讯第 ${index} 篇详情路由`,
      readLabel,
    ),
  };
}

const latestItems: InsightsArticle[] = [
  latestArticle(
    1,
    'bass-speaker-practice',
    'application',
    categoryApplication,
    'BASS 材料在智能手机扬声器中的应用实践',
    '通过材料结构优化，在更小的音腔空间内实现更好的低频表现与更清晰的声音体验。',
    '2026.09.28',
    placeholderAsset(
      'insights.latest.1.image',
      '待确认：智能手机背部与摄像头近景照片',
    ),
  ),
  latestArticle(
    2,
    'shengji-partnership',
    'company',
    categoryCompany,
    '声玑科技与行业伙伴达成深度合作',
    '共同推动新一代声学材料在智能穿戴及可穿戴设备中的应用落地。',
    '2026.09.15',
    placeholderAsset(
      'insights.latest.2.image',
      '待确认：蓝色高光的黑色智能眼镜 / 眼镜框近景',
    ),
    '项目品牌口径使用「声玑科技」；参考图可辨识为「生机科技」，不采用',
  ),
  latestArticle(
    3,
    'bass-speaker-solution',
    'application',
    categoryApplication,
    '面向音响设备的高性能声学材料方案',
    '针对智能音箱、便携音响等应用场景，提供更稳定的声学性能与更一致的量产方案。',
    '2026.08.20',
    placeholderAsset(
      'insights.latest.3.image',
      '待确认：深色桌面上的圆柱形智能音箱 / 扬声器设备照片',
    ),
  ),
  latestArticle(
    4,
    'acoustic-structure-performance',
    'tech',
    categoryTech,
    '从材料结构看声学性能优化',
    '解析多孔结构、孔径分布与声学耦合关系，探讨未来材料设计方向。',
    '2026.08.05',
    placeholderAsset(
      'insights.latest.4.image',
      '待确认：明亮实验室 / 研发空间照片',
    ),
  ),
];

const latest = {
  title: ready('insights.latest.title', '最新资讯'),
  english: ready('insights.latest.english', 'LATEST NEWS'),
  moreLink: pendingLink(
    'insights.latest.moreLink',
    '待确认：「查看更多资讯」跳转列表页或加载更多；不添加参考图外的分页器',
    ready('insights.latest.moreLink.label', '查看更多资讯'),
  ),
  empty: ready(
    'insights.latest.empty',
    '该分类暂无资讯',
    '筛选结果为空时的系统提示',
  ),
  items: latestItems,
};

const topics: InsightsTopic[] = [
  {
    image: previewAsset(
      'insights.topic.1.preview',
      '待确认：专题「材料技术」图；当前复用 CGI 多孔球体开发预览，非最终素材',
    ),
    title: ready('insights.topic.1.title', '材料技术'),
    description: ready(
      'insights.topic.1.description',
      '多孔结构、材料配方与工艺创新',
    ),
    link: readyLink(
      'insights.topic.1.link',
      '/insights/article/material-technology/',
      '专题「材料技术」详情路由',
      topicLinkLabel,
    ),
  },
  {
    image: placeholderAsset(
      'insights.topic.2.image',
      '待确认：浅蓝灰抽象波浪 / 层叠材料曲面图',
    ),
    title: ready('insights.topic.2.title', '应用场景'),
    description: ready(
      'insights.topic.2.description',
      '智能终端、穿戴设备、音响与办公设备',
    ),
    link: readyLink(
      'insights.topic.2.link',
      '/insights/article/application-scenarios/',
      '专题「应用场景」详情路由',
      topicLinkLabel,
    ),
  },
  {
    image: placeholderAsset(
      'insights.topic.3.image',
      '待确认：深色研发 / 声学设备场景图（右侧显示器有蓝色波形）',
    ),
    title: ready('insights.topic.3.title', '行业趋势'),
    description: ready(
      'insights.topic.3.description',
      '声学材料发展趋势与市场洞察',
    ),
    link: readyLink(
      'insights.topic.3.link',
      '/insights/article/industry-trends/',
      '专题「行业趋势」详情路由',
      topicLinkLabel,
    ),
  },
];

const topicsConfig = {
  title: ready('insights.topics.title', '专题洞察'),
  english: ready('insights.topics.english', 'FEATURED TOPICS'),
  moreLink: pendingLink(
    'insights.topics.moreLink',
    '待确认：「查看全部专题」目标',
    ready('insights.topics.moreLink.label', '查看全部专题'),
  ),
  items: topics,
};

const cta: InsightsCtaConfig = {
  title: ready('insights.cta.title', '获取更多行业洞察'),
  description: ready(
    'insights.cta.description',
    '欢迎与我们交流，了解更多材料技术动态与应用案例。',
  ),
  buttonLabel: ready('insights.cta.button', '联系我们'),
  href: '/contact/',
  backgroundImage: previewAsset(
    'insights.cta.preview',
    '待确认：CTA 多孔球体背景原图；当前复用 CGI 开发预览，非最终素材',
  ),
};

for (const [label, count, expected] of [
  ['categories', categories.items.length, 4],
  ['latest articles', latest.items.length, 4],
  ['topics', topicsConfig.items.length, 3],
  ['featured summary lines', featured.article.summary.length, 2],
] as const) {
  if (count !== expected) {
    throw new Error(`[insights] Expected ${expected} ${label}, found ${count}`);
  }
}

if (latest.items.some((item) => item.summary.length !== 1)) {
  throw new Error('[insights] Latest articles must have exactly one summary line');
}

const categoryKeys = new Set(categories.items.map((item) => item.key));
for (const article of [featured.article, ...latest.items]) {
  if (!categoryKeys.has(article.categoryKey)) {
    throw new Error(
      `[insights] Article category "${article.categoryKey}" is not defined`,
    );
  }
}

pending('insights.hero.backgroundPosition', '待确认：Hero 背景裁切位置');
pending('insights.hero.overlay', '待确认：Hero 遮罩强度');
pending(
  'insights.hero.asset',
  '待确认：Hero 微孔球体原图；当前为 CGI 开发预览',
  'image',
);
pending(
  'insights.categories.behavior',
  '待确认：分类采用本页筛选还是路由跳转；当前本页筛选，无假分类路由',
  'document',
);

export const insightsPage: InsightsPageConfig = {
  hero,
  breadcrumb,
  categories,
  featured,
  latest,
  topics: topicsConfig,
  cta,
  footer: siteFooterConfig,
};

export const insightsEntries: ContentEntry[] = entries;
