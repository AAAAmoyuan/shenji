import type { PageId } from './routes';

export type ContentStatus = 'pending' | 'ready';

export type PlaceholderKind =
  | 'image'
  | 'text'
  | 'number'
  | 'list'
  | 'document'
  | 'logo';

export interface EntryTranslation {
  value: string;
  status: ContentStatus;
  note?: string;
}

export interface ContentEntry {
  key: string;
  value: string;
  status: ContentStatus;
  page: string;
  note?: string;
  kind?: PlaceholderKind;
  en?: EntryTranslation;
}

export type SectionKind = 'text' | 'stats' | 'cards' | 'list' | 'media';

export interface Section {
  id: string;
  title: ContentEntry;
  kind: SectionKind;
  entries: ContentEntry[];
}

export interface PageContent {
  id: PageId;
  path: string;
  title: ContentEntry;
  purpose: ContentEntry;
  description: ContentEntry;
  sections: Section[];
  en: {
    status: ContentStatus;
    path: string;
  };
}

export type ConfigStatus = 'ready' | 'pending';

export interface SeriesPageAsset {
  assetKey: string | null;
  status: ConfigStatus;
  preview?: boolean;
  note?: string;
}

export interface SeriesPageLink {
  href: string | null;
  status: ConfigStatus;
  behavior: 'link' | 'disabled' | 'decorative';
  label?: ContentEntry;
  note?: string;
}

export interface SeriesRowConfig {
  id: string;
  tone: 'light' | 'cool';
  code: string;
  name: ContentEntry;
  subtitle: ContentEntry;
  description: ContentEntry[];
  materialImage: SeriesPageAsset;
  materialCaption: ContentEntry;
  detailLink: SeriesPageLink;
}

export interface SeriesHeroConfig {
  eyebrow: ContentEntry;
  title: ContentEntry;
  description: ContentEntry[];
  backgroundImage: SeriesPageAsset;
  backgroundPosition: {
    value: string;
    status: ConfigStatus;
    note?: string;
  };
  overlay: {
    status: ConfigStatus;
    note?: string;
  };
}

export interface FooterNavItem {
  label: ContentEntry;
  href: string;
}

export interface FooterSocialLink {
  label: ContentEntry;
  link: SeriesPageLink;
}

export interface SeriesFooterConfig {
  backgroundImage: SeriesPageAsset;
  brand: {
    name: ContentEntry;
    nameEn: ContentEntry;
    logoNote: ContentEntry;
  };
  tagline?: ContentEntry;
  nav: FooterNavItem[];
  utilities: {
    search: SeriesPageLink;
    languageCn: ContentEntry;
    languageEn: ContentEntry;
    languageSwitchNote: ContentEntry;
  };
  policyLinks?: FooterNavItem[];
  socialLinks?: FooterSocialLink[];
  copyright: ContentEntry;
}

/** 六个页面统一 Footer 的配置类型别名；与既有 SeriesFooterConfig 兼容。 */
export type GlobalFooterConfig = SeriesFooterConfig;

export interface BassSeriesPageV2 {
  hero: SeriesHeroConfig;
  rows: SeriesRowConfig[];
  footer: SeriesFooterConfig;
}

export interface SolutionsHeroConfig {
  eyebrow: ContentEntry;
  title: ContentEntry;
  subtitle: ContentEntry;
  description: ContentEntry;
  backgroundImage: SeriesPageAsset;
  backgroundPosition: {
    value: string;
    status: ConfigStatus;
    note?: string;
  };
  overlay: {
    status: ConfigStatus;
    note?: string;
  };
}

export interface PrincipleStep {
  title: ContentEntry;
  description: ContentEntry[];
  image: SeriesPageAsset;
}

export interface SolutionsPrincipleConfig {
  eyebrow: ContentEntry;
  title: ContentEntry;
  description: ContentEntry[];
  link: SeriesPageLink;
  steps: PrincipleStep[];
}

export interface AdvantageItem {
  title: ContentEntry;
  description: ContentEntry[];
  icon: SeriesPageAsset;
}

export interface SolutionsAdvantagesConfig {
  eyebrow: ContentEntry;
  title: ContentEntry;
  description: ContentEntry;
  link: SeriesPageLink;
  featureImage: SeriesPageAsset;
  items: AdvantageItem[];
}

export interface SolutionsApplicationItem {
  title: ContentEntry;
  description: ContentEntry;
  image: SeriesPageAsset;
  link: SeriesPageLink;
}

export interface SolutionsApplicationsConfig {
  eyebrow: ContentEntry;
  title: ContentEntry;
  description: ContentEntry;
  link: SeriesPageLink;
  items: SolutionsApplicationItem[];
}

export interface SolutionsProductSeriesItem {
  title: ContentEntry;
  subtitle: ContentEntry;
  image: SeriesPageAsset;
  link: SeriesPageLink;
}

export interface SolutionsProductSeriesConfig {
  eyebrow: ContentEntry;
  title: ContentEntry;
  description: ContentEntry[];
  link: SeriesPageLink;
  items: SolutionsProductSeriesItem[];
}

export interface EngineeringStep {
  title: ContentEntry;
  description: ContentEntry;
  icon: SeriesPageAsset;
}

export interface SolutionsEngineeringConfig {
  eyebrow: ContentEntry;
  title: ContentEntry;
  description: ContentEntry[];
  contactLink: SeriesPageLink;
  backgroundImage: SeriesPageAsset;
  steps: EngineeringStep[];
}

export interface SolutionsPageConfig {
  hero: SolutionsHeroConfig;
  principle: SolutionsPrincipleConfig;
  acousticPerformance: AcousticPerformanceConfig;
  advantages: SolutionsAdvantagesConfig;
  applications: SolutionsApplicationsConfig;
  productSeries: SolutionsProductSeriesConfig;
  engineering: SolutionsEngineeringConfig;
  footer: SeriesFooterConfig;
}

// 声学表现区块 —— 纯数据驱动，不用 ContentEntry（折线点是数值）
export interface AcousticChartPoint { x: number; y: number }
export interface AcousticChartSeries {
  label: string;
  color: string;
  dashed: boolean;
  points: AcousticChartPoint[];
}
export interface AcousticChartAnnotation {
  frequency: number;
  label: string;
  textAnchor: 'start' | 'end' | 'middle';
  yOffset?: number;
}
export interface AcousticChartConfig {
  title: string;
  description: string;
  yUnit: string;
  yRange: [number, number];
  yTicks: number[];
  xRange: [number, number];
  xTicksHz: number[];
  series: AcousticChartSeries[];
  annotations: AcousticChartAnnotation[];
}
export interface AcousticPerformanceConfig {
  eyebrow: string;
  title: string;
  intro: string;
  footerNote: string;
  charts: AcousticChartConfig[];
}

export interface AboutHeroConfig {
  eyebrow: ContentEntry;
  title: ContentEntry;
  subtitle: ContentEntry;
  companyName: ContentEntry;
  backgroundImage: SeriesPageAsset;
  backgroundPosition: {
    value: string;
    status: ConfigStatus;
    note?: string;
  };
  overlay: {
    status: ConfigStatus;
    note?: string;
  };
}

export interface AboutTimelineItem {
  year: ContentEntry;
  text: ContentEntry;
}

export interface AboutHistoryConfig {
  number: ContentEntry;
  title: ContentEntry;
  english: ContentEntry;
  intro: ContentEntry[];
  timeline: AboutTimelineItem[];
  image: SeriesPageAsset;
  imageCaption: ContentEntry[];
}

export interface AboutProfileConfig {
  number: ContentEntry;
  title: ContentEntry;
  english: ContentEntry;
  body: ContentEntry[];
  action: SeriesPageLink;
  image: SeriesPageAsset;
}

export interface AboutTeamMember {
  image: SeriesPageAsset;
  name: ContentEntry;
  role: ContentEntry;
  bio: ContentEntry;
  link: SeriesPageLink;
}

export interface AboutTeamConfig {
  number: ContentEntry;
  title: ContentEntry;
  english: ContentEntry;
  members: AboutTeamMember[];
}

export interface AboutSupportRow {
  number: ContentEntry;
  organization: ContentEntry;
  supportType: ContentEntry;
}

export interface AboutSupportConfig {
  number: ContentEntry;
  title: ContentEntry;
  english: ContentEntry;
  intro: ContentEntry;
  columns: ContentEntry[];
  rows: AboutSupportRow[];
  action: SeriesPageLink;
}

export interface AboutEquipmentConfig {
  number: ContentEntry;
  title: ContentEntry;
  english: ContentEntry;
  intro: ContentEntry;
  images: SeriesPageAsset[];
  action: SeriesPageLink;
}

export interface AboutPageConfig {
  hero: AboutHeroConfig;
  history: AboutHistoryConfig;
  profile: AboutProfileConfig;
  team: AboutTeamConfig;
  support: AboutSupportConfig;
  equipment: AboutEquipmentConfig;
  footer: SeriesFooterConfig;
}

export type ContactIconName =
  | 'pin'
  | 'phone'
  | 'mail'
  | 'clock'
  | 'product'
  | 'business'
  | 'tech'
  | 'other';

export interface ContactHeroConfig {
  eyebrow: ContentEntry;
  title: ContentEntry;
  subtitle: ContentEntry;
  companyName: ContentEntry;
  backgroundImage: SeriesPageAsset;
  backgroundPosition: {
    value: string;
    status: ConfigStatus;
    note?: string;
  };
  overlay: {
    status: ConfigStatus;
    note?: string;
  };
}

export interface ContactInfoItem {
  icon: ContactIconName;
  label: ContentEntry;
  value: ContentEntry;
  secondary?: ContentEntry;
  link: SeriesPageLink;
}

export interface ContactInfoConfig {
  number: ContentEntry;
  title: ContentEntry;
  english: ContentEntry;
  items: ContactInfoItem[];
  officeImage: SeriesPageAsset;
}

export interface ContactMessageField {
  name: string;
  label: ContentEntry;
  placeholder: ContentEntry;
  type: 'text' | 'tel' | 'email' | 'textarea';
  required: boolean;
  autocomplete: string;
  errorRequired: ContentEntry;
  errorFormat?: ContentEntry;
}

export interface ContactMapConfig {
  schematicLabel: ContentEntry;
  address: ContentEntry;
  provider: ContentEntry;
  notice: ContentEntry;
  apiKey: ContentEntry;
  lat: ContentEntry;
  lng: ContentEntry;
  name: ContentEntry;
  zoom: ContentEntry;
  button: SeriesPageLink;
}

export interface ContactMessageConfig {
  number: ContentEntry;
  title: ContentEntry;
  english: ContentEntry;
  intro: ContentEntry;
  fields: ContactMessageField[];
  submitLabel: ContentEntry;
  submitEndpoint: string | null;
  status: {
    pending: ContentEntry;
    submitting: ContentEntry;
    success: ContentEntry;
    error: ContentEntry;
  };
  map: ContactMapConfig;
}

export interface ContactCooperationItem {
  icon: ContactIconName;
  title: ContentEntry;
  description: ContentEntry;
  targetField: string;
}

export interface ContactCooperationConfig {
  number: ContentEntry;
  title: ContentEntry;
  english: ContentEntry;
  intro: ContentEntry;
  items: ContactCooperationItem[];
}

export interface ContactCtaConfig {
  title: ContentEntry;
  description: ContentEntry;
  buttonLabel: ContentEntry;
  targetId: string;
  backgroundImage: SeriesPageAsset;
  note: ContentEntry;
}

export interface ContactPageConfig {
  hero: ContactHeroConfig;
  info: ContactInfoConfig;
  message: ContactMessageConfig;
  cooperation: ContactCooperationConfig;
  cta: ContactCtaConfig;
  footer: SeriesFooterConfig;
}

export interface InsightsHeroConfig {
  eyebrow: ContentEntry;
  title: ContentEntry;
  description: ContentEntry[];
  backgroundImage: SeriesPageAsset;
  backgroundPosition: {
    value: string;
    status: ConfigStatus;
    note?: string;
  };
  overlay: {
    status: ConfigStatus;
    note?: string;
  };
}

export interface BreadcrumbItem {
  label: ContentEntry;
  href: string | null;
}

export interface InsightsCategory {
  key: string;
  label: ContentEntry;
  link: SeriesPageLink;
}

export interface InsightsCategoriesConfig {
  title: ContentEntry;
  items: InsightsCategory[];
}

export interface InsightsArticle {
  image: SeriesPageAsset;
  categoryKey: string;
  category: ContentEntry;
  title: ContentEntry;
  summary: ContentEntry[];
  date: ContentEntry;
  link: SeriesPageLink;
}

export interface InsightsFeaturedConfig {
  article: InsightsArticle;
  decorativeMarks: ContentEntry;
}

export interface InsightsLatestConfig {
  title: ContentEntry;
  english: ContentEntry;
  moreLink: SeriesPageLink;
  empty: ContentEntry;
  items: InsightsArticle[];
}

export interface InsightsTopic {
  image: SeriesPageAsset;
  /** 序号标签，纯装饰（01 / 02 / 03），由页面按顺序派生，不入内容数据。 */
  index?: string;
  title: ContentEntry;
  description: ContentEntry;
  link: SeriesPageLink;
}

export interface InsightsTopicsConfig {
  title: ContentEntry;
  english: ContentEntry;
  moreLink: SeriesPageLink;
  items: InsightsTopic[];
}

export interface InsightsCtaConfig {
  title: ContentEntry;
  description: ContentEntry;
  buttonLabel: ContentEntry;
  href: string;
  backgroundImage: SeriesPageAsset;
}

export interface InsightsPageConfig {
  hero: InsightsHeroConfig;
  breadcrumb: BreadcrumbItem[];
  categories: InsightsCategoriesConfig;
  featured: InsightsFeaturedConfig;
  latest: InsightsLatestConfig;
  topics: InsightsTopicsConfig;
  cta: InsightsCtaConfig;
  footer: SeriesFooterConfig;
}

// ──────────────────────────────────────────────────────────────────────
// 产品详情页类型
// ──────────────────────────────────────────────────────────────────────

export interface ProductDetailSubConfig {
  slug: string;
  model: string;
  productCharacteristic: ContentEntry;
  deltaF0: ContentEntry;
  specificSurfaceArea: ContentEntry;
  moistureContent: ContentEntry;
  tapDensity: ContentEntry;
  siAlRatio: ContentEntry;
  dimension: ContentEntry;
  moduleMaterial: ContentEntry | null;
  isolationMesh: ContentEntry | null;
  application: ContentEntry;
}

export interface ProductDetailSummary {
  icon: string;
  title: ContentEntry;
  description: ContentEntry;
}

export interface ProductDetailApplication {
  title: ContentEntry;
  description: ContentEntry;
  image: SeriesPageAsset;
  url: SeriesPageLink;
}

export interface ProductDetailRelatedProduct {
  model: ContentEntry;
  description: ContentEntry;
  image: SeriesPageAsset;
  url: SeriesPageLink;
}

export interface ProductDetailHeroConfig {
  breadcrumbParent: ContentEntry;
  breadcrumbParentHref: string;
  breadcrumbCurrent: ContentEntry;
  eyebrow: ContentEntry;
  title: ContentEntry;
  subtitle: ContentEntry;
  description: ContentEntry[];
  primaryButton: ContentEntry;
  secondaryButton: ContentEntry;
  heroImage: SeriesPageAsset;
}

export interface ProductDetailSpecsConfig {
  eyebrow: ContentEntry;
  title: ContentEntry;
  intro: ContentEntry[];
  summaryItems: ProductDetailSummary[];
  /** 规格表行标签（第一列），固定 10 行顺序 */
  specLabels: string[];
}

export interface ProductDetailApplicationsConfig {
  eyebrow: ContentEntry;
  title: ContentEntry;
  items: ProductDetailApplication[];
}

export interface ProductDetailRelatedConfig {
  eyebrow: ContentEntry;
  title: ContentEntry;
  items: ProductDetailRelatedProduct[];
}

export interface ProductDetailCtaConfig {
  title: ContentEntry;
  description: ContentEntry;
  buttonLabel: ContentEntry;
  buttonHref: string;
  backgroundImage: SeriesPageAsset;
}

export interface ProductDetailConfig {
  slug: string;
  category: ContentEntry;
  model: ContentEntry;
  products: ProductDetailSubConfig[];
  hero: ProductDetailHeroConfig;
  specs: ProductDetailSpecsConfig;
  applications: ProductDetailApplicationsConfig;
  related: ProductDetailRelatedConfig;
  cta: ProductDetailCtaConfig;
}
