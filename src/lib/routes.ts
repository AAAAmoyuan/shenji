export type PageId =
  | 'home'
  | 'products'
  | 'solutions'
  | 'technology'
  | 'capabilities'
  | 'about'
  | 'insights'
  | 'contact';

/** 顶部主导航的二级子标签：hover / 聚焦时在导航项正下方展开。 */
export interface NavChild {
  label: string;
  href: string;
  /** 目标尚未确认时标注，不伪装成可用入口。 */
  pending?: boolean;
}

export interface RouteDefinition {
  id: PageId;
  path: string;
  label: string;
  navOrder: number;
  indexable: boolean;
  purpose: string;
  relations: PageId[];
  /** 是否进入顶部主导航 / 移动菜单；默认 true。Footer 与 sitemap 不受影响。 */
  showInNav?: boolean;
  /** 二级子标签；缺省表示该栏目没有下钻入口。 */
  children?: NavChild[];
}

export const topLevelRoutes: RouteDefinition[] = [
  {
    id: 'home',
    path: '/',
    label: '首页',
    navOrder: 1,
    indexable: true,
    purpose: '你是谁、做什么',
    relations: [],
  },
  {
    id: 'products',
    path: '/products/',
    label: 'Bass产品',
    navOrder: 2,
    indexable: true,
    purpose: '我们有哪些 BASS 声学材料',
    relations: ['solutions', 'technology'],
    children: [
      { label: '产品总览', href: '/products/' },
      { label: 'C-BASS 声学微球', href: '/products/acoustic-microspheres/c-series/' },
      { label: 'V-BASS V1', href: '/products/acoustic-microspheres/v1/' },
      { label: 'T-BASS T1', href: '/products/acoustic-microspheres/t1/' },
    ],
  },
  {
    id: 'solutions',
    path: '/solutions/',
    label: '解决方案',
    navOrder: 3,
    indexable: true,
    purpose: '材料解决什么行业问题',
    relations: ['products', 'capabilities'],
    children: [
      { label: '产品原理', href: '/solutions/#solutions-principle' },
      { label: '声学性能', href: '/solutions/#solutions-acoustic' },
      { label: '材料优势', href: '/solutions/#solutions-advantages' },
      { label: '应用场景', href: '/solutions/#solutions-applications' },
      { label: '产品系列', href: '/solutions/#solutions-series' },
      { label: '工程支持', href: '/solutions/#solutions-engineering' },
    ],
  },
  {
    id: 'technology',
    path: '/technology/',
    label: '技术与研发',
    navOrder: 4,
    indexable: true,
    purpose: '我们如何开发这些材料',
    relations: ['capabilities'],
    showInNav: false,
  },
  {
    id: 'capabilities',
    path: '/capabilities/',
    label: '能力与验证',
    navOrder: 5,
    indexable: true,
    purpose: '能否稳定开发、验证、中试与量产',
    relations: [],
    showInNav: false,
  },
  {
    id: 'about',
    path: '/about/',
    label: '关于我们',
    navOrder: 6,
    indexable: true,
    purpose: '我们是谁',
    relations: [],
    children: [
      { label: '发展历程', href: '/about/#about-history' },
      { label: '公司简介', href: '/about/#about-profile' },
      { label: '核心团队', href: '/about/#about-team' },
      { label: '支持与设备', href: '/about/#about-support' },
    ],
  },
  {
    id: 'insights',
    path: '/insights/',
    label: '新闻与洞察',
    navOrder: 7,
    indexable: true,
    purpose: '我们正在做什么、研究什么',
    relations: ['products', 'technology'],
    children: [
      { label: '精选资讯', href: '/insights/#insights-discover' },
      { label: '最新资讯', href: '/insights/#insights-latest' },
      { label: '专题洞察', href: '/insights/#insights-topics' },
    ],
  },
  {
    id: 'contact',
    path: '/contact/',
    label: '联系我们',
    navOrder: 8,
    indexable: true,
    purpose: '如何建立业务联系',
    relations: [],
    children: [
      { label: '联系方式', href: '/contact/#contact-info' },
      { label: '在线留言', href: '/contact/#contact-message' },
      { label: '合作咨询', href: '/contact/#contact-cooperation' },
    ],
  },
];

export interface LegalRoute {
  path: string;
  label: string;
}

export const legalRoutes: LegalRoute[] = [
  { path: '/legal/privacy/', label: '隐私政策' },
  { path: '/legal/terms/', label: '法律条款' },
];

export const detailPatterns = {
  product: '/products/[family]/[grade]/',
  solution: '/solutions/[slug]/',
  insight: '/insights/[slug]/',
} as const;

export interface ProductDetailRoute {
  family: string;
  grade: string;
  label: string;
  path: string;
  title: string;
  description: string;
}

export const productDetailRoutes: ProductDetailRoute[] = [
  {
    family: 'acoustic-microspheres',
    grade: 'c-series',
    label: 'C-BASS',
    path: '/products/acoustic-microspheres/c-series/',
    title: 'C-BASS 声学功能微球',
    description: 'C-BASS 系列（C1 / C2）声学功能微球产品介绍、规格参数与应用场景。',
  },
  {
    family: 'acoustic-microspheres',
    grade: 'v1',
    label: 'V-BASS V1',
    path: '/products/acoustic-microspheres/v1/',
    title: 'V1 声学功能微球',
    description: 'V1 声学功能微球产品介绍、规格参数与应用场景。',
  },
  {
    family: 'acoustic-microspheres',
    grade: 't1',
    label: 'T-BASS T1',
    path: '/products/acoustic-microspheres/t1/',
    title: 'T1 声学功能薄片',
    description: 'T1 声学功能薄片产品介绍、规格参数与应用场景。',
  },
];

function assertRegistry(): void {
  const ids = new Set<string>();
  const paths = new Set<string>();
  const orders = new Set<number>();

  for (const route of topLevelRoutes) {
    if (ids.has(route.id)) {
      throw new Error(`[routes] Duplicate route id: "${route.id}"`);
    }
    if (paths.has(route.path)) {
      throw new Error(`[routes] Duplicate route path: "${route.path}"`);
    }
    if (orders.has(route.navOrder)) {
      throw new Error(`[routes] Duplicate nav order: ${route.navOrder}`);
    }
    ids.add(route.id);
    paths.add(route.path);
    orders.add(route.navOrder);
  }

  for (const route of topLevelRoutes) {
    for (const relation of route.relations) {
      if (!ids.has(relation)) {
        throw new Error(
          `[routes] Route "${route.id}" references unknown relation "${relation}"`,
        );
      }
    }

    for (const child of route.children ?? []) {
      if (!child.href.startsWith('/')) {
        throw new Error(
          `[routes] Nav child "${child.label}" of "${route.id}" must use an internal absolute href`,
        );
      }
    }
  }

  for (const route of productDetailRoutes) {
    if (paths.has(route.path)) {
      throw new Error(`[routes] Duplicate detail path: "${route.path}"`);
    }
    paths.add(route.path);
  }
}

assertRegistry();

export function getRoute(id: PageId): RouteDefinition {
  const route = topLevelRoutes.find((item) => item.id === id);
  if (!route) {
    throw new Error(`[routes] Unknown page id: "${id}"`);
  }
  return route;
}

export function getNavRoutes(): RouteDefinition[] {
  return [...topLevelRoutes].sort((a, b) => a.navOrder - b.navOrder);
}

/** 顶部主导航与移动菜单使用的 6 项主栏目；Footer 仍使用 getNavRoutes()。 */
export function getPrimaryNavRoutes(): RouteDefinition[] {
  return getNavRoutes().filter((route) => route.showInNav !== false);
}

export function getSitemapPaths(): string[] {
  return [
    ...topLevelRoutes.filter((route) => route.indexable).map((route) => route.path),
    ...legalRoutes.map((route) => route.path),
    ...productDetailRoutes.map((route) => route.path),
  ];
}

export function normalizePath(pathname: string): string {
  if (pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

export function isRouteActive(currentPath: string, routePath: string): boolean {
  const current = normalizePath(currentPath);
  if (routePath === '/') return current === '/';
  return current === routePath || current.startsWith(routePath);
}
