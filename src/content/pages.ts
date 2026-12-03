import type {
  ContentEntry,
  PageContent,
  Section,
  SectionKind,
} from '@/lib/content-types';
import { homeSections } from './home';

function entry(
  page: string,
  key: string,
  overrides: Partial<ContentEntry> = {},
): ContentEntry {
  return {
    key,
    value: '',
    status: 'pending',
    page,
    kind: 'text',
    en: { value: '', status: 'pending' },
    ...overrides,
  };
}

function ready(
  page: string,
  key: string,
  value: string,
  kind: ContentEntry['kind'] = 'text',
): ContentEntry {
  return {
    key,
    value,
    status: 'ready',
    page,
    kind,
    en: { value: '', status: 'pending' },
  };
}

function section(
  id: string,
  page: string,
  title: string,
  kind: SectionKind,
  entries: ContentEntry[],
): Section {
  return {
    id,
    title: ready(page, `${id}.title`, title),
    kind,
    entries,
  };
}

export const pageContents: PageContent[] = [
  {
    id: 'home',
    path: '/',
    title: ready('首页', 'home.title', '首页'),
    purpose: ready('首页', 'home.purpose', '你是谁、做什么'),
    description: ready(
      '首页',
      'home.description',
      '声玑科技企业官网首页。',
    ),
    sections: homeSections,
    en: { status: 'pending', path: '/en/' },
  },
  {
    id: 'products',
    path: '/products/',
    title: ready('Bass产品', 'products.title', 'Bass产品'),
    purpose: ready('Bass产品', 'products.purpose', '我们有哪些 BASS 声学材料'),
    description: ready(
      'Bass产品',
      'products.description',
      'BASS 产品系列：C-BASS、V-BASS、T-BASS 的材料形态、结构特点与产品说明。',
    ),
    sections: [
      section('products.hero', 'Bass产品', '产品系列首屏', 'media', [
        ready('Bass产品', 'products.hero.note', 'BASS 产品系列 Hero'),
      ]),
      section('products.cBass', 'Bass产品', 'C-BASS 系列行', 'cards', [
        ready('Bass产品', 'products.cBass.note', 'C-BASS 介绍、材料图与四张应用卡片'),
      ]),
      section('products.vBass', 'Bass产品', 'V-BASS 系列行', 'cards', [
        ready('Bass产品', 'products.vBass.note', 'V-BASS 介绍、材料图与四张应用卡片'),
      ]),
      section('products.tBass', 'Bass产品', 'T-BASS 系列行', 'cards', [
        ready('Bass产品', 'products.tBass.note', 'T-BASS 介绍、薄片材料图与四张应用卡片'),
      ]),
      section('products.footer', 'Bass产品', '页面 Footer', 'text', [
        ready('Bass产品', 'products.footer.note', '深色图片 Footer：品牌、导航、工具与版权'),
      ]),
    ],
    en: { status: 'pending', path: '/en/products/' },
  },
  {
    id: 'solutions',
    path: '/solutions/',
    title: ready('解决方案', 'solutions.title', '解决方案'),
    purpose: ready('解决方案', 'solutions.purpose', '材料解决什么行业问题'),
    description: ready(
      '解决方案',
      'solutions.description',
      '声学材料解决方案：产品原理、材料优势、应用场景、产品系列与工程支持。',
    ),
    sections: [
      section('solutions.hero', '解决方案', '解决方案首屏', 'media', [
        ready('解决方案', 'solutions.hero.note', '声学材料解决方案 Hero'),
      ]),
      section('solutions.principle', '解决方案', '产品原理', 'cards', [
        ready('解决方案', 'solutions.principle.note', '三张原理步骤卡片'),
      ]),
      section('solutions.advantages', '解决方案', '材料优势', 'cards', [
        ready('解决方案', 'solutions.advantages.note', '薄片材料图与四项优势'),
      ]),
      section('solutions.applications', '解决方案', '应用场景', 'cards', [
        ready('解决方案', 'solutions.applications.note', '四张应用场景卡片'),
      ]),
      section('solutions.productSeries', '解决方案', '产品系列', 'cards', [
        ready('解决方案', 'solutions.productSeries.note', 'C-BASS / V-BASS / T-BASS 三张卡片'),
      ]),
      section('solutions.engineering', '解决方案', '工程支持与合作', 'list', [
        ready('解决方案', 'solutions.engineering.note', '五步工程支持流程'),
      ]),
      section('solutions.footer', '解决方案', '页面 Footer', 'text', [
        ready('解决方案', 'solutions.footer.note', '深色 Footer：品牌、导航、工具与版权'),
      ]),
    ],
    en: { status: 'pending', path: '/en/solutions/' },
  },
  {
    id: 'technology',
    path: '/technology/',
    title: ready('技术与研发', 'technology.title', '技术与研发'),
    purpose: ready('技术与研发', 'technology.purpose', '我们如何开发这些材料'),
    description: ready(
      '技术与研发',
      'technology.description',
      '技术与研发栏目：材料开发流程与研发成果。',
    ),
    sections: [
      section('technology.chain', '技术与研发', '六环节链', 'list', [
        entry('技术与研发', 'technology.stage.1', { kind: 'list', note: '环节名称待定' }),
        entry('技术与研发', 'technology.stage.2', { kind: 'list', note: '环节名称待定' }),
        entry('技术与研发', 'technology.stage.3', { kind: 'list', note: '环节名称待定' }),
        entry('技术与研发', 'technology.stage.4', { kind: 'list', note: '环节名称待定' }),
        entry('技术与研发', 'technology.stage.5', { kind: 'list', note: '环节名称待定' }),
        entry('技术与研发', 'technology.stage.6', { kind: 'list', note: '环节名称待定' }),
      ]),
    ],
    en: { status: 'pending', path: '/en/technology/' },
  },
  {
    id: 'capabilities',
    path: '/capabilities/',
    title: ready('能力与验证', 'capabilities.title', '能力与验证'),
    purpose: ready(
      '能力与验证',
      'capabilities.purpose',
      '能否稳定开发、验证、中试与量产',
    ),
    description: ready(
      '能力与验证',
      'capabilities.description',
      '能力与验证栏目：分析测试、质量与供应能力。',
    ),
    sections: [
      section('capabilities.platforms', '能力与验证', '分析测试平台', 'text', [
        entry('能力与验证', 'capabilities.platforms.detail', {
          note: '平台设备与测试能力待整理',
        }),
      ]),
      section('capabilities.capacity', '能力与验证', '生产与供应能力', 'stats', [
        entry('能力与验证', 'capabilities.capacity.detail', {
          note: '产能、批次与基地信息待确认口径',
        }),
      ]),
    ],
    en: { status: 'pending', path: '/en/capabilities/' },
  },
  {
    id: 'about',
    path: '/about/',
    title: ready('关于我们', 'about.title', '关于我们'),
    purpose: ready('关于我们', 'about.purpose', '我们是谁'),
    description: ready(
      '关于我们',
      'about.description',
      '关于我们：发展历程、公司介绍、核心团队、政府与企业支持与设备投入。',
    ),
    sections: [
      section('about.hero', '关于我们', '关于我们首屏', 'media', [
        ready('关于我们', 'about.hero.note', '深色 Hero：ABOUT US、关于我们与公司名称'),
      ]),
      section('about.history', '关于我们', '发展历程', 'list', [
        ready('关于我们', 'about.history.note', '六节点时间线与右侧发展历程图'),
      ]),
      section('about.profile', '关于我们', '公司介绍', 'text', [
        ready('关于我们', 'about.profile.note', '公司介绍文案、了解更多按钮与前台图片'),
      ]),
      section('about.team', '关于我们', '核心团队', 'cards', [
        ready('关于我们', 'about.team.note', '四张团队成员卡片'),
      ]),
      section('about.support', '关于我们', '政府与企业支持', 'list', [
        ready('关于我们', 'about.support.note', '三列表格与三条支持记录'),
      ]),
      section('about.equipment', '关于我们', '设备投入', 'cards', [
        ready('关于我们', 'about.equipment.note', '四列两行设备图片网格'),
      ]),
      section('about.footer', '关于我们', '页面 Footer', 'text', [
        ready('关于我们', 'about.footer.note', '深色 Footer：品牌、导航、工具与版权'),
      ]),
    ],
    en: { status: 'pending', path: '/en/about/' },
  },
  {
    id: 'insights',
    path: '/insights/',
    title: ready('新闻与洞察', 'insights.title', '新闻与洞察'),
    purpose: ready('新闻与洞察', 'insights.purpose', '我们正在做什么、研究什么'),
    description: ready(
      '新闻与洞察',
      'insights.description',
      '新闻与洞察：精选资讯、最新文章、专题洞察与行业趋势。',
    ),
    sections: [
      section('insights.hero', '新闻与洞察', '新闻与洞察首屏', 'media', [
        ready(
          '新闻与洞察',
          'insights.hero.note',
          '深色 Hero：NEWS & INSIGHTS、新闻与洞察与两行描述',
        ),
      ]),
      section('insights.breadcrumb', '新闻与洞察', '面包屑', 'text', [
        ready('新闻与洞察', 'insights.breadcrumb.note', '首页 › 新闻与洞察'),
      ]),
      section('insights.discover', '新闻与洞察', '内容分类与精选资讯', 'cards', [
        ready(
          '新闻与洞察',
          'insights.discover.note',
          '四项分类与左图右文精选资讯卡',
        ),
      ]),
      section('insights.latest', '新闻与洞察', '最新资讯', 'cards', [
        ready('新闻与洞察', 'insights.latest.note', '四张最新资讯卡'),
      ]),
      section('insights.topics', '新闻与洞察', '专题洞察', 'cards', [
        ready('新闻与洞察', 'insights.topics.note', '三张宽幅专题卡'),
      ]),
      section('insights.cta', '新闻与洞察', '行业洞察 CTA', 'text', [
        ready('新闻与洞察', 'insights.cta.note', '深色 CTA：获取更多行业洞察'),
      ]),
      section('insights.footer', '新闻与洞察', '页面 Footer', 'text', [
        ready(
          '新闻与洞察',
          'insights.footer.note',
          '深色 Footer：品牌说明、导航、工具、政策与社交链接',
        ),
      ]),
    ],
    en: { status: 'pending', path: '/en/insights/' },
  },
  {
    id: 'contact',
    path: '/contact/',
    title: ready('联系我们', 'contact.title', '联系我们'),
    purpose: ready('联系我们', 'contact.purpose', '如何建立业务联系'),
    description: ready(
      '联系我们',
      'contact.description',
      '联系我们：联系方式、在线留言、合作咨询与办公地点。',
    ),
    sections: [
      section('contact.hero', '联系我们', '联系我们首屏', 'media', [
        ready(
          '联系我们',
          'contact.hero.note',
          '深色 Hero：CONTACT US、联系我们、描述与公司名称',
        ),
      ]),
      section('contact.details', '联系我们', '联系方式', 'list', [
        ready(
          '联系我们',
          'contact.details.note',
          '四条联系信息与右侧办公环境图',
        ),
      ]),
      section('contact.message', '联系我们', '在线留言', 'text', [
        ready(
          '联系我们',
          'contact.message.note',
          '五字段留言表单与示意地图卡片',
        ),
      ]),
      section('contact.cooperation', '联系我们', '合作咨询', 'cards', [
        ready('联系我们', 'contact.cooperation.note', '四项合作咨询入口'),
      ]),
      section('contact.cta', '联系我们', '联系 CTA', 'text', [
        ready('联系我们', 'contact.cta.note', '深色圆角 CTA 横幅'),
      ]),
      section('contact.footer', '联系我们', '页面 Footer', 'text', [
        ready(
          '联系我们',
          'contact.footer.note',
          '深色 Footer：品牌、导航、工具与版权',
        ),
      ]),
    ],
    en: { status: 'pending', path: '/en/contact/' },
  },
];
