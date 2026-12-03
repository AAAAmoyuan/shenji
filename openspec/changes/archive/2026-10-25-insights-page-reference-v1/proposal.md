# Proposal: insights-page-reference-v1

## Why

`/insights/` 目前仍由占位骨架渲染。用户已提供《新闻与洞察规范》，要求按参考图自上而下重建「新闻与洞察」页面，并把无法确认的文章链接、图片、分类行为、更多入口、页脚政策与社交链接全部保留为可配置的待确认项，不得虚构文章数据或假路由。

## What Changes

- `/insights/` 由占位页改为正式「新闻与洞察」页面，严格按以下顺序渲染：
  1. 深色 Hero：`NEWS & INSIGHTS` / `新闻与洞察` / 两行描述 / 底部短蓝线，右侧多孔球体主视觉
  2. 面包屑：`首页 › 新闻与洞察`
  3. 内容分类（全部资讯 / 企业动态 / 技术洞察 / 应用实践） + 右侧精选资讯组合卡（左图右文）
  4. `最新资讯` 标题行 + 恰好 4 张资讯卡（桌面四列）
  5. `专题洞察` 标题行 + 恰好 3 张宽幅专题卡
  6. 深色全宽 CTA：`获取更多行业洞察` / 说明 / 「联系我们」真实链接到 `/contact/`
  7. 深色页面级 Footer：复用 `PageFooter`，增加可选品牌说明、政策链接、当前栏目下划线与待确认社交图标
- 分类默认在本页筛选「最新资讯」卡片，选中态同步；采用筛选还是路由的最终行为保持 `pending`，未确认前不创建假分类路由。
- 全部文章链接、精选/资讯/专题图片、查看更多入口与社交平台均配置化；未确认链接 `href: null`，不伪装为可用链接。
- 品牌与版权使用项目权威信息「深圳生玑科技有限公司 / shengji / © 2026」；参考图中的 `PolyMole`、`生机科技`、`© 2024` 不采用。
- 响应式：桌面 Hero 左文右球、分类+精选并排、最新四列、专题三列；平板最新两列、专题两列或缩小、精选可上下；手机纵向堆叠、最新单列、专题单列，不横向溢出。
- 新增 `verify:insights` 验收脚本，并同步导航验收、响应式审计、README、素材清单与项目现状文档。

**明确排除**：真实文章详情页与 CMS、分类独立路由、分页器、搜索、语言切换、收藏/播放/轮播控件、真实社交平台链接、正式文章图片。

## Capabilities

### New Capabilities

- `insights-page`: 新闻与洞察页的区块顺序、面包屑、分类筛选、精选资讯、最新资讯、专题洞察、CTA、共享 Footer 扩展、待确认配置、响应式与无障碍行为。

### Modified Capabilities

<!-- 无：站点路由与占位机制的系统级要求不变；Footer 扩展为可选字段，不改变既有页面的行为契约。 -->

## Impact

- 新增：`src/content/insights-page.ts`、`src/components/insights/*`、`scripts/verify-insights-page.mjs`、`openspec/changes/insights-page-reference-v1/**`。
- 修改：`src/pages/insights.astro`、`src/lib/content.ts`（类型与 `getInsightsPage()`）、`src/lib/assets.ts`（`insights.*` 资源 key）、`src/content/pages.ts`（新闻与洞察页区块清单）、`src/components/site/PageFooter.astro`（可选 tagline / policyLinks / socialLinks / 当前栏目激活态）、`src/content/contact-page.ts` 等既有 Footer 使用方（类型兼容即可）、`package.json`（`verify:insights`）、`scripts/verify-navigation.mjs`、`scripts/audit-responsive.mjs`。
- 复用：`Nav`、`BaseLayout`（`footerMode="flush"`）、`PageFooter` + `site-footer.ts`、`ConfigImage`、`ConfigLink`、`PendingTag`、`Placeholder`。
- 验证：`npm run check`、生产构建与链接校验、`verify:insights`、`verify:nav`、`verify:contact`、`verify:about`、`verify:bass`、`verify:solutions`、11 视口响应式审计、桌面/手机截图。
- 文档：`README.md`、`docs/图片素材需求与尺寸清单.md`、`docs/项目现状与交付说明.md`、`docs/开发决策与问题记录.md`、`docs/responsive-test-matrix.md`。
