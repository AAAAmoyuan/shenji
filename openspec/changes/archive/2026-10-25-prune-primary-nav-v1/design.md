# Design

## Context

见 `proposal.md` 的 Why。当前 `src/lib/routes.ts` 是单一注册表，`Nav` 与默认 `Footer` 都通过 `getNavRoutes()` 取全部 8 条一级路由。用户要求只精简顶部 Tab，不删除页面，因此不能直接从注册表移除路由，也不能让 Footer 行为被连带改变。

## Goals / Non-Goals

**Goals:**

- 主导航与移动菜单输出 6 项，固定顺序。
- `/technology/`、`/capabilities/` 的页面、URL、内容、sitemap 与首页入口保持可用。
- Footer 行为保持不变；路由注册表仍完整。
- 直达保留路由时页面正常，且主导航不高亮错误项。

**Non-Goals:**

- 不删除页面、路由、内容或首页入口。
- 不修改 Footer、sitemap、404 或重定向策略。
- 不新增替代栏目或隐藏页面逻辑。

## Decisions

### 1. 路由可见性标记

`RouteDefinition` 增加可选 `showInNav?: boolean`（默认 `true`）；

- `technology` 与 `capabilities` 设为 `showInNav: false`。
- 保留 `navOrder` 原值，避免影响既有排序与测试；主导航过滤后自然得到 1、2、3、6、7、8 的顺序。
- `assertRegistry()`、`getRoute()`、`getSitemapPaths()` 仍基于完整 `topLevelRoutes`，不受影响。

### 2. 两个导航取数函数

- `getNavRoutes()`：保持现状，返回全部 8 条路由，供默认 Footer、sitemap 辅助与既有使用方。
- `getPrimaryNavRoutes()`：返回 `getNavRoutes().filter((route) => route.showInNav !== false)`，仅供 `Nav` 组件使用。
- 桌面导航与移动菜单都调用 `getPrimaryNavRoutes()`，确保两者一致。

### 3. 激活态

- `Nav` 仍用 `isRouteActive()` 判断当前路径。
- `/technology/` 与 `/capabilities/` 不在主导航列表中，因此无任何 Tab 高亮；页面标题与 Footer 仍提供上下文。
- 不新增「保留路由对应到某个 Tab」的映射，避免误导。

### 4. Footer 与 sitemap 不变

- 默认 `Footer` 继续使用 `getNavRoutes()`，仍输出 8 项；页面级 `PageFooter` 继续使用 `site-footer.ts` 的 6 项。
- `/technology/` 与 `/capabilities/` 继续在 sitemap 中，构建链接校验不报错。

### 5. 验收

- `verify:nav` 增加：桌面主导航恰好 6 项且标签/顺序正确；移动菜单恰好 6 项；不含技术与研发/能力与验证；直达 `/technology/` 与 `/capabilities/` 时主导航无 `aria-current` 且页面渲染正常；默认 Footer 仍为 8 项。
- 现有导航点击、后退、移动菜单、无 JS 检查保持不变。
- 11 视口审计回归，确认 1024–1279px 紧凑导航无遮挡；页面总数与 sitemap 不变。

## Risks / Trade-offs

- **保留路由无主导航激活态** → 这是用户选择的直接结果；页面本身、首页入口与 Footer 仍可达。
- **Footer 与主导航数量不一致** → 符合用户「只移除 Tab」的选择；规格已明确 Footer 不是逐项镜像。后续如需统一另立 change。
- **未来新增栏目** → 默认 `showInNav: true`，只有显式 `false` 才隐藏，避免误隐藏。
- **缓存/构建产物** → 纯静态输出，重新构建即可；无运行时迁移。

## Migration Plan

1. 路由类型增加 `showInNav`，为两项设置 false，新增 `getPrimaryNavRoutes()`。
2. `Nav` 改用 `getPrimaryNavRoutes()`；Footer 不动。
3. 更新 `verify:nav` 断言，运行 check/build/verify/audit。
4. 更新文档与决策记录；回滚只需恢复 `Nav` 使用 `getNavRoutes()` 或移除两个 false 标记。

## Open Questions

- 后续是否也要把默认 Footer 从 8 项压到 6 项（本 change 不做）。
- 两个保留页面是否最终会删除、合并或重新启用导航（另立 change）。
