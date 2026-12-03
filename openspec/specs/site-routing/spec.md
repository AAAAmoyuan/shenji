# site routing Specification

## Purpose

建立 8 项一级栏目的独立 URL、点击即更新地址的前端路由、持久稳定的全局导航，并为后续详情页、语言版本与 SEO 提供一致的导航契约。

## Requirements

### Requirement: Eight top-level routes have independent URLs
站点 MUST 为 `/`、`/products`、`/solutions`、`/technology`、`/capabilities`、`/about`、`/insights`、`/contact` 各提供独立 URL；每个 URL MUST 可直接打开、刷新与分享。

#### Scenario: Direct access
- **WHEN** 在浏览器直接输入任一一级路由 URL
- **THEN** 页面正常渲染，而不是 404 或跳回首页
- **THEN** 页面标题与栏目名称一致

#### Scenario: Refresh
- **WHEN** 在任一一级页面刷新
- **THEN** 停留在同一 URL 并渲染同一页面

#### Scenario: Trailing slash
- **WHEN** 访问带或不带尾斜杠的同一路由
- **THEN** 站点按统一策略解析为单一规范 URL

### Requirement: Navigation updates the URL
点击任一主导航项 MUST 将地址栏更新为目标页面 URL，并渲染对应页面内容。

#### Scenario: Click a nav item
- **WHEN** 用户点击「Bass产品」
- **THEN** URL 变为 `/products/`
- **THEN** 主内容区显示 BASS 产品系列页面

#### Scenario: Products label consistency
- **WHEN** 任一页面渲染主导航、页脚导航或页面标题
- **THEN** `/products/` 的展示名称一致为「Bass产品」
- **THEN** 不出现「产品与材料」作为该栏目名称

### Requirement: Client-side navigation with static fallback
浏览器支持时，站点 MUST 使用客户端路由完成页面切换，不整页刷新；不支持或 JavaScript 不可用时 MUST 退化为普通整页导航。

#### Scenario: JavaScript enabled
- **WHEN** 用户点击导航项且浏览器支持客户端路由
- **THEN** 内容区切换，页面不整页重载
- **THEN** URL 正常更新

#### Scenario: JavaScript disabled
- **WHEN** 用户禁用 JavaScript 后点击导航
- **THEN** 浏览器执行普通页面跳转
- **THEN** 目标页面完整渲染

### Requirement: History navigation is correct
浏览器前进与后退 MUST 恢复正确的页面与 URL，不得产生重复历史记录或错误页面。

#### Scenario: Back after navigation
- **WHEN** 用户从首页依次进入产品、关于我们，然后点击后退
- **THEN** 返回产品页面并高亮产品 tab
- **WHEN** 再点击一次后退
- **THEN** 返回首页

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

### Requirement: Global layout stays stable during navigation
全局导航、页头与页脚 MUST 在页面切换时保持存在且不重新挂载；切换 MUST NOT 出现明显白屏、闪烁或布局跳动。

#### Scenario: Header persists
- **WHEN** 在任意两个一级页面之间切换
- **THEN** 顶栏与页脚保持位置和状态
- **THEN** 主内容区执行过渡动画

#### Scenario: Reduced motion
- **WHEN** 用户启用 `prefers-reduced-motion`
- **THEN** 过渡动画被关闭或显著减弱
- **THEN** 页面切换仍然可用

### Requirement: Scroll and focus are managed after navigation
每次页面切换后，键盘焦点 MUST 移到主内容标题或主内容容器；滚动位置 MUST 对新页面回到顶部，对前进 / 后退按浏览器能力恢复。

#### Scenario: Focus after navigation
- **WHEN** 通过导航进入新页面
- **THEN** 焦点落在主内容标题或 `main` 容器
- **THEN** 下一次 Tab 从此处继续

#### Scenario: Scroll on a new page
- **WHEN** 从页面 A 进入页面 B
- **THEN** 页面 B 从顶部开始显示

### Requirement: Detail pages use independent, extensible routes
产品详情、解决方案案例与新闻文章 MUST 使用独立且可扩展的路由模式（如 `/products/{family}/{grade}`、`/solutions/{slug}`、`/insights/{slug}`）；已存在的详情页 MUST 支持直达与刷新。

#### Scenario: Detail deep link
- **WHEN** 直接打开一个已实现的详情页 URL
- **THEN** 页面正常渲染，不跳回首页

#### Scenario: Unknown detail slug
- **WHEN** 访问不存在的详情 slug
- **THEN** 返回 404 页面，而不是渲染空详情或回退首页

### Requirement: Local interactions do not create pages
页面内部的筛选、标签切换、展开收起等局部交互 MUST 使用查询参数、锚点或页内状态表达，MUST NOT 为每种状态创建独立路由。

#### Scenario: Filter does not add a route
- **WHEN** 用户在列表页切换筛选条件
- **THEN** URL 可通过查询参数反映状态（需要分享时）
- **THEN** 不生成新的静态页面

### Requirement: Language routing is explicit
中文为默认语言并使用无前缀 URL；英文版本 MUST 使用 `/en/*` 前缀，并与对应中文页面建立可发现的双向关联；只有已存在的翻译才可输出 `hreflang` 或语言切换链接。

#### Scenario: Chinese default
- **WHEN** 访问 `/products/`
- **THEN** 返回中文页面
- **THEN** canonical 为中文 URL

#### Scenario: English counterpart
- **WHEN** 某页存在英文翻译
- **THEN** 英文页面位于对应 `/en/*` URL
- **THEN** 中文与英文页面互相声明 `hreflang` 替代链接

#### Scenario: No fake translation
- **WHEN** 英文内容尚未提供
- **THEN** 不生成英文正文或语言切换链接
- **THEN** `/en/` 仅保留 `noindex` 占位

### Requirement: Server supports direct route access
部署形态 MUST 支持直接请求任一已实现路由；未知地址 MUST 返回自定义 404 页面，不得通过 SPA 回退把未知路径渲染成首页。

#### Scenario: Direct request to static host
- **WHEN** 静态服务器收到 `/technology/` 请求
- **THEN** 返回对应页面
- **WHEN** 收到 `/not-exist/`
- **THEN** 返回 404 页面

### Requirement: Per-page SEO metadata
每个一级页面与详情页 MUST 输出独立且准确的标题、描述与 canonical；同一内容 MUST NOT 复用相同标题或 canonical。

#### Scenario: Metadata differs
- **WHEN** 比较 `/products/` 与 `/solutions/` 的 HTML head
- **THEN** 标题、描述与 canonical 均不同
- **THEN** canonical 为绝对 URL

### Requirement: No broken internal links
导航、页脚与页面内所有内部链接 MUST 指向注册表中存在且可访问的路由；构建 MUST 在发现无效内部链接时失败。

#### Scenario: Invalid link fails build
- **WHEN** 某个内部链接指向未注册路径
- **THEN** 构建失败并报告来源页面与目标路径

### Requirement: Sitemap lists indexable implemented routes
站点地图 MUST 只包含可索引且已实现的路由（一级页面、已实现详情页、法律页），MUST NOT 包含 `/en/`、404、未实现的详情或草稿页面。

#### Scenario: Sitemap content
- **WHEN** 构建后读取站点地图
- **THEN** 包含所有可索引的已实现路由
- **THEN** 不包含 `/en/`、404 与未实现路径

### Requirement: Homepage is a placeholder until C3
`/` MUST 在本 change 中存在并可访问，但只输出占位骨架；正式首页内容由后续 change 替换。

#### Scenario: Homepage before C3
- **WHEN** 本 change 完成后访问 `/`
- **THEN** 页面显示占位骨架，而不是 404
- **THEN** 导航与页脚正常可用

### Requirement: Placeholder pages are structurally uniform
尚未实现内容的栏目页 MUST 显示栏目标题、一句话目的与占位版块，所有缺失内容 MUST 使用统一占位组件；已实现正式页面的栏目（`/`、`/products/`、`/solutions/`）MUST 渲染其正式页面，MUST NOT 再套用占位骨架。

#### Scenario: Visit a placeholder column
- **WHEN** 访问 `/technology` 等尚未填充的栏目
- **THEN** 页面显示标题与目的说明
- **THEN** 缺失内容以显眼占位呈现，不出现空白版块或破图

#### Scenario: Visit an implemented column
- **WHEN** 访问 `/products/` 或 `/solutions/`
- **THEN** 页面渲染其正式内容结构
- **THEN** 不出现占位页骨架或重复的栏目占位版块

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
页脚 MUST 按页面类型提供统一实现：首页与 `/products/`、`/solutions/`、`/insights/`、`/about/`、`/contact/` 以及所有产品详情页（`/products/[family]/[grade]/`，即 C1/C2/V1/T1）MUST 使用 `GlobalFooter`（5 项页面导航 + 搜索 / 语言 + 版权 + 政策链接 + 辅助图标）；其余页面（技术与研发、能力与验证、法律页、`/en/`、404）MUST 继续使用默认 Footer（8 项路由入口与法律/联系信息占位）。两类 Footer MUST NOT 在同一页面重复渲染。

#### Scenario: Six content pages use GlobalFooter
- **WHEN** 访问首页、BASS产品、解决方案、新闻与洞察、关于我们或联系我们
- **THEN** 页面只有一份 `GlobalFooter`
- **THEN** Footer 导航为 5 项：BASS产品、解决方案、新闻与洞察、关于我们、联系我们

#### Scenario: Product detail pages use GlobalFooter
- **WHEN** 访问任一产品详情页（C1、C2、V1、T1）
- **THEN** 页面只有一份 `GlobalFooter`
- **THEN** Footer 导航为 5 项，「BASS产品」显示当前栏目高亮

#### Scenario: Other pages keep default footer
- **WHEN** 访问技术与研发、能力与验证、法律页、`/en/` 或 404
- **THEN** 页面继续使用默认 Footer
- **THEN** 默认 Footer 保留 8 项路由入口与法人主体、备案号、联系方式占位

#### Scenario: No duplicate footer
- **WHEN** 检查任一页面 DOM
- **THEN** `footer` 元素数量为 1
- **THEN** 不出现默认 Footer 与 `GlobalFooter` 同时渲染

#### Scenario: Footer content
- **WHEN** 任一默认 Footer 页面渲染
- **THEN** 页脚包含 8 项路由入口
- **THEN** 法人主体、备案号、联系方式按要求显示已知值或占位

#### Scenario: Page-level footer remains six items
- **WHEN** 检查迁移后的六个内容页 Footer
- **THEN** 旧 6 项页面级 Footer 已由 5 项 GlobalFooter 取代
- **THEN** 不再同时渲染旧页面级 Footer 与 GlobalFooter

### Requirement: Error and legal pages exist
站点 MUST 提供自定义 404 页面，以及 `/legal/privacy` 与 `/legal/terms` 两个占位页。

#### Scenario: Unknown path
- **WHEN** 访问不存在的路径
- **THEN** 返回自定义 404 页面并提供返回首页的链接

#### Scenario: Legal stubs
- **WHEN** 访问 `/legal/privacy` 或 `/legal/terms`
- **THEN** 页面以占位形式说明条款待补充，不输出虚构法律文本
