export interface InsightsArticleData {
  slug: string;
  title: string;
  categoryKey: string;
  category: string;
  date: string | null;
  excerpt: string;
  body: string[];
  index: string;
  isTopic?: boolean;
}

export const ALL_ARTICLES: InsightsArticleData[] = [
  {
    slug: 'acoustics-performance-cavity',
    title: '多孔声学材料如何优化有限腔室内的低频表现',
    categoryKey: 'tech',
    category: '技术洞察',
    date: '2026.10.12',
    excerpt:
      '通过多孔结构与声学耦合设计，声玑科技的声学增强材料在有限腔室空间内实现更优的低频响应与音质表现。',
    body: [
      '扬声器的低频表现往往受限于音腔容积。在手机、平板、穿戴设备等小型终端中，音腔空间被大幅压缩，传统声学材料难以满足频率响应要求。',
      'BASS 微球以球型多孔结构提供了更高的堆密度与更优的声学耦合效率，在有限空间内显著提升等效容积，实现更深的下潜与更干净的低频输出。',
      '本文通过实测频响曲线与基准方案的对比，量化展示 BASS 材料对有限腔室声学性能的提升幅度，并探讨孔径分布、球型度与声学增益之间的关系。',
    ],
    index: '/insights/',
  },
  {
    slug: 'bass-speaker-practice',
    title: 'BASS 材料在智能手机扬声器中的应用实践',
    categoryKey: 'application',
    category: '应用实践',
    date: '2026.09.28',
    excerpt:
      '通过材料结构优化，在更小的音腔空间内实现更好的低频表现与更清晰的声音体验。',
    body: [
      '旗舰级智能手机的扬声器模组长期面临一个矛盾：用户追求更薄的机身与更大的屏幕，留给音腔的空间却越来越小。',
      'BASS 微球在声学后腔内的应用，为这一矛盾提供了可量产的解决方案。以某旗舰机型为例，采用 BASS 材料后，在相同音腔容积下低频下潜提升超过 120Hz。',
      '本文分享从方案设计、材料选型、模组整合到量产验证的完整落地过程，以及声学指标与用户主观听感之间的量化对照。',
    ],
    index: '/insights/',
  },
  {
    slug: 'shengji-partnership',
    title: '声玑科技与行业伙伴达成深度合作',
    categoryKey: 'company',
    category: '企业动态',
    date: '2026.09.15',
    excerpt:
      '共同推动新一代声学材料在智能穿戴及可穿戴设备中的应用落地。',
    body: [
      '近日，声玑科技与多家终端品牌、声学模组厂商签署战略合作协议，围绕智能手表、AI 眼镜、TWS 耳机等可穿戴场景开展联合研发。',
      '合作方将共同推进 BASS 微球在穿戴设备声学模组中的材料验证与工艺整合，预计首批落地产品将于 2027 年第一季度上市。',
    ],
    index: '/insights/',
  },
  {
    slug: 'bass-speaker-solution',
    title: '面向音响设备的高性能声学材料方案',
    categoryKey: 'application',
    category: '应用实践',
    date: '2026.08.20',
    excerpt:
      '针对智能音箱、便携音响等应用场景，提供更稳定的声学性能与更一致的量产方案。',
    body: [
      '智能音箱与便携音响对声学材料的要求不同于手机扬声器。更大的音腔容积、更高的功率负载与更复杂的声学环境，对材料的热稳定性与长周期一致性提出了更高标准。',
      'T-BASS 薄片材料针对音响设备场景优化了堆密度与纤维层结构，在大功率持续输出下保持稳定的声学性能，同时满足超薄模组的空间约束。',
    ],
    index: '/insights/',
  },
  {
    slug: 'acoustic-structure-performance',
    title: '从材料结构看声学性能优化',
    categoryKey: 'tech',
    category: '技术洞察',
    date: '2026.08.05',
    excerpt:
      '解析多孔结构、孔径分布与声学耦合关系，探讨未来材料设计方向。',
    body: [
      '声学材料的性能与其微观结构密切相关。球型度、堆密度、孔径分布、孔隙率——每一个参数都会影响声学耦合效率与频率响应曲线。',
      '本文从材料学与声学两个视角出发，系统梳理了 BASS 微球的结构参数与声学性能之间的定量关系，并结合实测数据探讨下一代声学增强材料的设计方向。',
    ],
    index: '/insights/',
  },
];

export const ALL_TOPICS: InsightsArticleData[] = [
  {
    slug: 'material-technology',
    title: '材料技术',
    categoryKey: 'topic',
    category: '专题洞察',
    date: null,
    excerpt: '多孔结构、材料配方与工艺创新。',
    body: [
      '材料是一切性能的基础。BASS 微球的核心竞争力来自于对球型结构、孔径分布与堆密度的精准控制。',
      '本专题汇集了声玑科技在声学材料领域的技术积累，包括微球制备工艺、结构表征方法、声学性能评估体系等方面的原创成果。',
    ],
    index: '/insights/',
    isTopic: true,
  },
  {
    slug: 'application-scenarios',
    title: '应用场景',
    categoryKey: 'topic',
    category: '专题洞察',
    date: null,
    excerpt: '智能终端、穿戴设备、音响与办公设备。',
    body: [
      '从旗舰手机到折叠屏，从智能手表到车载音响——BASS 微球正在为越来越多的终端产品带来声学性能提升。',
      '本专题按应用场景分类，系统展示 BASS 材料在不同终端中的落地案例与性能数据。',
    ],
    index: '/insights/',
    isTopic: true,
  },
  {
    slug: 'industry-trends',
    title: '行业趋势',
    categoryKey: 'topic',
    category: '专题洞察',
    date: null,
    excerpt: '声学材料发展趋势与市场洞察。',
    body: [
      '消费电子对声学体验的要求不断提升，声学增强材料正从高端旗舰向中高端机型渗透。',
      '本专题跟踪声学材料行业的技术演进路线、市场格局变化与政策动向，帮助读者把握行业脉搏。',
    ],
    index: '/insights/',
    isTopic: true,
  },
];

export function getInsightsContent(slug: string): InsightsArticleData | null {
  return (
    ALL_ARTICLES.find((a) => a.slug === slug) ??
    ALL_TOPICS.find((t) => t.slug === slug) ??
    null
  );
}

export function getAllInsightsSlugs(): string[] {
  return [...ALL_ARTICLES.map((a) => a.slug), ...ALL_TOPICS.map((t) => t.slug)];
}
