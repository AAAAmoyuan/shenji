import type {
  AdvantageItem,
  ContentEntry,
  EngineeringStep,
  PrincipleStep,
  SeriesPageAsset,
  SeriesPageLink,
  SolutionsApplicationItem,
  SolutionsPageConfig,
  SolutionsProductSeriesItem,
} from '@/lib/content-types';
import { acousticPerformanceConfig } from './acoustic-performance';
import { siteFooterConfig } from './site-footer';

const PAGE = '解决方案';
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

function readyRouteLink(
  key: string,
  href: string,
  label: string,
): SeriesPageLink {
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

function iconPlaceholder(key: string, note: string): SeriesPageAsset {
  pending(key, note, 'image');
  return {
    assetKey: null,
    status: 'pending',
    note,
  };
}

const principleSteps: PrincipleStep[] = [
  {
    title: ready('solutions.principle.1.title', '多孔结构'),
    description: [
      ready(
        'solutions.principle.1.description.1',
        '丰富的孔隙结构提供',
        '按参考图记录',
      ),
      ready(
        'solutions.principle.1.description.2',
        '大浅表面积与吸附空间。',
        '按参考图记录；字词待产品方核对',
      ),
    ],
    image: previewAsset(
      'solutions.principle.1.preview',
      '待确认：多孔结构原理图；当前复用 CGI 开发预览，非最终素材',
    ),
  },
  {
    title: ready(
      'solutions.principle.2.title',
      '空气分子动态吸附与脱附',
    ),
    description: [
      ready(
        'solutions.principle.2.description.1',
        '材料在声腔作用下吸附',
      ),
      ready(
        'solutions.principle.2.description.2',
        '与脱附空气分子，形成动态平衡。',
      ),
    ],
    image: placeholderAsset(
      'solutions.principle.2.image',
      '待确认：空气分子动态吸附与脱附原理图',
    ),
  },
  {
    title: ready('solutions.principle.3.title', '后腔压力调节'),
    description: [
      ready('solutions.principle.3.description.1', '缓和后腔压力变化，'),
      ready('solutions.principle.3.description.2', '保障声学表现。'),
    ],
    image: placeholderAsset(
      'solutions.principle.3.image',
      '待确认：后腔压力调节原理图',
    ),
  },
];

const advantageItems: AdvantageItem[] = [
  {
    title: ready('solutions.advantage.1.title', '低频表现优化'),
    description: [
      ready('solutions.advantage.1.description.1', '增强低频响应，提升'),
      ready('solutions.advantage.1.description.2', '声学表现。'),
    ],
    icon: iconPlaceholder(
      'solutions.icon.advantage.1',
      '待确认：低频表现优化图标',
    ),
  },
  {
    title: ready('solutions.advantage.2.title', '有限空间适配'),
    description: [
      ready('solutions.advantage.2.description.1', '在紧凑空间内实现'),
      ready('solutions.advantage.2.description.2', '更好的声学效果。'),
    ],
    icon: iconPlaceholder(
      'solutions.icon.advantage.2',
      '待确认：有限空间适配图标',
    ),
  },
  {
    title: ready('solutions.advantage.3.title', '多孔结构设计'),
    description: [
      ready('solutions.advantage.3.description.1', '高比表面积、优异的'),
      ready('solutions.advantage.3.description.2', '吸附与缓压能力。'),
    ],
    icon: iconPlaceholder(
      'solutions.icon.advantage.3',
      '待确认：多孔结构设计图标',
    ),
  },
  {
    title: ready('solutions.advantage.4.title', '规格与工艺适配'),
    description: [
      ready('solutions.advantage.4.description.1', '多种规格与工艺方案，'),
      ready('solutions.advantage.4.description.2', '满足不同客户需求。'),
    ],
    icon: iconPlaceholder(
      'solutions.icon.advantage.4',
      '待确认：规格与工艺适配图标',
    ),
  },
];

function application(
  index: number,
  title: string,
  description: string,
  imageKey: string,
): SolutionsApplicationItem {
  return {
    title: ready(`solutions.application.${index}.title`, title),
    description: ready(
      `solutions.application.${index}.description`,
      description,
    ),
    image: placeholderAsset(
      imageKey,
      `待确认：${title}应用图`,
    ),
    link: pendingLink(
      `solutions.application.${index}.link`,
      `待确认：${title}卡片点击行为`,
      ready(`solutions.application.${index}.linkLabel`, '查看应用'),
    ),
  };
}

const applicationItems: SolutionsApplicationItem[] = [
  application(
    1,
    '智能终端',
    '手机、平板、笔记本等',
    'solutions.application.1.image',
  ),
  application(
    2,
    '智能穿戴',
    '智能手表、智能眼镜、耳机等',
    'solutions.application.2.image',
  ),
  application(
    3,
    '音响设备',
    '智能音箱、便携音响、车载音响等',
    'solutions.application.3.image',
  ),
  application(
    4,
    '办公设备',
    '会议机、视频会议设备、智能办公屏等',
    'solutions.application.4.image',
  ),
];

const productSeriesItems: SolutionsProductSeriesItem[] = [
  {
    title: ready('solutions.series.cBass.title', 'C-BASS'),
    subtitle: ready(
      'solutions.series.cBass.subtitle',
      '球形结构 · 高效低频',
    ),
    image: readyAsset('solutions.series.cBass.preview'),
    link: readyRouteLink(
      'solutions.series.cBass.link',
      '/products/acoustic-microspheres/c-series/',
      '查看 C-BASS 详情',
    ),
  },
  {
    title: ready('solutions.series.vBass.title', 'V-BASS'),
    subtitle: ready(
      'solutions.series.vBass.subtitle',
      '球形结构 · 灵活适配',
    ),
    image: readyAsset('solutions.series.vBass.preview'),
    link: readyRouteLink(
      'solutions.series.vBass.link',
      '/products/acoustic-microspheres/v1/',
      '查看 V-BASS 详情',
    ),
  },
  {
    title: ready('solutions.series.tBass.title', 'T-BASS'),
    subtitle: ready(
      'solutions.series.tBass.subtitle',
      '薄片结构 · 空间优化',
    ),
    image: readyAsset('solutions.series.tBass.image'),
    link: readyRouteLink(
      'solutions.series.tBass.link',
      '/products/acoustic-microspheres/t1/',
      '查看 T-BASS 详情',
    ),
  },
];

function engineeringStep(
  index: number,
  title: string,
  description: string,
): EngineeringStep {
  return {
    title: ready(`solutions.engineering.${index}.title`, title),
    description: ready(
      `solutions.engineering.${index}.description`,
      description,
    ),
    icon: iconPlaceholder(
      `solutions.icon.engineering.${index}`,
      `待确认：${title}步骤图标`,
    ),
  };
}

const engineeringSteps: EngineeringStep[] = [
  engineeringStep(1, '需求沟通', '明确腔体结构、现用材料、性能目标与成本约束'),
  engineeringStep(2, '材料选型', '匹配材料型号、规格、填充方式与测试条件'),
  engineeringStep(3, '送样测试', '在统一条件下对比声学表现与工艺适配性'),
  engineeringStep(4, '工艺与质量确认', '验证可靠性，确认验收标准与供应商导入要求'),
  engineeringStep(5, '商务及供应安排', '确认报价、包装、交付及持续技术支持'),
];

for (const [label, count, expected] of [
  ['principle steps', principleSteps.length, 3],
  ['advantages', advantageItems.length, 4],
  ['applications', applicationItems.length, 4],
  ['product series', productSeriesItems.length, 3],
  ['engineering steps', engineeringSteps.length, 5],
] as const) {
  if (count !== expected) {
    throw new Error(
      `[solutions] Expected ${expected} ${label}, found ${count}`,
    );
  }
}

pending(
  'solutions.asset.hero',
  '待确认：Hero 原始背景图；当前为 CGI 开发预览',
  'image',
);
pending(
  'solutions.asset.principle1',
  '待确认：多孔结构原理图；当前为 CGI 开发预览',
  'image',
);
pending(
  'solutions.asset.feature',
  '待确认：材料优势左侧薄片材料图；不得用球形图替代',
  'image',
);
pending(
  'solutions.asset.engineering',
  '待确认：工程支持背景图；当前为 CGI 开发预览',
  'image',
);
pending(
  'solutions.hero.backgroundPosition',
  '待确认：Hero 背景裁切位置',
);
pending(
  'solutions.hero.overlay',
  '待确认：Hero 是否需要额外遮罩',
);

export const solutionsPage: SolutionsPageConfig = {
  hero: {
    eyebrow: ready('solutions.hero.eyebrow', 'SOLUTIONS'),
    title: ready('solutions.hero.title', '声学材料解决方案'),
    subtitle: ready(
      'solutions.hero.subtitle',
      '以材料创新，拓展声学边界',
    ),
    description: ready(
      'solutions.hero.description',
      '为不同终端与应用场景提供高性能声学材料解决方案。',
    ),
    backgroundImage: previewAsset(
      'solutions.hero.preview',
      '待确认：Hero 原始背景图；当前为 CGI 开发预览，非最终素材',
    ),
    backgroundPosition: {
      value: '70% 50%',
      status: 'pending',
      note: '待确认：Hero 背景裁切位置',
    },
    overlay: {
      status: 'pending',
      note: '待确认：Hero 是否需要额外遮罩；当前使用开发预览 scrim',
    },
  },
  principle: {
    eyebrow: ready('solutions.principle.eyebrow', 'PRODUCT PRINCIPLE'),
    title: ready('solutions.principle.title', '产品原理'),
    description: [
      ready(
        'solutions.principle.description.1',
        '通过多孔结构实现空气分子的动态吸附与脱附，',
      ),
      ready(
        'solutions.principle.description.2',
        '调节后腔压力，优化声学表现。',
      ),
    ],
    link: pendingLink(
      'solutions.principle.link',
      '待确认：产品原理「了解更多」目标',
      ready('solutions.principle.linkLabel', '了解更多'),
    ),
    steps: principleSteps,
  },
  acousticPerformance: acousticPerformanceConfig,
  advantages: {
    eyebrow: ready(
      'solutions.advantages.eyebrow',
      'MATERIAL ADVANTAGES',
    ),
    title: ready('solutions.advantages.title', '材料优势'),
    description: ready(
      'solutions.advantages.description',
      '多属性能优势，满足不同应用需求。',
      '按参考图记录；字词待产品方核对',
    ),
    link: pendingLink(
      'solutions.advantages.link',
      '待确认：材料优势「了解更多」目标',
      ready('solutions.advantages.linkLabel', '了解更多'),
    ),
    featureImage: placeholderAsset(
      'solutions.advantages.feature',
      '待确认：材料优势左侧薄片材料纹理图；不得用球形图替代',
    ),
    items: advantageItems,
  },
  applications: {
    eyebrow: ready(
      'solutions.applications.eyebrow',
      'APPLICATION SCENARIOS',
    ),
    title: ready('solutions.applications.title', '应用场景'),
    description: ready(
      'solutions.applications.description',
      '广泛应用于多类终端设备，助力更优质的音频体验。',
    ),
    link: pendingLink(
      'solutions.applications.link',
      '待确认：应用场景「了解更多」目标',
      ready('solutions.applications.linkLabel', '了解更多'),
    ),
    items: applicationItems,
  },
  productSeries: {
    eyebrow: ready('solutions.series.eyebrow', 'PRODUCT SERIES'),
    title: ready('solutions.series.title', '产品系列'),
    description: [
      ready(
        'solutions.series.description.1',
        '多场景适配的声学材料产品矩阵，',
      ),
      ready(
        'solutions.series.description.2',
        '满足不同结构与音频需求。',
      ),
    ],
    link: readyRouteLink(
      'solutions.series.link',
      '/products/',
      '了解详情',
    ),
    items: productSeriesItems,
  },
  engineering: {
    eyebrow: ready(
      'solutions.engineering.eyebrow',
      'ENGINEERING SUPPORT',
    ),
    title: ready(
      'solutions.engineering.title',
      '工程支持与合作',
    ),
    description: [
      ready(
        'solutions.engineering.description.1',
        '从材料选型、测试验证到工艺质量验证，',
      ),
      ready(
        'solutions.engineering.description.2',
        '提供全流程技术支持与合作服务。',
      ),
    ],
    contactLink: readyRouteLink(
      'solutions.engineering.contactLink',
      '/contact/',
      '联系我们',
    ),
    backgroundImage: previewAsset(
      'solutions.engineering.preview',
      '待确认：工程支持背景图；当前为 CGI 开发预览，非最终素材',
    ),
    steps: engineeringSteps,
  },
  footer: siteFooterConfig,
};

export const solutionsEntries: ContentEntry[] = entries;
