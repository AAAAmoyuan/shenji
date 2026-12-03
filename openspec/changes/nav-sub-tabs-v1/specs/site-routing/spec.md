# Spec Delta

## ADDED Requirements

### Requirement: Primary navigation exposes second-level sub-tabs
主导航 MUST 为 Bass产品、解决方案、关于我们、新闻与洞察、联系我们 5 个栏目提供二级子标签；首页 MUST NOT 有子标签。子标签数据 MUST 来自 `src/lib/routes.ts` 的路由注册表（`RouteDefinition.children`），MUST NOT 在组件中硬编码；href MUST 为站内绝对路径，指向已存在的详情路由或页面 section 锚点。目标未确认的子标签 MUST 以 `pending` 标注，MUST NOT 伪装成可用的确认内容。

#### Scenario: Desktop hover reveals panel
- **WHEN** 用户在桌面视口将指针移到带子标签的栏目
- **THEN** 该栏目显示下划线激活反馈，且在导航项正下方、贴页头下沿展开二级面板
- **THEN** 面板列出该栏目的全部子标签

#### Scenario: Panel closes without leaving
- **WHEN** 指针离开栏目且焦点不在该栏目的面板内
- **THEN** 面板收起，页面不跳转

#### Scenario: Keyboard reaches sub-tabs
- **WHEN** 用户仅用键盘依次 Tab
- **THEN** 聚焦到带子标签的栏目时面板展开，下一次 Tab 进入该面板的第一个子标签
- **THEN** 焦点样式清晰可见

#### Scenario: Escape closes panel
- **WHEN** 桌面端子标签面板展开且用户按 Escape
- **THEN** 面板收起，焦点回到该栏目的链接

#### Scenario: Sub-tab anchor lands below header
- **WHEN** 用户激活指向页内锚点的子标签（如「声学性能」）
- **THEN** 页面切换到目标路由，URL 带对应 hash
- **THEN** 目标 section 顶部不低于固定页头底边，标题不被遮挡

#### Scenario: Mobile sub-tabs collapse and close menu
- **WHEN** 移动端菜单打开
- **THEN** 每个带子标签的栏目显示独立展开按钮（`aria-expanded` 默认 `false`），子列表默认折叠
- **THEN** 激活展开按钮显示子列表并同步 `aria-expanded`
- **THEN** 激活任一子标签后菜单关闭并进入目标页面

### Requirement: Active navigation state remains single-column
二级子标签 MUST NOT 参与当前栏目高亮判定。任一页面上，主导航 MUST 只有一个栏目带 `aria-current="page"` 与常亮下划线，子标签中的当前页面 MUST NOT 追加第二个主导航激活态。

#### Scenario: Detail page keeps parent active
- **WHEN** 直接打开 `/products/acoustic-microspheres/c-series/`
- **THEN** 「Bass产品」保持激活态与下划线
- **THEN** 其余 5 个栏目无激活态
