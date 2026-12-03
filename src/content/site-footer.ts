import type {
  ContentEntry,
  FooterSocialLink,
  SeriesFooterConfig,
  SeriesPageLink,
} from '@/lib/content-types';

const PAGE = '全站 Footer';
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

function pendingLink(key: string, note: string): SeriesPageLink {
  pending(key, note, 'document');
  return {
    href: null,
    status: 'pending',
    behavior: 'disabled',
    note,
  };
}

export const siteFooterConfig: SeriesFooterConfig = {
  backgroundImage: {
    assetKey: 'site.footer.background',
    status: 'pending',
    note: '待确认：Footer 背景图',
  },
  brand: {
    name: ready(
      'site.footer.brand.name',
      '深圳声玑科技有限公司',
      '项目权威信息',
    ),
    nameEn: ready(
      'site.footer.brand.nameEn',
      'shengji',
      '项目权威信息；不采用参考图中的 PolyMole / SEJITEK',
    ),
    logoNote: pending(
      'site.footer.logo',
      '待确认：正式 Logo 文件；当前使用项目 LOGO 占位',
      'logo',
    ),
  },
  tagline: ready(
    'site.footer.tagline',
    '专注声学性能与创新，赋能美好生活',
    '参考规范文案；最终品牌口号待确认',
  ),
  nav: [
    {
      label: ready(
        'site.footer.nav.products',
        'BASS产品',
        '复用 /products/ 现有路由；顶部标签为「Bass产品」',
      ),
      href: '/products/',
    },
    {
      label: ready('site.footer.nav.solutions', '解决方案'),
      href: '/solutions/',
    },
    {
      label: ready(
        'site.footer.nav.insights',
        '新闻与洞察',
        '与顶部导航和页面标题保持一致；复用 /insights/ 现有路由',
      ),
      href: '/insights/',
    },
    {
      label: ready('site.footer.nav.about', '关于我们'),
      href: '/about/',
    },
    {
      label: ready('site.footer.nav.contact', '联系我们'),
      href: '/contact/',
    },
  ],
  utilities: {
    search: pendingLink('site.footer.search', '待确认：搜索行为'),
    languageCn: ready('site.footer.cn', 'CN'),
    languageEn: ready('site.footer.en', 'EN'),
    languageSwitchNote: pending(
      'site.footer.languageSwitch',
      '待确认：CN / EN 切换机制',
      'document',
    ),
  },
  policyLinks: [
    {
      label: ready('site.footer.policy.privacy', '隐私政策'),
      href: '/legal/privacy/',
    },
    {
      label: ready('site.footer.policy.terms', '使用条款'),
      href: '/legal/terms/',
    },
    {
      label: ready('site.footer.policy.sitemap', '网站地图'),
      href: '/sitemap.xml',
    },
  ],
  socialLinks: Array.from({ length: 3 }, (_, index) => {
    const number = index + 1;
    return {
      label: ready(
        `site.footer.social.${number}.label`,
        `辅助图标 ${number}`,
        `待确认：第 ${number} 个辅助图标的平台、功能与链接`,
      ),
      link: pendingLink(
        `site.footer.social.${number}.link`,
        `待确认：第 ${number} 个辅助图标的平台、图标、无障碍名称与 URL`,
      ),
    } satisfies FooterSocialLink;
  }),
  copyright: ready(
    'site.footer.copyright',
    '© 2026 深圳声玑科技有限公司（shengji）',
    '项目权威信息；参考图完整版权文案待确认',
  ),
};

export const siteFooterEntries: ContentEntry[] = entries;
