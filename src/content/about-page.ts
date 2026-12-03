import type {
  AboutEquipmentConfig,
  AboutHistoryConfig,
  AboutPageConfig,
  AboutProfileConfig,
  AboutSupportConfig,
  AboutSupportRow,
  AboutTeamConfig,
  AboutTeamMember,
  ContentEntry,
  SeriesPageAsset,
  SeriesPageLink,
} from '@/lib/content-types';
import { siteFooterConfig } from './site-footer';

const PAGE = '关于我们';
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

const history: AboutHistoryConfig = {
  number: ready('about.history.number', '01'),
  title: ready('about.history.title', '发展历程'),
  english: ready('about.history.english', 'DEVELOPMENT HISTORY'),
  intro: [
    pending(
      'about.history.intro.1',
      '待确认：发展历程介绍第一段；按正式品牌文案替换',
    ),
    pending(
      'about.history.intro.2',
      '待确认：发展历程介绍第二段；按正式品牌文案替换',
    ),
  ],
  timeline: (
    [
      ['2017', '承接h公司委托开发，正式启动材料项目'],
      ['2018', '完成 Bass 原型开发，完成客户初步验证'],
      ['2019', '开展低硅铝比 Bass 研发，开展专用胶粘剂研究'],
      [
        '2020',
        '完成 V-Bass 材料开发，完成手机、笔记本、扬声器及智能音箱终端验证',
      ],
      ['2025', '完成 C-Bass 材料开发，完成手机扬声器终端验证'],
      ['2026', '推进 Bass 片材开发，探索材料形态适配'],
    ] as const
  ).map(([year, text], index) => ({
    year: ready(`about.history.${index + 1}.year`, year),
    text: ready(`about.history.${index + 1}.text`, text),
  })),
  image: previewAsset(
    'about.history.preview',
    '待确认：发展历程图；当前复用 CGI 开发预览，非最终素材',
  ),
  imageCaption: [
    pending(
      'about.history.caption.1',
      '待确认：发展历程图片说明第一行',
    ),
    pending(
      'about.history.caption.2',
      '待确认：发展历程图片说明第二行',
    ),
  ],
};

const profile: AboutProfileConfig = {
  number: ready('about.profile.number', '02'),
  title: ready('about.profile.title', '公司介绍'),
  english: ready('about.profile.english', 'COMPANY PROFILE'),
  body: [
    ready(
      'about.profile.body.1',
      '深圳声玑科技有限公司以 BASS 声学增强材料为核心，为扬声器及声学模组客户提供材料选型、性能测试与应用导入支持。',
    ),
    ready(
      'about.profile.body.2',
      '围绕材料配方、生产工艺与应用验证持续迭代，帮助客户在有限音腔空间内兼顾产品体积与音质表现。',
    ),
  ],
  action: pendingLink(
    'about.profile.action',
    '待确认：公司介绍「了解更多」目标',
    ready('about.profile.action.label', '了解更多'),
  ),
  image: placeholderAsset(
    'about.profile.image',
    '待确认：办公前台照片；不得用其他办公场景替代',
  ),
};

const teamMembers: AboutTeamMember[] = Array.from(
  { length: 4 },
  (_, index) => {
    const number = index + 1;
    return {
      image: placeholderAsset(
        `about.team.${number}.image`,
        `待确认：核心团队人物照片 ${number}`,
      ),
      name: pending(
        `about.team.${number}.name`,
        `待确认：团队成员 ${number} 姓名`,
      ),
      role: pending(
        `about.team.${number}.role`,
        `待确认：团队成员 ${number} 职位 / 角色`,
      ),
      bio: pending(
        `about.team.${number}.bio`,
        `待确认：团队成员 ${number} 简介`,
      ),
      link: pendingLink(
        `about.team.${number}.link`,
        `待确认：团队成员 ${number} 详情行为`,
      ),
    };
  },
);

const team: AboutTeamConfig = {
  number: ready('about.team.number', '03'),
  title: ready('about.team.title', '核心团队'),
  english: ready('about.team.english', 'CORE TEAM'),
  members: teamMembers,
};

const supportColumns = [
  ready('about.support.column.1', '序号'),
  ready('about.support.column.2', '单位'),
  ready('about.support.column.3', '支持类型'),
];

const supportRows: AboutSupportRow[] = (
  [
    ['深圳市发改委', '经济支持'],
    ['深圳市科技局', '经济支持'],
    ['h公司', '项目支持和经济支持'],
  ] as const
).map(([organization, supportType], index) => {
  const number = index + 1;
  return {
    number: ready(
      `about.support.row.${number}.number`,
      String(number).padStart(2, '0'),
    ),
    organization: ready(
      `about.support.row.${number}.organization`,
      organization,
    ),
    supportType: ready(
      `about.support.row.${number}.supportType`,
      supportType,
    ),
  };
});

const support: AboutSupportConfig = {
  number: ready('about.support.number', '04'),
  title: ready('about.support.title', '政府与企业支持'),
  english: ready(
    'about.support.english',
    'GOVERNMENT AND ENTERPRISE SUPPORT',
  ),
  intro: pending(
    'about.support.intro',
    '待确认：政府与企业支持介绍；不扩写机构、合作关系或金额',
  ),
  columns: supportColumns,
  rows: supportRows,
  action: pendingLink(
    'about.support.action',
    '待确认：政府与企业支持「了解更多」目标',
    ready('about.support.action.label', '了解更多'),
  ),
};

const equipment: AboutEquipmentConfig = {
  number: ready('about.equipment.number', '05'),
  title: ready('about.equipment.title', '设备投入'),
  english: ready('about.equipment.english', 'EQUIPMENT INVESTMENT'),
  intro: pending(
    'about.equipment.intro',
    '待确认：设备投入介绍；不补充型号、认证或检测能力',
  ),
  images: Array.from({ length: 8 }, (_, index) =>
    placeholderAsset(
      `about.equipment.${index + 1}.image`,
      `待确认：设备图片 ${index + 1}；不推断型号或用途`,
    ),
  ),
  action: pendingLink(
    'about.equipment.action',
    '待确认：设备投入「了解详情」目标',
    ready('about.equipment.action.label', '了解详情'),
  ),
};

for (const [label, count, expected] of [
  ['timeline items', history.timeline.length, 6],
  ['team members', team.members.length, 4],
  ['support rows', support.rows.length, 3],
  ['support columns', support.columns.length, 3],
  ['equipment images', equipment.images.length, 8],
] as const) {
  if (count !== expected) {
    throw new Error(`[about] Expected ${expected} ${label}, found ${count}`);
  }
}

pending(
  'about.asset.history',
  '待确认：发展历程图；当前为 CGI 开发预览',
  'image',
);
pending('about.hero.backgroundPosition', '待确认：Hero 背景裁切位置');
pending(
  'about.hero.overlay',
  '待确认：Hero 是否需要额外遮罩；当前使用开发预览 scrim',
);

export const aboutPage: AboutPageConfig = {
  hero: {
    eyebrow: ready('about.hero.eyebrow', 'ABOUT US'),
    title: ready('about.hero.title', '关于我们'),
    subtitle: ready(
      'about.hero.subtitle',
      '以材料创新，拓展声学边界',
    ),
    companyName: ready(
      'about.hero.companyName',
      '深圳声玑科技有限公司',
      '项目权威信息；参考图可辨识的「深圳生机科技有限公司」不采用',
    ),
    backgroundImage: placeholderAsset(
      'about.hero.background',
      '待确认：企业建筑背景原图；当前使用深色中性背景',
    ),
    backgroundPosition: {
      value: '68% 50%',
      status: 'pending',
      note: '待确认：Hero 背景裁切位置',
    },
    overlay: {
      status: 'pending',
      note: '待确认：Hero 是否需要额外遮罩；当前使用开发预览 scrim',
    },
  },
  history,
  profile,
  team,
  support,
  equipment,
  footer: siteFooterConfig,
};

export const aboutEntries: ContentEntry[] = entries;
