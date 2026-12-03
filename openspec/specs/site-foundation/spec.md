# site foundation Specification

## Purpose

提供整个站点赖以构建的静态工程底座：可重复的生产构建、可配置的站点域名、统一的文档壳与 SEO 基线，以及默认零客户端运行时的页面输出。

## Requirements

### Requirement: Static production build
站点 MUST 能通过单条构建命令产出可部署的静态文件，且运行时不依赖 Node 服务。

#### Scenario: Production build succeeds
- **WHEN** 开发者在项目根目录执行构建命令
- **THEN** 生成 `dist/` 目录，包含 HTML、CSS 与静态资源
- **THEN** 构建以退出码 0 结束

#### Scenario: Static server serves the output
- **WHEN** 将 `dist/` 交给任意静态文件服务器托管
- **THEN** 首页与后续添加的路由可直接访问，无需服务端渲染

### Requirement: Site origin comes from configuration
站点 MUST 从一个环境变量读取公开访问域名，用于 canonical、站点地图与社交分享元数据；域名 MUST NOT 写死在源码中。

#### Scenario: Configured origin is used
- **WHEN** 构建时提供了站点域名环境变量
- **THEN** 生成的 canonical 与分享链接使用该域名

#### Scenario: Missing origin fails fast
- **WHEN** 构建时未提供站点域名且代码中存在生成绝对 URL 的需求
- **THEN** 构建失败并给出明确指出缺失变量名的错误信息

### Requirement: Document shell for every page
每个页面 MUST 由统一文档壳渲染，包含 `lang="zh-CN"`、viewport、页面标题、描述、canonical 与基础 Open Graph 元数据。

#### Scenario: Page metadata is rendered
- **WHEN** 任一页面渲染
- **THEN** 输出包含标题、描述、canonical 与 `og:title` / `og:description` / `og:type`
- **THEN** 页面语言声明为 `zh-CN`

#### Scenario: Missing page description is visible in development
- **WHEN** 页面未提供描述
- **THEN** 开发构建给出警告，指出缺少描述的页面

### Requirement: Layout reserves header and footer
基础布局 MUST 提供页头与页脚区域，并预留 LOGO 位与法人主体位；本能力 MUST NOT 实现具体导航项或页脚内容。

#### Scenario: Header slot renders without navigation
- **WHEN** 任一页面使用基础布局
- **THEN** 页头区域存在，并包含固定尺寸的 LOGO 占位位
- **THEN** 不输出任何写死的导航链接

#### Scenario: Footer slot renders without legal text
- **WHEN** 任一页面使用基础布局
- **THEN** 页脚区域存在并预留法人主体位置
- **THEN** 不输出写死的版权主体

### Requirement: No UI framework runtime; navigation script allowed
页面 MUST NOT 引入 React / Vue / Svelte 等 UI 框架运行时。默认不加载客户端脚本；站点导航 MAY 加载 Astro 自带的 View Transitions 脚本，其他脚本 MUST 由组件显式声明。

#### Scenario: Static page has no framework bundle
- **WHEN** 构建一个不含交互组件的页面
- **THEN** 输出中不包含 UI 框架运行时脚本

#### Scenario: Navigation script is not a framework runtime
- **WHEN** 站点启用客户端导航
- **THEN** 输出中可包含 Astro 的导航脚本
- **THEN** 输出中仍不包含 React / Vue / Svelte 运行时

#### Scenario: Interactive component opts in
- **WHEN** 某组件显式声明需要客户端交互
- **THEN** 仅该组件加载其所需脚本，页面其余部分保持静态
