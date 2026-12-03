# Design

## Context

见 `proposal.md` 的 Why。`/insights/` 当前由 `PlaceholderPage` 渲染；项目已有 Astro 静态输出、ClientRouter、`contentStore` 内容访问层、语义资源注册表、统一占位组件、图片/链接配置组件，以及四个页面共用的 `PageFooter`。参考资料要求七个区域严格排序，未知项全部配置化。

## Goals / Non-Goals

**Goals:**

- 七个区域的顺序、左右位置、卡片数量与背景层级贴合参考资料。
- 分类筛选有真实可用状态，文章链接、图片、更多入口、社交链接全部配置化并进入 pending 清单。
- 复用现有导航、设计令牌、配置组件与共享 Footer；Footer 扩展为可选字段，不改变其它页面行为。
- 桌面、平板、手机不丢内容、不横向溢出。

**Non-Goals:**

- 不实现文章详情页、CMS、分类独立路由、分页、搜索、语言切换、收藏/播放/轮播。
- 不猜测文章 URL、分类最终行为、社交平台名称或正式图片。
- 不采用参考图中的 `PolyMole`、`生机科技`、`© 2024`。

## Decisions

### 1. 内容配置与访问层

新增 `src/content/insights-page.ts`，类型加入 `src/lib/content.ts`，通过 `contentStore.getInsightsPage()` 读取；`insightsEntries` 并入 `allEntries`，使 `npm run pending` 覆盖文章链接、图片、分类与 Footer 扩展。

- Hero、面包屑、分类标题、精选/最新/专题可见文案与日期使用 `ready`（带来源说明）；文章正文只使用参考资料可辨识的摘要，不扩写。
- 所有文章/专题/更多入口链接、分类最终行为、社交平台、图片缺失项使用 `pending`。
- 构建期校验：分类 = 4、最新资讯 = 4、专题 = 3；精选文章摘要 = 2 行；最新文章摘要 = 1 行。
- 企业动态卡标题使用「生玑科技」而非参考图可辨识的「生机科技」，与项目品牌一致。

### 2. 组件拆分

- `InsightsHero`：深色全宽 Hero，左文右球，底部短蓝线；背景复用 CGI 多孔球体开发预览。
- `InsightsBreadcrumb`：`首页 › 新闻与洞察`；首页真实链接，当前项 `aria-current="page"`。
- `InsightsDiscover`：桌面左侧分类列表 + 右侧 `FeaturedArticleCard`；平板/手机纵向堆叠。
- `CategoryFilter`：4 个 `<button>`，默认「全部资讯」选中；`aria-pressed`、`data-filter`、`data-category` 驱动本页筛选。
- `FeaturedArticleCard`：左图右文；标签、标题、两行摘要、底部日期与 `ConfigLink` 阅读入口；蓝色小圆点为 `aria-hidden` 装饰。
- `LatestNews`：标题行 + 4 张 `ArticleCard`；卡片含统一高度图片、标签、标题、摘要、日期与 `ConfigLink`。
- `FeaturedTopics`：标题行 + 3 张 `TopicCard`；图片背景 + 深色渐变遮罩 + 标题/说明/箭头；链接未确认时为静态卡 + `PendingTag`。
- `InsightsCta`：深色全宽横幅，左文案 + 右球体；按钮为真实 `/contact/` 链接。
- `PageFooter`：新增可选 `tagline`、`policyLinks`、`socialLinks` 与当前栏目激活态；既有页面不传这些字段时保持原样。

### 3. 分类筛选行为

- 默认「全部资讯」选中；点击任一分类更新 `aria-pressed` 与选中样式，并只显示 `data-category` 匹配的「最新资讯」卡片。
- 过滤范围仅为最新资讯列表；精选卡保持展示。最终采用本页筛选还是路由的决策仍为 `pending`，当前不创建分类路由。
- 使用视觉隐藏的 `aria-live="polite"` 区域播报「显示 N 条资讯」；无匹配时显示「该分类暂无资讯」。
- 无 JS 时四张卡全部可见，服务端渲染「全部资讯」选中态；按钮不执行筛选，不出现假链接。

### 4. 布局与视觉

- Hero 深色，内容区白/极浅灰蓝；分类选中项使用浅蓝背景 + 左侧蓝色强调线；精选卡左图右文；最新资讯四列；专题三列深色覆盖卡；CTA 深色全宽；Footer 深色。
- 精选卡桌面约 1:1 图片/文字；最新卡图片统一 16:10；专题卡约 16:9 背景图。
- 卡片圆角、阴影与边界克制；亮蓝仅用于选中态、箭头与短线；hover 只改变亮度/边框，不改变尺寸。
- 分类列表在手机保持纵向列表（最终横向分类条形式仍待确认）。

### 5. 占位与待确认策略

- 新增 10 个 `insights.*` 图片 key：Hero、精选、专题 1、CTA 为 CGI 开发预览（ready，标注非最终）；最新 4 张与专题 2/3 为 pending。
- 所有文章/专题/更多入口 `href: null`、`behavior: 'disabled'`；阅读入口渲染为禁用控件 + `PendingTag`，不输出 `href="#"`。
- 分类按钮保留最终 `link` 配置（pending），但当前使用本页筛选；不创建 `/insights/<category>/` 假路由。
- Footer 社交图标使用通用圆形图标 + 禁用态 + 可读的「社交平台 N（待确认）」名称；不猜测微信/微博/LinkedIn。
- 所有 pending 项按「新闻与洞察」页面分组进入 `npm run pending`。

### 6. Footer 扩展

- `SeriesFooterConfig` 增加可选 `tagline`、`policyLinks`、`socialLinks`；`PageFooter` 只在字段存在时渲染。
- `/insights/` 通过 `insightsFooterConfig = { ...siteFooterConfig, tagline, policyLinks, socialLinks }` 复用共享品牌/导航/工具/版权。
- 政策链接使用真实路由：`/legal/privacy/`、`/legal/terms/`、`/sitemap.xml`。
- Footer 导航按当前路径输出 `aria-current="page"` 与短下划线；既有页面自动获得激活态，不改变导航数量与链接。
- 社交图标单独使用 `.series-footer__social-icon`，不改变既有页面验收对 `.series-footer__icon` 数量的断言。

### 7. 响应式

复用 30 / 48 / 64 / 90em 断点。桌面分类+精选并排、最新四列、专题三列；平板精选可上下、最新两列、专题两列；手机全部纵向、最新单列、专题单列、分类纵向列表；任何断点都不隐藏卡片或分类项。

### 8. 验收

新增 `scripts/verify-insights-page.mjs` 与 `verify:insights`：区块顺序、Hero 文案、面包屑、4 分类、默认选中、筛选结果、精选卡、4 最新卡顺序、3 专题卡、CTA 真实 `/contact/`、单 Footer、品牌说明、3 政策链接、3 待确认社交图标、pending 标记、390/768/1440 无横向溢出、无控制台错误、无 JS 全内容。同步更新 `verify-navigation.mjs` 的 `/insights/` 断言与响应式审计的页面首屏选择器/Footer 链接数。

## Risks / Trade-offs

- **文章详情与 CMS 未接入** → 阅读入口保持禁用 + pending，不伪造详情页；接入时替换 `SeriesPageLink` 与内容源。
- **分类筛选与路由未定** → 当前实现本页筛选，保留 `link` 配置；最终改路由时不影响卡片渲染。
- **正式图片缺失** → Hero/精选/专题 1/CTA 用 CGI 开发预览并标注非最终，其余占位；不用无关产品图冒充。
- **共享 Footer 扩展影响其它页面** → 新增字段全部可选，既有页面不传则渲染不变；回归运行 `verify:contact` / `verify:about` / `verify:bass` / `verify:solutions` / `verify:nav`。
- **参考规范文件是生成脚本，不是纯 Markdown** → 以其嵌入的规范内容为准；实施记录中注明来源。
- **Footer 激活态改变既有页面视觉** → 仅增加当前栏目下划线，不改变链接、数量或布局；通过三引擎审计确认。

## Migration Plan

1. 建立 Insights 内容配置、类型、资源 key 与 store getter。
2. 扩展 `PageFooter` 可选字段并保持既有页面默认渲染。
3. 实现各区块组件、分类筛选脚本并替换 `/insights/` 占位页。
4. 更新 `pages.ts` 的区块清单，新增 `verify:insights`，更新导航/审计脚本。
5. 跑构建、回归、三引擎审计与截图；回滚时恢复 `PlaceholderPage` 并移除 Insights 配置，Footer 可选字段可保留。

## Open Questions

- 文章详情页 URL、CMS 字段与真实文章数据。
- 分类采用本页筛选还是独立路由；「查看更多资讯」「查看全部专题」的最终行为。
- 精选卡蓝色小圆点的含义；图片/标题/分类标签的点击范围。
- 手机端分类条与专题卡的具体交互。
- Footer 社交平台名称、URL 与政策页最终文案。
- 正式 Hero、精选、最新、专题与 CTA 图片素材。
