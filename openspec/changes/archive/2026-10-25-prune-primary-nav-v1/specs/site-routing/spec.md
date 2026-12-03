# Spec Delta

## MODIFIED Requirements

### Requirement: Active navigation state matches the route
主导航中的当前栏目 MUST 同时具有可见的激活样式与 `aria-current` 语义；在直接打开、客户端切换与前进 / 后退后，激活状态 MUST 与实际路由一致。不在主导航中的保留路由（`/technology/`、`/capabilities/`）MUST 正常渲染，且 MUST NOT 错误高亮任何主导航项。

#### Scenario: Active state on direct load
- **WHEN** 直接打开 `/solutions/`
- **THEN** 「解决方案」显示激活状态
- **THEN** 其他主导航栏目不显示激活状态

#### Scenario: Retained route direct access
- **WHEN** 直接打开 `/technology/` 或 `/capabilities/`
- **THEN** 页面正常渲染
- **THEN** 主导航不显示任何激活项或 `aria-current`

#### Scenario: Active state after client navigation
- **WHEN** 通过点击导航切换到 `/insights/`
- **THEN** 激活状态移动到「新闻与洞察」

### Requirement: Global navigation exposes all columns
全站主导航 MUST 按固定顺序展示 6 项：首页、Bass产品、解决方案、关于我们、新闻与洞察、联系我们，并 MUST 可通过键盘操作。`/technology/` 与 `/capabilities/` MUST 保留为独立 URL 与页面，但 MUST NOT 出现在主导航或移动菜单。移动端菜单在跳转后 MUST 关闭，并可由 Escape 关闭。

#### Scenario: Six primary navigation items
- **WHEN** 任一页面渲染主导航或移动菜单
- **THEN** 恰好显示 6 项，顺序为首页、Bass产品、解决方案、关于我们、新闻与洞察、联系我们
- **THEN** 不显示「技术与研发」或「能力与验证」

#### Scenario: Keyboard navigation
- **WHEN** 用户仅用键盘浏览导航
- **THEN** 可依次聚焦 6 个主导航项并激活链接
- **THEN** 聚焦状态清晰可见

#### Scenario: Mobile menu closes after navigation
- **WHEN** 移动端菜单打开且用户激活某一栏目
- **THEN** 菜单关闭并进入目标页面
- **THEN** 焦点落在目标页面主内容

#### Scenario: Escape closes mobile menu
- **WHEN** 移动端菜单打开且用户按 Escape
- **THEN** 菜单关闭，焦点回到菜单触发按钮

### Requirement: Footer mirrors navigation and reserves legal data
页脚 MUST 保留全站 8 项路由入口（含未进入主导航的「技术与研发」「能力与验证」），并预留法人主体、备案号与联系方式位置。页脚入口 MUST NOT 被理解为当前主导航的逐项镜像。

#### Scenario: Footer content
- **WHEN** 任一页面渲染默认 Footer
- **THEN** 页脚包含 8 项路由入口
- **THEN** 法人主体、备案号、联系方式按要求显示已知值或占位

#### Scenario: Page-level footer remains six items
- **WHEN** `/products/`、`/solutions/`、`/about/`、`/insights/` 或 `/contact/` 渲染页面级 Footer
- **THEN** Footer 继续显示 6 项全站主要入口
