# Proposal: nav-sub-tabs-v1

## Why

用户要求参考 `goertek.com` 的顶部 Tab 栏改造本站主导航，把单层栏目改成**带二级子标签**的结构：桌面端在导航项正下方展开子菜单，移动端可折叠展开。现有导航只有 6 个胶囊按钮，既无法从主导航直达 BASS 各型号详情页，也无法直达长页面（解决方案 / 关于我们 / 新闻与洞察 / 联系我们）的区段。

## What Changes

- 主导航视觉从「胶囊底色 + 白字」改为**纯文字栏目 + 2px 下划线**：hover / 键盘聚焦时下划线自左向右展开，当前栏目常亮下划线并保持 `aria-current="page"`。
- 5 个栏目增加二级子标签面板（`src/lib/routes.ts` 的 `RouteDefinition.children`）：
  - Bass产品 → 产品总览 / C-BASS 声学微球 / V-BASS V1 / T-BASS T1（指向既有详情路由）
  - 解决方案 → 产品原理 / 声学性能 / 材料优势 / 应用场景 / 产品系列 / 工程支持（页内锚点）
  - 关于我们 → 发展历程 / 公司简介 / 核心团队 / 支持与设备（页内锚点）
  - 新闻与洞察 → 精选资讯 / 最新资讯 / 专题洞察（页内锚点）
  - 联系我们 → 联系方式 / 在线留言 / 合作咨询（页内锚点）
- 桌面端面板贴着页头下沿展开（无间隙、深色实底、仅底部圆角），与歌尔的层级关系一致；最后一个栏目改为右对齐，避免窄视口溢出。
- 移动端每个栏目右侧增加 44×44 展开按钮（`aria-expanded` / `aria-controls`）+ 缩进子列表；点击任一链接后菜单关闭。禁用 JavaScript 时子列表常显、按钮隐藏。
- 为锚点补齐 section id：`solutions-applications` / `solutions-series` / `solutions-engineering` / `about-history` / `about-profile` / `about-team` / `about-support` / `insights-discover` / `insights-latest` / `insights-topics` / `contact-info` / `contact-cooperation`。
- 页头内层改为固定 `--header-height` 高度，使下划线落在页头底边、面板与页头无缝衔接。
- 扩展 `scripts/verify-navigation.mjs`：子标签数量、hover 展开、键盘进入、跨页锚点对齐、移动端折叠与跳转后关闭。

**明确排除**：不复制歌尔的浅色顶栏与荧光绿配色（沿用本站深色令牌与蓝色强调色）；不新增页面或 CMS 字段；不改 6 项主导航的顺序与范围；不改 Footer；不引入新的客户端框架。

## Capabilities

### New Capabilities

<!-- 无 -->

### Modified Capabilities

- `site-routing`：新增「主导航提供二级子标签」要求，覆盖桌面 hover / 聚焦展开、键盘可达、跨页锚点定位、移动端折叠与跳转后关闭，以及子标签数据必须来自路由注册表。

## Impact

- 修改：`src/lib/routes.ts`（`NavChild`、`children` 与校验）、`src/components/Nav.astro`（桌面 / 移动结构、样式与脚本）、`src/layouts/BaseLayout.astro`（页头内层高度）、12 个页面 section 的 `id`、`scripts/verify-navigation.mjs`、`README.md`、`docs/开发决策与问题记录.md`（D-46）、`docs/项目现状与交付说明.md`。
- 不变：6 项主导航的顺序与 URL、`/technology/` 与 `/capabilities/` 的保留路由行为、Footer 两类实现、内容层与资源层 key、SEO 与 sitemap。
- 验证：`npm run check`、生产构建（含链接校验）、`verify:nav`（61/61）、`verify:footer`（114/114）、`verify:home-unified`、11 视口审计的断点 / 页头项（断点失败 0）。

## Risks / Trade-offs

- **hover 在触屏不可用** → 移动端改为显式展开按钮，不依赖 hover；桌面面板同时支持键盘聚焦展开。
- **子标签指向锚点后内容顺序变化会失效** → 锚点 id 与 section 绑定，移动 section 时需同步 `routes.ts`；构建期只校验路径，锚点存在性由 `verify:nav` 的跳转断言兜底。
- **面板遮挡首屏内容** → 面板不透明、带阴影，并贴着页头下沿；`Escape` 收起面板并归还焦点。
- **最后一个栏目面板右对齐** → 与其余居中面板略有差异，但优先保证 1024–1440px 不横向溢出。
