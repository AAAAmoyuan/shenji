# Proposal: unify-global-footer

## Why

首页使用默认 Footer，五个内容页使用 `PageFooter`；两套底部结构在品牌、导航数量、工具区、政策链接与当前页高亮上不一致，维护成本高且容易出现页面间偏差。用户提供《PolyMole 官网六页面统一 Footer 页脚组件规范》，要求把首页、BASS 产品、解决方案、新闻与洞察、关于我们、联系我们六个页面的底部统一为同一份 `GlobalFooter`。

## What Changes

- 将现有 `PageFooter` 重构并重命名为 `GlobalFooter`，作为六个页面的唯一 Footer 实现；不复制六份 Footer 代码。
- 统一结构：
  - 第一行：品牌区（Logo + 字标 + 品牌口号，点击回首页） / 5 项页面导航 / 搜索入口 + `CN | EN`
  - 细水平分隔线
  - 第二行：版权 / 隐私政策 + 使用条款 + 网站地图 / 3 个待确认辅助图标
- Footer 导航统一为 5 项：BASS产品、解决方案、新闻与洞察、关于我们、联系我们；不新增首页项，Logo 承担回首页。
- 当前页高亮：内容页高亮对应项；首页不强制高亮；仅用文字状态 + 短蓝线，不使用大面积色块。
- 六个页面全部改用 `GlobalFooter`，每页只渲染一份 Footer；页面主体、Hero、卡片、业务交互与顶部导航不变。
- 搜索、语言切换与辅助图标复用全站配置；未实现/未确认前保持禁用并标记 pending，不伪造功能或平台。
- 品牌与版权使用项目权威信息「深圳生玑科技有限公司 / shengji / © 2026」，不采用参考图的 `PolyMole` / `© 2024`；品牌口号采用参考规范文案并标记待确认。
- 未列入的页面（技术与研发、能力与验证、法律页、`/en/`、404、产品详情）按修改边界**保持现有默认 Footer**，本 change 不越界修改。
- 新增 `verify:footer`，对六个页面做统一结构、导航数量、当前项、政策链接、工具区、单 Footer 与响应式验收；同步更新既有页面验收与审计脚本。

**明确排除**：不修改顶部导航、Hero、页面主体、卡片或业务交互；不实现搜索、语言切换、真实社交平台；不新增业务路由；不修改六个页面之外页面的 Footer。

## Capabilities

### New Capabilities

- `global-footer`: 六个页面统一 Footer 的结构、品牌区、5 项导航、搜索/语言工具、政策链接、辅助图标、当前项高亮、响应式、无障碍与 pending 配置。

### Modified Capabilities

- `site-routing`: 六个内容页面的 Footer 从原有 6 项页面级 Footer 改为 5 项 `GlobalFooter`；其余页面继续使用 8 项默认 Footer。主导航与路由不变。

## Impact

- 新增：`src/components/site/GlobalFooter.astro`（由 `PageFooter.astro` 重构）、`scripts/verify-global-footer.mjs`、`openspec/changes/unify-global-footer/**`。
- 修改：`src/pages/index.astro`、`src/pages/products.astro`、`src/pages/solutions.astro`、`src/pages/insights.astro`、`src/pages/about.astro`、`src/pages/contact.astro`、`src/content/site-footer.ts`（tagline / 5 项 nav / policyLinks / socialLinks）、`src/content/insights-page.ts`（移除页面级 footer 扩展，改用共享配置）、`src/lib/content.ts`（`GlobalFooterConfig` 别名与类型兼容）、`package.json`（`verify:footer`）、`scripts/verify-{bass,solutions,about,contact,insights}-page.mjs`、`scripts/audit-responsive.mjs`。
- 复用：`Nav`、`BaseLayout`（`footerMode="flush"`）、`Placeholder`、`PendingTag`、`contentStore`、`site-footer.ts`。
- 不变：默认 `Footer.astro` 与 `SiteLayout` 的页面（技术与研发、能力与验证、法律页、`/en/`、404、产品详情）；顶部导航、路由表、sitemap 与页面主体。
- 验证：`npm run check`、生产构建与链接校验、`verify:footer`、`verify:nav`、五个页面专项验收、11 视口审计。
- 文档：`README.md`、`docs/项目现状与交付说明.md`、`docs/开发决策与问题记录.md`、`docs/responsive-test-matrix.md`。

## Risks / Trade-offs

- **项目品牌与参考图冲突** → 使用项目权威信息 shengji / 深圳生玑 / © 2026；参考图的 PolyMole / © 2024 不采用。
- **搜索 / 语言 / 社交图标未实现** → 保留统一配置入口，禁用并标 pending，不伪装可用。
- **只改六个页面** → 其余页面仍使用默认 Footer，站内会出现两种 Footer；这是规范 §1.2 的边界，后续可另立 change 统一。
- **Footer 从 6 项变 5 项** → 移除首页项，由品牌 Logo 回首页；更新所有页面验收与审计计数。
- **首页从默认 Footer 切换为深色 GlobalFooter** → 只影响 Footer，首页主体不变；三引擎审计确认无布局回归。
