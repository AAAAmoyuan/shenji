# Proposal: prune-primary-nav-v1

## Why

用户要求精简顶部 Tab 栏，移除「技术与研发」「能力与验证」两个入口。两者暂未具备正式运营内容，保留在主导航会分散导航注意力。用户已确认本次**只移除主导航 / 移动菜单中的入口**，不删除页面、不改 URL、不移除首页入口。

## What Changes

- 顶部主导航从 8 项调整为 6 项，固定顺序：首页、Bass产品、解决方案、关于我们、新闻与洞察、联系我们。
- 移动菜单复用同一主导航列表，因此同步移除「技术与研发」「能力与验证」。
- `/technology/` 与 `/capabilities/` 页面、独立 URL、内容配置、sitemap 与首页入口**保持不变**；仍可直达、刷新与分享。
- 页脚保持现状：默认 `Footer` 仍输出 8 项路由入口；页面级 `PageFooter` 仍为 6 项。本 change 不修改 Footer。
- 直达两个保留页面时，主导航不高亮任何 Tab（它们已不在主导航中），页面本身正常渲染。
- 新增导航可见性标记（`showInNav`）与 `getPrimaryNavRoutes()`；`getNavRoutes()` 继续供 Footer、sitemap 与既有路由使用。
- 更新导航验收脚本与文档，明确「6 项主导航 + 2 个保留路由」的新结构。

**明确排除**：不删除页面、不删除路由、不移除首页入口、不修改 Footer、不改变 sitemap、不新增重定向或 404 行为。

## Capabilities

### New Capabilities

<!-- 无 -->

### Modified Capabilities

- `site-routing`: 主导航由 8 项改为 6 项；保留 `/technology/` 与 `/capabilities/` 独立 URL 但不再出现在主导航 / 移动菜单；页脚继续保留 8 项路由入口；保留路由直达时主导航无激活项。

## Impact

- 修改：`src/lib/routes.ts`（`showInNav`、`getPrimaryNavRoutes()`）、`src/components/Nav.astro`（使用主导航列表）、`scripts/verify-navigation.mjs`（6 项主导航、保留路由无激活、Footer 仍 8 项）、`README.md`、`docs/项目现状与交付说明.md`、`docs/开发决策与问题记录.md`、`docs/responsive-test-matrix.md`。
- 不变：`src/pages/technology.astro`、`src/pages/capabilities.astro`、`src/content/pages.ts`、`src/components/Footer.astro`、`src/lib/routes.ts` 的路由注册与 sitemap 输出。
- 验证：`npm run check`、生产构建（含链接校验）、`verify:nav`、`verify:insights`、`verify:contact`、`verify:about`、`verify:bass`、`verify:solutions`、11 视口审计。

## Risks / Trade-offs

- **直达保留页面时没有主导航激活态** → 这是「保留页面但移出导航」的预期结果；页面标题与 Footer 仍提供上下文。
- **移动菜单与桌面导航不一致** → 两者共用 `getPrimaryNavRoutes()`，不会分叉。
- **Footer 仍显示 8 项** → 按用户选择保留现状；如果后续要把 Footer 也压到 6 项，另立 change。
- **导航项减少影响 1024–1279px 紧凑导航** → 空间更宽裕，回归三引擎审计确认无遮挡。
