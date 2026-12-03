# Tasks

## 1. 路由与导航

- [x] 1.1 在 `src/lib/routes.ts` 为 `RouteDefinition` 增加可选 `showInNav`，将 `technology` 与 `capabilities` 设为 `false`，并新增 `getPrimaryNavRoutes()`；保持 `getNavRoutes()`、`getSitemapPaths()`、`getRoute()` 对全部 8 条路由的行为不变
- [x] 1.2 修改 `src/components/Nav.astro` 桌面导航与移动菜单，统一使用 `getPrimaryNavRoutes()`；验证两者均为 6 项、顺序为首页 / Bass产品 / 解决方案 / 关于我们 / 新闻与洞察 / 联系我们，且不含技术与研发 / 能力与验证
- [x] 1.3 确认默认 `Footer` 与页面级 `PageFooter` 不被连带修改；验证默认 Footer 仍 8 项、五个页面级 Footer 仍 6 项、`/technology/` 与 `/capabilities/` 仍可直达与刷新

## 2. 激活态与保留路由

- [x] 2.1 验证直达 `/technology/` 与 `/capabilities/` 时页面正常渲染，主导航无 `aria-current`、无错误高亮；验证首页「技术与研发流程」「了解能力与验证」两个入口仍可进入对应页面
- [x] 2.2 验证 sitemap 仍包含 `/technology/` 与 `/capabilities/`，构建链接校验仍通过；不新增重定向、404 或隐藏页逻辑

## 3. 验收与文档

- [x] 3.1 更新 `scripts/verify-navigation.mjs`：桌面主导航 6 项与标签顺序、移动菜单 6 项、排除两项、保留路由无主导航激活、默认 Footer 仍 8 项；运行 `npm run check`、生产构建（含链接校验）、`verify:nav`、`verify:insights`、`verify:contact`、`verify:about`、`verify:bass`、`verify:solutions` 与 11 视口审计
- [x] 3.2 更新 `README.md`、`docs/项目现状与交付说明.md`、`docs/开发决策与问题记录.md`、`docs/responsive-test-matrix.md`：记录 6 项主导航 + 2 个保留路由、6 项页面级 Footer 与 8 项默认 Footer 的差异、首页入口与直达 URL 不变；同步记忆并核对文档数字

## Workflow follow-up

- 验收通过后归档本 change，并同步主规格。
- 是否删除两个保留页面、是否把默认 Footer 压到 6 项，另立 change。
