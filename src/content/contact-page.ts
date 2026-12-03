import type {
  ContactCooperationConfig,
  ContactCooperationItem,
  ContactCtaConfig,
  ContactHeroConfig,
  ContactInfoConfig,
  ContactInfoItem,
  ContactMapConfig,
  ContactMessageConfig,
  ContactMessageField,
  ContactPageConfig,
  ContentEntry,
  SeriesPageAsset,
  SeriesPageLink,
} from '@/lib/content-types';
import { siteFooterConfig } from './site-footer';

const PAGE = '联系我们';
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

const contactInfoItems: ContactInfoItem[] = [
  {
    icon: 'pin',
    label: ready('contact.address.label', '公司地址'),
    value: pending(
      'contact.address',
      '待确认：完整公司地址；参考图仅可辨识「深圳市南山区创智云城」，门牌待确认',
    ),
    link: pendingLink('contact.address.link', '待确认：地址是否跳转地图'),
  },
  {
    icon: 'phone',
    label: ready('contact.phone.label', '联系电话'),
    value: ready(
      'contact.phone',
      '13675604767',
      'D-29 已确认可上；不采用参考图的 +86 0755 1234 5678',
    ),
    secondary: ready(
      'contact.person',
      '联系人：杨磊',
      'D-29 已确认可上',
    ),
    link: {
      href: 'tel:13675604767',
      status: 'ready',
      behavior: 'link',
      note: 'D-29 已确认联系电话',
    },
  },
  {
    icon: 'mail',
    label: ready('contact.email.label', '邮箱'),
    value: pending(
      'contact.email',
      '待确认：企业邮箱；不采用参考图的 info@sejitek.com',
    ),
    link: pendingLink('contact.email.link', '待确认：邮箱 mailto 链接'),
  },
  {
    icon: 'clock',
    label: ready('contact.businessHours.label', '工作时间'),
    value: pending(
      'contact.businessHours',
      '待确认：工作时间；不直接采用参考图示例时段',
    ),
    link: pendingLink('contact.businessHours.link', '待确认：工作时间说明'),
  },
];

const contactInfo: ContactInfoConfig = {
  number: ready('contact.info.number', '01'),
  title: ready('contact.info.title', '联系方式'),
  english: ready('contact.info.english', 'CONTACT INFORMATION'),
  items: contactInfoItems,
  officeImage: placeholderAsset(
    'contact.office.image',
    '待确认：办公前台 / 接待区域照片；不得用无关办公场景或 AI 图片替代',
  ),
};

function field(
  name: string,
  label: string,
  placeholder: string,
  type: ContactMessageField['type'],
  required: boolean,
  autocomplete: string,
  errorRequired: string,
  errorFormat?: string,
): ContactMessageField {
  const base = `contact.message.field.${name}`;
  return {
    name,
    label: ready(`${base}.label`, label),
    placeholder: ready(`${base}.placeholder`, placeholder),
    type,
    required,
    autocomplete,
    errorRequired: ready(`${base}.error.required`, errorRequired),
    errorFormat: errorFormat
      ? ready(`${base}.error.format`, errorFormat)
      : undefined,
  };
}

const messageFields: ContactMessageField[] = [
  field(
    'name',
    '您的姓名',
    '您的姓名 *',
    'text',
    true,
    'name',
    '请输入您的姓名',
  ),
  field(
    'phone',
    '联系电话',
    '联系电话 *',
    'tel',
    true,
    'tel',
    '请输入您的联系电话',
    '请输入有效的联系电话',
  ),
  field(
    'company',
    '公司名称',
    '公司名称',
    'text',
    false,
    'organization',
    '',
  ),
  field(
    'email',
    '邮箱地址',
    '邮箱地址 *',
    'email',
    true,
    'email',
    '请输入您的邮箱地址',
    '请输入有效的邮箱地址',
  ),
  field(
    'message',
    '留言内容',
    '留言内容 *',
    'textarea',
    true,
    'off',
    '请输入留言内容',
  ),
];

const map: ContactMapConfig = {
  schematicLabel: ready(
    'contact.map.schematic',
    '高德地图 · 实时定位',
    '已接入高德 API Key，显示真实静态地图缩略图',
  ),
  address: ready(
    'contact.map.address',
    '深圳市南山区留仙大道 7098 号（深职大留仙洞园区 · 测试坐标）',
    '临时测试地址：深圳职业技术大学留仙洞园区图书馆；后续替换为真实公司地址',
  ),
  provider: ready('contact.map.provider', '高德地图'),
  notice: pending(
    'contact.map.notice',
    '待确认：地图缩放级别与静态地图样式',
  ),
  apiKey: ready(
    'contact.map.apiKey',
    '397d1bce96e656fbaf66571a43b2f1a9',
    '高德 Web 服务 API Key（静态地图 + 导航跳转）',
  ),
  lat: ready(
    'contact.map.lat',
    '22.583011',
    '测试坐标：深职大留仙洞园区图书馆 GCJ-02 纬度；后续替换为真实公司坐标',
  ),
  lng: ready(
    'contact.map.lng',
    '113.937374',
    '测试坐标：深职大留仙洞园区图书馆 GCJ-02 经度；后续替换为真实公司坐标',
  ),
  name: ready(
    'contact.map.name',
    '深圳职业技术大学留仙洞园区',
    '临时测试 POI 名称；后续替换为「深圳声玑科技有限公司」',
  ),
  zoom: ready('contact.map.zoom', '15'),
  button: pendingLink(
    'contact.map.button',
    '待确认：坐标 + API Key 就绪后自动生成高德通用导航 URL',
    ready('contact.map.button.label', '查看地图'),
  ),
};

const message: ContactMessageConfig = {
  number: ready('contact.message.number', '02'),
  title: ready('contact.message.title', '在线留言'),
  english: ready('contact.message.english', 'MESSAGE'),
  intro: ready(
    'contact.message.intro',
    '如需咨询任何关于产品、合作或技术支持的问题，欢迎随时与我们联系，我们将尽快为您答复。',
    '参考图可辨识文案；若最终设计稿不同，按确认文案替换',
  ),
  fields: messageFields,
  submitLabel: ready('contact.message.submit', '提交留言'),
  submitEndpoint: null,
  status: {
    pending: ready(
      'contact.message.status.pending',
      '提交接口待确认，本次留言未发送。请拨打 13675604767 联系我们。',
      '接口未接入前的系统提示；接入后替换',
    ),
    submitting: ready(
      'contact.message.status.submitting',
      '正在提交，请稍候…',
    ),
    success: ready(
      'contact.message.status.success',
      '留言已提交，我们会尽快与您联系。',
      '仅在正式接口接入并返回成功后展示',
    ),
    error: ready(
      'contact.message.status.error',
      '提交失败，请稍后重试，或拨打 13675604767 联系我们。',
    ),
  },
  map,
};

const cooperationItems: ContactCooperationItem[] = [
  {
    icon: 'product',
    title: ready('contact.cooperation.1.title', '产品咨询'),
    description: pending(
      'contact.cooperation.1.description',
      '待确认：产品咨询说明；参考图可辨识为「了解产品特点与应用」',
    ),
    targetField: 'product',
  },
  {
    icon: 'business',
    title: ready('contact.cooperation.2.title', '商务合作'),
    description: pending(
      'contact.cooperation.2.description',
      '待确认：商务合作说明；参考图可辨识为「洽谈合作与共赢」',
    ),
    targetField: 'business',
  },
  {
    icon: 'tech',
    title: ready('contact.cooperation.3.title', '技术支持'),
    description: pending(
      'contact.cooperation.3.description',
      '待确认：技术支持说明；参考图可辨识为「工程应用与技术相关问题」',
    ),
    targetField: 'tech',
  },
  {
    icon: 'other',
    title: ready('contact.cooperation.4.title', '其他咨询'),
    description: pending(
      'contact.cooperation.4.description',
      '待确认：其他咨询说明；参考图可辨识为「其他相关咨询与需求」',
    ),
    targetField: 'other',
  },
];

const cooperation: ContactCooperationConfig = {
  number: ready('contact.cooperation.number', '03'),
  title: ready('contact.cooperation.title', '合作咨询'),
  english: ready('contact.cooperation.english', 'COOPERATION'),
  intro: ready(
    'contact.cooperation.intro',
    '期待与您携手，共同探索声学材料的更多可能。',
    '参考图可辨识文案；最终措辞待确认',
  ),
  items: cooperationItems,
};

const cta: ContactCtaConfig = {
  title: ready('contact.cta.title', '让声学更好地服务于未来'),
  description: ready(
    'contact.cta.description',
    '期待与您携手，共同探索声学材料的更多可能。',
    '参考图可辨识文案；精确措辞待确认',
  ),
  buttonLabel: ready(
    'contact.cta.button',
    '立即联系',
    '参考图可辨识文字；最终文案与目标待确认',
  ),
  targetId: 'contact-message',
  backgroundImage: previewAsset(
    'contact.cta.preview',
    '待确认：CTA 声学材料纹理图；当前复用 CGI 开发预览，非最终素材',
  ),
  note: pending(
    'contact.cta.target',
    '待确认：CTA 最终跳转目标；当前默认滚动到在线留言表单',
  ),
};

const hero: ContactHeroConfig = {
  eyebrow: ready('contact.hero.eyebrow', 'CONTACT US'),
  title: ready('contact.hero.title', '联系我们'),
  subtitle: ready('contact.hero.subtitle', '以材料创新，拓展声学边界'),
  companyName: ready(
    'contact.hero.companyName',
    '深圳声玑科技有限公司',
    '项目权威信息；不采用参考图的「深圳生机科技有限公司」',
  ),
  backgroundImage: previewAsset(
    'contact.hero.preview',
    '待确认：微孔球体材料 Hero 原图；当前复用 CGI 开发预览，非最终素材',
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

for (const [label, count, expected] of [
  ['contact info items', contactInfo.items.length, 4],
  ['message fields', message.fields.length, 5],
  ['cooperation items', cooperation.items.length, 4],
] as const) {
  if (count !== expected) {
    throw new Error(`[contact] Expected ${expected} ${label}, found ${count}`);
  }
}

const requiredFields = message.fields
  .filter((item) => item.required)
  .map((item) => item.name)
  .sort();
if (JSON.stringify(requiredFields) !== JSON.stringify(['email', 'message', 'name', 'phone'])) {
  throw new Error(
    `[contact] Required fields must be name, phone, email and message; found ${requiredFields.join(', ')}`,
  );
}

pending('contact.hero.backgroundPosition', '待确认：Hero 背景裁切位置');
pending('contact.hero.overlay', '待确认：Hero 遮罩强度');
pending(
  'contact.hero.asset',
  '待确认：微孔球体材料 Hero 原图；当前为 CGI 开发预览',
  'image',
);
pending(
  'contact.office.asset',
  '待确认：办公前台 / 接待区域照片',
  'image',
);
pending(
  'contact.form.submitEndpoint',
  '待确认：在线留言提交接口；未接入前不发送、不伪造成功',
  'document',
);
pending(
  'contact.form.privacy',
  '待确认：隐私同意要求、校验规则与反垃圾策略',
  'document',
);

export const contactPage: ContactPageConfig = {
  hero,
  info: contactInfo,
  message,
  cooperation,
  cta,
  footer: siteFooterConfig,
};

export const contactEntries: ContentEntry[] = entries;
