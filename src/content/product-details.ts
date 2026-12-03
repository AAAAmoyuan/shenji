import type {
  ContentEntry,
  ProductDetailConfig,
  ProductDetailSubConfig,
  SeriesPageAsset,
  SeriesPageLink,
} from '@/lib/content-types';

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
  return { assetKey, status: 'ready' };
}

function previewAsset(assetKey: string, note: string): SeriesPageAsset {
  return { assetKey, status: 'pending', preview: true, note };
}

function placeholderAsset(assetKey: string | null, note: string): SeriesPageAsset {
  return { assetKey, status: 'pending', note };
}

// ──────────────────────────────────────────────────────────────────────
// 规格表固定 10 行标签
// ──────────────────────────────────────────────────────────────────────

const SPEC_LABELS = [
  '产品特性',
  'ΔF0（1cc标准工装，灌装0.3cc微球）',
  '比表面积',
  '水分含量',
  '堆密度（振实密度）',
  '硅铝质量比',
  '尺寸定制（μm）',
  '模组材质',
  '隔离网',
  '产品应用场景',
];

// ──────────────────────────────────────────────────────────────────────
// 单个型号的规格子配置
// ──────────────────────────────────────────────────────────────────────

function subConfig(
  ownerSlug: string,
  slug: string,
  model: string,
  values: Partial<Record<
    | 'productCharacteristic'
    | 'deltaF0'
    | 'specificSurfaceArea'
    | 'moistureContent'
    | 'tapDensity'
    | 'siAlRatio'
    | 'dimension'
    | 'moduleMaterial'
    | 'isolationMesh'
    | 'application',
    string | null
  >>,
): ProductDetailSubConfig {
  const mk = (field: string, v: string | null) => {
    if (v === null) return null;
    return ready(`productDetail.${ownerSlug}.specs.${slug}.${field}`, v);
  };
  return {
    slug,
    model,
    productCharacteristic: mk('productCharacteristic', values.productCharacteristic ?? '')!,
    deltaF0: mk('deltaF0', values.deltaF0 ?? '')!,
    specificSurfaceArea: mk('specificSurfaceArea', values.specificSurfaceArea ?? '')!,
    moistureContent: mk('moistureContent', values.moistureContent ?? '')!,
    tapDensity: mk('tapDensity', values.tapDensity ?? '')!,
    siAlRatio: mk('siAlRatio', values.siAlRatio ?? '')!,
    dimension: mk('dimension', values.dimension ?? '')!,
    moduleMaterial: mk('moduleMaterial', values.moduleMaterial ?? ''),
    isolationMesh: mk('isolationMesh', values.isolationMesh ?? ''),
    application: mk('application', values.application ?? '')!,
  };
}

// ──────────────────────────────────────────────────────────────────────
// 相关产品卡：3 张（C系列 / V1 / T1）
// ──────────────────────────────────────────────────────────────────────

interface RelatedSeed {
  slug: string;
  model: string;
  description: string;
  imageKey: string;
  path: string;
}

const RELATED_SEEDS: RelatedSeed[] = [
  {
    slug: 'c-series',
    model: 'C-BASS 系列',
    description: 'C2 / C1 · 球型多孔微球',
    imageKey: 'products.bassV2.cBass.material.preview',
    path: '/products/acoustic-microspheres/c-series/',
  },
  {
    slug: 'v1',
    model: 'V-BASS V1',
    description: '球型结构 · 灵活空间适配',
    imageKey: 'products.bassV2.vBass.material.preview',
    path: '/products/acoustic-microspheres/v1/',
  },
  {
    slug: 't1',
    model: 'T-BASS T1',
    description: '薄片结构 · 空间优化',
    imageKey: 'products.bassV2.tBass.material',
    path: '/products/acoustic-microspheres/t1/',
  },
];

function relatedCards(ownerSlug: string, excludeSlug?: string) {
  const seeds = excludeSlug ? RELATED_SEEDS.filter((s) => s.slug !== excludeSlug) : RELATED_SEEDS;
  return {
    eyebrow: ready(`productDetail.${ownerSlug}.related.eyebrow`, 'RELATED PRODUCT SERIES'),
    title: ready(`productDetail.${ownerSlug}.related.title`, '相关产品系列'),
    items: seeds.map((seed) => ({
      model: ready(`productDetail.${ownerSlug}.related.${seed.slug}.model`, seed.model),
      description: ready(
        `productDetail.${ownerSlug}.related.${seed.slug}.description`,
        seed.description,
      ),
      image: readyAsset(seed.imageKey),
      url: routeLink(
        `productDetail.${ownerSlug}.related.${seed.slug}.url`,
        seed.path,
        `查看 ${seed.model}`,
      ),
    })),
  };
}

// ──────────────────────────────────────────────────────────────────────
// CTA
// ──────────────────────────────────────────────────────────────────────

function productCta(ownerSlug: string) {
  return {
    title: ready(
      `productDetail.${ownerSlug}.cta.title`,
      '为您的声学设计寻找合适材料',
    ),
    description: ready(
      `productDetail.${ownerSlug}.cta.description`,
      '专业团队为您提供定制化的声学材料解决方案。',
    ),
    buttonLabel: ready(`productDetail.${ownerSlug}.cta.button`, '联系技术团队 →'),
    buttonHref: '/contact/',
    backgroundImage: previewAsset(
      'insights.cta.preview',
      'CTA 蓝色声学材料纹理，CGI 开发预览，正式素材待确认',
    ),
  };
}

// ──────────────────────────────────────────────────────────────────────
// C 系列合并：C2 + C1
// ──────────────────────────────────────────────────────────────────────

const cSeries: ProductDetailConfig = {
  slug: 'c-series',
  category: ready('productDetail.c-series.category', 'BASS产品'),
  model: ready('productDetail.c-series.model', 'C-BASS 系列'),
  products: [
    subConfig('c-series', 'c2', 'C2', {
      productCharacteristic: '球型，白色/浅粉色',
      deltaF0: '>120Hz',
      specificSurfaceArea: '>275 m²/g',
      moistureContent: '≤2%',
      tapDensity: '0.38 ± 0.02 g/mL',
      siAlRatio: '<200',
      dimension: '250-500',
      moduleMaterial: '非全钢模组；全钢模组',
      isolationMesh: '尼龙网、金属编制网、金属刻蚀网',
      application: '旗舰机 / 折叠手机',
    }),
    subConfig('c-series', 'c1', 'C1', {
      productCharacteristic: '球型，白色/浅粉色',
      deltaF0: '>120Hz',
      specificSurfaceArea: '>275 m²/g',
      moistureContent: '≤2%',
      tapDensity: '0.38 ± 0.02 g/mL',
      siAlRatio: '<200',
      dimension: '250-500',
      moduleMaterial: '非全钢模组',
      isolationMesh: '尼龙网、金属编制网、金属刻蚀网',
      application: '中高端手机 / 高端平板 / AI眼镜',
    }),
  ],
  hero: {
    breadcrumbParent: ready('productDetail.c-series.breadcrumb.parent', 'BASS产品'),
    breadcrumbParentHref: '/products/',
    breadcrumbCurrent: ready('productDetail.c-series.breadcrumb.current', 'C-BASS 声学功能微球'),
    eyebrow: ready('productDetail.c-series.eyebrow', 'ACOUSTIC MATERIALS · C-BASS'),
    title: ready('productDetail.c-series.title', 'C-BASS 声学功能微球'),
    subtitle: ready('productDetail.c-series.subtitle', '球形多孔结构 · C1 / C2 双型号'),
    description: [
      ready(
        'productDetail.c-series.description.1',
        'C-BASS 系列包含 C1 和 C2 两个球形多孔微球型号，面向中高端手机、平板、AI 眼镜及旗舰机、折叠手机等不同声学场景。',
      ),
      ready(
        'productDetail.c-series.description.2',
        '两个型号共享相同的基础材料参数（堆密度 0.38±0.02 g/mL、尺寸 250-500μm），主要差异体现在模组材质适配与目标应用场景。',
      ),
    ],
    primaryButton: ready('productDetail.c-series.action.primary', '查看技术参数 →'),
    secondaryButton: ready('productDetail.c-series.action.secondary', '咨询产品方案 →'),
    heroImage: readyAsset('products.bassV2.cBass.material.preview'),
  },
  specs: {
    eyebrow: ready('productDetail.c-series.specs.eyebrow', 'PRODUCT SPECIFICATIONS'),
    title: ready('productDetail.c-series.specs.title', '产品规格'),
    intro: [
      ready(
        'productDetail.c-series.specs.intro.1',
        '以下为 C-BASS 系列 C2 / C1 两个型号的正式规格参数，数据来自产品技术资料。',
      ),
    ],
    summaryItems: [
      {
        icon: 'material',
        title: ready('productDetail.c-series.specs.summary.1.title', '材料类型'),
        description: ready('productDetail.c-series.specs.summary.1.description', '球型多孔微球，白色 / 浅粉色'),
      },
      {
        icon: 'frequency',
        title: ready('productDetail.c-series.specs.summary.2.title', 'ΔF0 表现'),
        description: ready('productDetail.c-series.specs.summary.2.description', '>120Hz（1cc 标准工装）'),
      },
      {
        icon: 'standard',
        title: ready('productDetail.c-series.specs.summary.3.title', '堆密度'),
        description: ready('productDetail.c-series.specs.summary.3.description', '0.38 ± 0.02 g/mL'),
      },
    ],
    specLabels: SPEC_LABELS,
  },
  applications: {
    eyebrow: ready('productDetail.c-series.applications.eyebrow', 'TYPICAL APPLICATIONS'),
    title: ready('productDetail.c-series.applications.title', '典型应用'),
    items: [
      {
        title: ready('productDetail.c-series.applications.1.title', '智能手机'),
        description: ready('productDetail.c-series.applications.1.description', '面向中高端 / 旗舰 / 折叠手机的声学优化。'),
        image: placeholderAsset('products.bassV2.cBass.app.1.image', '待确认：智能手机应用图'),
        url: { href: null, status: 'pending', behavior: 'disabled', note: '待确认' },
      },
      {
        title: ready('productDetail.c-series.applications.2.title', '平板 / AI眼镜'),
        description: ready('productDetail.c-series.applications.2.description', '支持高端平板与 AI 眼镜轻量化声学设计。'),
        image: placeholderAsset('products.bassV2.cBass.app.2.image', '待确认：平板 / AI眼镜应用图'),
        url: { href: null, status: 'pending', behavior: 'disabled', note: '待确认' },
      },
      {
        title: ready('productDetail.c-series.applications.3.title', '穿戴 / 便携'),
        description: ready('productDetail.c-series.applications.3.description', '适配穿戴设备与便携音响。'),
        image: placeholderAsset('products.bassV2.cBass.app.3.image', '待确认：穿戴应用图'),
        url: { href: null, status: 'pending', behavior: 'disabled', note: '待确认' },
      },
    ],
  },
  related: relatedCards('c-series'),
  cta: productCta('c-series'),
};

// ──────────────────────────────────────────────────────────────────────
// V1
// ──────────────────────────────────────────────────────────────────────

const v1: ProductDetailConfig = {
  slug: 'v1',
  category: ready('productDetail.v1.category', 'BASS产品'),
  model: ready('productDetail.v1.model', 'V-BASS V1'),
  products: [
    subConfig('v1', 'v1', 'V1', {
      productCharacteristic: '球型，白色/浅粉色',
      deltaF0: '>120Hz',
      specificSurfaceArea: '>275 m²/g',
      moistureContent: '≤2%',
      tapDensity: '0.56 ± 0.02 g/mL',
      siAlRatio: '<200',
      dimension: '150-350',
      moduleMaterial: '非全钢模组',
      isolationMesh: '尼龙网',
      application: '中低端手机 / 平板 / 电脑 / 音响',
    }),
  ],
  hero: {
    breadcrumbParent: ready('productDetail.v1.breadcrumb.parent', 'BASS产品'),
    breadcrumbParentHref: '/products/',
    breadcrumbCurrent: ready('productDetail.v1.breadcrumb.current', 'V-BASS 声学功能微球'),
    eyebrow: ready('productDetail.v1.eyebrow', 'ACOUSTIC MATERIALS · V1'),
    title: ready('productDetail.v1.title', 'V-BASS V1 声学功能微球'),
    subtitle: ready('productDetail.v1.subtitle', '球形结构 · 灵活空间适配'),
    description: [
      ready(
        'productDetail.v1.description.1',
        'V-BASS V1 是球形多孔微球方案，堆密度高于 C 系列（0.56±0.02 g/mL），尺寸 150-350μm，适合更大填充密度需求的声学模组。',
      ),
    ],
    primaryButton: ready('productDetail.v1.action.primary', '查看技术参数 →'),
    secondaryButton: ready('productDetail.v1.action.secondary', '咨询产品方案 →'),
    heroImage: readyAsset('products.bassV2.vBass.material.preview'),
  },
  specs: {
    eyebrow: ready('productDetail.v1.specs.eyebrow', 'PRODUCT SPECIFICATIONS'),
    title: ready('productDetail.v1.specs.title', '产品规格'),
    intro: [
      ready(
        'productDetail.v1.specs.intro.1',
        '以下为 V-BASS V1 的正式规格参数，数据来自产品技术资料。',
      ),
    ],
    summaryItems: [
      {
        icon: 'material',
        title: ready('productDetail.v1.specs.summary.1.title', '材料类型'),
        description: ready('productDetail.v1.specs.summary.1.description', '球型多孔微球'),
      },
      {
        icon: 'frequency',
        title: ready('productDetail.v1.specs.summary.2.title', 'ΔF0 表现'),
        description: ready('productDetail.v1.specs.summary.2.description', '>120Hz（1cc 标准工装）'),
      },
      {
        icon: 'standard',
        title: ready('productDetail.v1.specs.summary.3.title', '堆密度'),
        description: ready('productDetail.v1.specs.summary.3.description', '0.56 ± 0.02 g/mL'),
      },
    ],
    specLabels: SPEC_LABELS,
  },
  applications: {
    eyebrow: ready('productDetail.v1.applications.eyebrow', 'TYPICAL APPLICATIONS'),
    title: ready('productDetail.v1.applications.title', '典型应用'),
    items: [
      {
        title: ready('productDetail.v1.applications.1.title', '移动终端'),
        description: ready('productDetail.v1.applications.1.description', '面向紧凑型声学模组的灵活适配。'),
        image: placeholderAsset('products.bassV2.vBass.app.1.image', '待确认：移动终端应用图'),
        url: { href: null, status: 'pending', behavior: 'disabled', note: '待确认' },
      },
      {
        title: ready('productDetail.v1.applications.2.title', '电脑 / 平板'),
        description: ready('productDetail.v1.applications.2.description', '适配更大内部空间的声学布局。'),
        image: placeholderAsset('products.bassV2.vBass.app.2.image', '待确认：电脑 / 平板应用图'),
        url: { href: null, status: 'pending', behavior: 'disabled', note: '待确认' },
      },
      {
        title: ready('productDetail.v1.applications.3.title', '智能音响'),
        description: ready('productDetail.v1.applications.3.description', '支持更紧密填充的声学结构。'),
        image: placeholderAsset('products.bassV2.vBass.app.3.image', '待确认：智能音响应用图'),
        url: { href: null, status: 'pending', behavior: 'disabled', note: '待确认' },
      },
    ],
  },
  related: relatedCards('v1'),
  cta: productCta('v1'),
};

// ──────────────────────────────────────────────────────────────────────
// T1
// ──────────────────────────────────────────────────────────────────────

const t1: ProductDetailConfig = {
  slug: 't1',
  category: ready('productDetail.t1.category', 'BASS产品'),
  model: ready('productDetail.t1.model', 'T-BASS T1'),
  products: [
    subConfig('t1', 't1', 'T1', {
      productCharacteristic: '薄片状，白色/浅粉色',
      deltaF0: '>100Hz',
      specificSurfaceArea: '>200 m²/g',
      moistureContent: '≤2%',
      tapDensity: '0.40 ± 0.05 g/mL',
      siAlRatio: '<200',
      dimension: '1000-5000',
      moduleMaterial: null,
      isolationMesh: null,
      application: '电脑 / 音响',
    }),
  ],
  hero: {
    breadcrumbParent: ready('productDetail.t1.breadcrumb.parent', 'BASS产品'),
    breadcrumbParentHref: '/products/',
    breadcrumbCurrent: ready('productDetail.t1.breadcrumb.current', 'T-BASS 声学功能薄片'),
    eyebrow: ready('productDetail.t1.eyebrow', 'ACOUSTIC MATERIALS · T1'),
    title: ready('productDetail.t1.title', 'T-BASS T1 声学功能薄片'),
    subtitle: ready('productDetail.t1.subtitle', '薄片结构 · 空间优化'),
    description: [
      ready(
        'productDetail.t1.description.1',
        'T-BASS T1 是薄片形态的声学功能材料，堆密度 0.40±0.05 g/mL、尺寸 1000-5000μm，ΔF0>100Hz，面向电脑与音响设备的内部声学空间优化。',
      ),
    ],
    primaryButton: ready('productDetail.t1.action.primary', '查看技术参数 →'),
    secondaryButton: ready('productDetail.t1.action.secondary', '咨询产品方案 →'),
    heroImage: readyAsset('products.bassV2.tBass.material'),
  },
  specs: {
    eyebrow: ready('productDetail.t1.specs.eyebrow', 'PRODUCT SPECIFICATIONS'),
    title: ready('productDetail.t1.specs.title', '产品规格'),
    intro: [
      ready(
        'productDetail.t1.specs.intro.1',
        '以下为 T-BASS T1 的正式规格参数，数据来自产品技术资料。模组材质与隔离网项暂未提供，显示为 "—"。',
      ),
    ],
    summaryItems: [
      {
        icon: 'material',
        title: ready('productDetail.t1.specs.summary.1.title', '材料类型'),
        description: ready('productDetail.t1.specs.summary.1.description', '薄片，白色/浅粉色'),
      },
      {
        icon: 'frequency',
        title: ready('productDetail.t1.specs.summary.2.title', 'ΔF0 表现'),
        description: ready('productDetail.t1.specs.summary.2.description', '>100Hz（1cc 标准工装）'),
      },
      {
        icon: 'standard',
        title: ready('productDetail.t1.specs.summary.3.title', '堆密度'),
        description: ready('productDetail.t1.specs.summary.3.description', '0.40 ± 0.05 g/mL'),
      },
    ],
    specLabels: SPEC_LABELS,
  },
  applications: {
    eyebrow: ready('productDetail.t1.applications.eyebrow', 'TYPICAL APPLICATIONS'),
    title: ready('productDetail.t1.applications.title', '典型应用'),
    items: [
      {
        title: ready('productDetail.t1.applications.1.title', '电脑设备'),
        description: ready('productDetail.t1.applications.1.description', '面向设备内部空间的声学布局。'),
        image: placeholderAsset('products.bassV2.tBass.app.1.image', '待确认：电脑设备应用图'),
        url: { href: null, status: 'pending', behavior: 'disabled', note: '待确认' },
      },
      {
        title: ready('productDetail.t1.applications.2.title', '智能音响'),
        description: ready('productDetail.t1.applications.2.description', '适配设备内部声学结构。'),
        image: placeholderAsset('products.bassV2.tBass.app.2.image', '待确认：智能音响应用图'),
        url: { href: null, status: 'pending', behavior: 'disabled', note: '待确认' },
      },
      {
        title: ready('productDetail.t1.applications.3.title', '音频设备'),
        description: ready('productDetail.t1.applications.3.description', '支持薄片材料的集成探索。'),
        image: placeholderAsset('products.bassV2.tBass.app.3.image', '待确认：音频设备应用图'),
        url: { href: null, status: 'pending', behavior: 'disabled', note: '待确认' },
      },
    ],
  },
  related: relatedCards('t1'),
  cta: productCta('t1'),
};

// ──────────────────────────────────────────────────────────────────────

export const productDetailConfigs: Record<string, ProductDetailConfig> = {
  'c-series': cSeries,
  v1,
  t1,
};

export function getProductDetailConfig(grade: string): ProductDetailConfig {
  const config = productDetailConfigs[grade];
  if (!config) {
    throw new Error(`[product-details] Unknown grade: ${grade}`);
  }
  return config;
}

export { entries as productDetailEntries };
