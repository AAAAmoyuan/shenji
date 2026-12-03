import type { ContentEntry, Section, SectionKind } from '@/lib/content-types';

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

function copy(
  page: string,
  key: string,
  value: string,
  note: string,
  kind: ContentEntry['kind'] = 'text',
): ContentEntry {
  return entry(page, key, { value, status: 'ready', note, kind });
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

export const homeSections: Section[] = [
  section('home.hero', '首页', '首屏主视觉', 'media', [
    copy(
      '首页',
      'home.hero.eyebrow',
      'ADVANCED MATERIALS FOR A BETTER TOMORROW',
      '来源：首页参考图拆解，待业务确认',
    ),
    copy('首页', 'home.hero.title.line1', '以材料创新', '参考图标题，待业务确认'),
    copy(
      '首页',
      'home.hero.title.line2',
      '拓展更广阔的可能',
      '参考图标题，待业务确认',
    ),
    copy(
      '首页',
      'home.hero.description',
      '专注高性能声学材料、新型显示材料与集成电路材料，以持续的材料研发与规模化生产能力，助力客户实现产品创新与体验升级。',
      '参考图描述，待业务确认',
    ),
    ready('首页', 'home.hero.cta.primary', '探索我们的产品'),
    ready('首页', 'home.hero.cta.secondary', '了解我们的解决方案'),
    copy(
      '首页',
      'home.hero.product.name',
      "C'BASS / Acoustic Materials",
      '产品写法待 T9 统一',
    ),
    ready('首页', 'home.hero.product.label', '声学功能微球'),
    ready('首页', 'home.hero.index', '01'),
  ]),
  section('home.metrics', '首页', '企业实力数据带', 'stats', [
    ready('首页', 'home.metrics.heading', '企业实力'),
    ready('首页', 'home.metrics.1.value', '2017', 'number'),
    ready('首页', 'home.metrics.1.label', '成立年份'),
    copy(
      '首页',
      'home.metrics.2.value',
      '3亿+',
      '草稿 P029 / P049：累计研发投入',
      'number',
    ),
    ready('首页', 'home.metrics.2.label', '累计研发投入'),
    copy(
      '首页',
      'home.metrics.3.value',
      '2亿+',
      '草稿 P046 / P049：分析测试设备投入',
      'number',
    ),
    ready('首页', 'home.metrics.3.label', '分析测试设备投入'),
    copy(
      '首页',
      'home.metrics.4.value',
      '700+',
      '草稿 P041 / P068：可靠性测试批次',
      'number',
    ),
    ready('首页', 'home.metrics.4.label', '可靠性测试批次'),
    copy('首页', 'home.metrics.5.value', '10亿+', '草稿 P049：累计销售', 'number'),
    ready('首页', 'home.metrics.5.label', '累计销售'),
    copy('首页', 'home.metrics.6.value', '5年', '草稿 P033：稳定供货周期', 'number'),
    ready('首页', 'home.metrics.6.label', '稳定供货周期'),
    copy(
      '首页',
      'home.metrics.closing',
      '探索材料与声学的更多可能',
      '参考图收尾文案，待业务确认',
    ),
    ready('首页', 'home.metrics.closingCta', '了解能力与验证'),
  ]),
  section('home.products', '首页', 'BASS 产品展示区', 'cards', [
    ready('首页', 'home.products.eyebrow', 'BASS™  PRODUCTS'),
    ready('首页', 'home.products.heading', 'BASS 产品系列'),
    copy(
      '首页',
      'home.products.description',
      '面向旗舰机、折叠屏、平板与车载音响的下一代声学增强材料。',
      '参考图栏目说明，待业务确认',
    ),
    ready('首页', 'home.products.cta', '查看全部产品'),
    ready('首页', 'home.products.card.1.name', 'C-BASS'),
    ready('首页', 'home.products.card.1.nameEn', 'C-BASS™'),
    copy(
      '首页',
      'home.products.card.1.summary',
      '旗舰级声学增强微球，适用于高端手机、折叠屏与 AI 眼镜扬声器。',
      '分类摘要，待业务补充具体材料',
    ),
    ready('首页', 'home.products.card.2.name', 'V-BASS'),
    ready('首页', 'home.products.card.2.nameEn', 'V-BASS™'),
    copy(
      '首页',
      'home.products.card.2.summary',
      '中高端机型通用声学微球，体积更小、频率响应更广。',
      '分类摘要，待业务补充具体材料',
    ),
    ready('首页', 'home.products.card.3.name', 'T-BASS'),
    ready('首页', 'home.products.card.3.nameEn', 'T-BASS™'),
    copy(
      '首页',
      'home.products.card.3.summary',
      '薄片型声学材料，适用于笔记本电脑与车载音响超薄模组。',
      '基于草稿 P053 与框架内容',
    ),
  ]),
  section('home.solutions', '首页', '解决方案展示区', 'cards', [
    ready('首页', 'home.solutions.eyebrow', 'SOLUTIONS'),
    ready('首页', 'home.solutions.heading', '解决方案'),
    copy(
      '首页',
      'home.solutions.description',
      '从材料原理出发，通过声学验证与工程支持，把 BASS 微球落地到客户产品。',
      '参考图栏目说明，待业务确认',
    ),
    ready('首页', 'home.solutions.cta', '查看全部解决方案'),
    ready('首页', 'home.solutions.card.1.number', '01'),
    ready('首页', 'home.solutions.card.1.title', '产品原理'),
    ready('首页', 'home.solutions.card.1.titleEn', 'PRINCIPLE'),
    copy(
      '首页',
      'home.solutions.card.1.summary',
      'BASS 微球如何改变扬声器后腔声学环境。',
      '参考图场景文案，待业务确认',
    ),
    ready('首页', 'home.solutions.card.2.number', '02'),
    ready('首页', 'home.solutions.card.2.title', '声学表现'),
    ready('首页', 'home.solutions.card.2.titleEn', 'ACOUSTIC PERFORMANCE'),
    copy(
      '首页',
      'home.solutions.card.2.summary',
      '实测频响曲线与低频增益，可视化验证提升效果。',
      '参考图场景文案，待业务确认',
    ),
    ready('首页', 'home.solutions.card.3.number', '03'),
    ready('首页', 'home.solutions.card.3.title', '材料优势'),
    ready('首页', 'home.solutions.card.3.titleEn', 'MATERIAL ADVANTAGES'),
    copy(
      '首页',
      'home.solutions.card.3.summary',
      '球型结构、高堆密度、宽频响应——BASS 的核心竞争力。',
      '基于草稿 P053 / 合作案例',
    ),
  ]),
  section('home.process', '首页', '技术与研发流程区', 'list', [
    ready('首页', 'home.process.eyebrow', 'TECHNOLOGY & R&D'),
    ready('首页', 'home.process.heading', '技术与研发'),
    copy(
      '首页',
      'home.process.description',
      '从材料设计到量产，六个阶段持续推进材料从概念走向稳定供应。',
      '参考图栏目说明，待业务确认',
    ),
    ready('首页', 'home.process.cta', '了解我们的技术'),
    ready('首页', 'home.process.stage.1.title', '材料设计'),
    ready('首页', 'home.process.stage.1.titleEn', 'Material Design'),
    copy(
      '首页',
      'home.process.stage.1.description',
      '确定材料目标、应用要求和设计方向。',
      '参考图流程说明',
    ),
    ready('首页', 'home.process.stage.2.title', '配方开发'),
    ready('首页', 'home.process.stage.2.titleEn', 'Formulation Development'),
    copy(
      '首页',
      'home.process.stage.2.description',
      '进行配方设计、筛选和优化。',
      '参考图流程说明',
    ),
    ready('首页', 'home.process.stage.3.title', '实验验证'),
    ready('首页', 'home.process.stage.3.titleEn', 'Experimental Validation'),
    copy(
      '首页',
      'home.process.stage.3.description',
      '通过实验确认关键性能和技术假设。',
      '参考图流程说明',
    ),
    ready('首页', 'home.process.stage.4.title', '分析测试'),
    ready('首页', 'home.process.stage.4.titleEn', 'Analysis & Testing'),
    copy(
      '首页',
      'home.process.stage.4.description',
      '通过分析和测试评估材料特征与性能。',
      '参考图流程说明',
    ),
    ready('首页', 'home.process.stage.5.title', '中试平台'),
    ready('首页', 'home.process.stage.5.titleEn', 'Pilot Production'),
    copy(
      '首页',
      'home.process.stage.5.description',
      '验证放大工艺、生产流程和工艺稳定性。',
      '参考图流程说明',
    ),
    ready('首页', 'home.process.stage.6.title', '量产'),
    ready('首页', 'home.process.stage.6.titleEn', 'Mass Production'),
    copy(
      '首页',
      'home.process.stage.6.description',
      '面向稳定制造和持续交付。',
      '参考图流程说明',
    ),
    copy(
      '首页',
      'home.process.note',
      '流程结构依据参考图拆解，具体能力以实际研发为准。',
      '需业务确认六阶段均已具备',
    ),
  ]),
  section('home.about', '首页', '关于我们与基地展示区', 'media', [
    ready('首页', 'home.about.eyebrow', 'ABOUT US'),
    ready('首页', 'home.about.heading', '关于我们'),
    copy(
      '首页',
      'home.about.body',
      '深圳声玑科技有限公司以 BASS 声学增强材料为核心，为扬声器及声学模组客户提供材料选型、性能测试与应用导入支持。围绕材料配方、生产工艺与应用验证持续迭代，帮助客户在有限音腔空间内兼顾产品体积与音质表现。',
      '来源：搭建框架 7.2',
    ),
    ready('首页', 'home.about.cta', '了解更多'),
    copy(
      '首页',
      'home.about.backgroundNote',
      '背景为材料视觉示意；基地实景待补充。',
      '基地照片到位后替换 home.about.background',
    ),
    ready('首页', 'home.about.highlight.1.value', '2000 m²', 'number'),
    ready('首页', 'home.about.highlight.1.label', '生产基地面积'),
    ready('首页', 'home.about.highlight.2.value', '200 kg/月', 'number'),
    ready('首页', 'home.about.highlight.2.label', '当前月产能'),
    ready('首页', 'home.about.highlight.3.value', '700+ 批次', 'number'),
    ready('首页', 'home.about.highlight.3.label', '可靠性测试'),
  ]),
];
