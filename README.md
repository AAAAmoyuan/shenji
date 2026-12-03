# shengji 官网

shengji 材料科技公司企业官网。当前完成 **C1 site-foundation + C2 content-model + C3 首页第一版 + C4 Bass 产品系列页（V2 参考图还原）+ C5 声学材料解决方案页 + C8 关于我们页 + C9 新闻与洞察页 + C10 联系我们页**：Astro 静态底座、8 条独立 URL、主导航与客户端切换、首页六个核心区、Hero + 三个系列行 + 深色 Footer 的 BASS 产品页（`/products/`）、Hero + 产品原理 + 材料优势 + 应用场景 + 产品系列 + 工程支持 + Footer 的解决方案页（`/solutions/`）、Hero + 发展历程 / 公司介绍 / 核心团队 / 政府与企业支持 / 设备投入 + Footer 的关于我们页（`/about/`）、Hero + 分类筛选 / 精选资讯 / 最新资讯 / 专题洞察 / CTA + Footer 的新闻与洞察页（`/insights/`），以及 Hero + 联系方式 / 在线留言 / 合作咨询 / CTA + Footer 的联系我们页（`/contact/`）。面向业务方的现状、验收与计划见 `docs/项目现状与交付说明.md`；图片素材需求与尺寸见 `docs/图片素材需求与尺寸清单.md`。

## 技术栈

- **Astro 7.4**（静态输出）
- **Astro View Transitions / ClientRouter**：点击导航更新 URL，内容区过渡，顶栏与页脚保持不重挂载
- TypeScript strict
- 原生 CSS + 设计令牌（`src/styles/tokens.css`）
- 不引入 React / Vue / Svelte 等 UI 框架

## 环境要求

- Node.js >= 22.22
- npm >= 9.6

## 常用命令

```bash
npm install          # 安装依赖
npm run dev          # 本地开发，默认 http://localhost:4321
npm run check        # Astro + TypeScript 检查
npm run build        # 生产构建 + 内部链接校验，必须提供 SITE_URL
npm run build:pages  # 子路径部署构建（附 base 前缀校验），配合 SITE_URL + BASE_PATH
npm run preview      # Astro 预览 dist/
npm run pending      # 导出所有 status: pending 的内容与资源
npm run images       # 重新生成 WebP 多档尺寸与 src/lib/image-variants.ts（需 Python + Pillow）
npm run verify:nav   # 导航与交互验收（需先启动 4322 端口的预览服务）
npm run verify:bass  # Bass 产品页验收（需先启动 4322 端口的预览服务）
npm run verify:solutions  # 解决方案页验收（需先启动 4322 端口的预览服务）
npm run verify:about    # 关于我们页验收（需先启动 4322 端口的预览服务）
npm run verify:contact  # 联系我们页验收（需先启动 4322 端口的预览服务）
npm run verify:insights # 新闻与洞察页验收（需先启动 4322 端口的预览服务）
npm run verify:product-details  # 产品详情页验收（需先启动 4322 端口的预览服务）
npm run verify:footer   # 六页统一 GlobalFooter 验收（需先启动 4322 端口的预览服务）
npm run audit:responsive  # 11 视口响应式审计（需先启动 4326 端口的预览服务）
```

### 生产构建

`SITE_URL` 是必填项，缺失时构建失败并提示变量名：

```bash
SITE_URL="https://your-domain.example" npm run build
```

构建流程：`astro build` → `scripts/check-links.mjs` 扫描 `dist/**/*.html` 的站内链接；任何无效内部链接都会让构建以非 0 退出。

### 部署到 GitHub Pages

线上地址：**https://aaaamoyuan.github.io/shenji/**（仓库 `AAAamoyuan/shenji`，项目子路径部署，base = `/shenji/`）。

- 构建参数：`SITE_URL=https://aaaamoyuan.github.io`、`BASE_PATH=/shenji/`。
- `BASE_PATH` 决定 `astro.config.mjs` 的 `base`，站内链接与静态资源由 `src/lib/url.ts` 的 `withBase()` 统一加前缀；本地开发与根路径部署时默认 `/`，行为不变。
- 推送到 `main` 后由 `.github/workflows/deploy.yml` 自动构建并发布：解析 owner/repo 推导 `SITE_URL` 与 `BASE_PATH`（仓库名为 `<owner>.github.io` 时自动用根路径），构建后跑 `scripts/verify-base-prefix.mjs` 校验每个站内路径都带前缀，再上传 `dist/`。
- 首次启用：仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。

本地复现 Pages 构建：

```bash
SITE_URL="https://aaaamoyuan.github.io" BASE_PATH="/shenji/" npm run build:pages
BASE_PATH="/shenji/" npx astro preview --port 4330   # 访问 http://127.0.0.1:4330/shenji/
```

> Windows Git Bash 下 `/shenji/` 会被 MSYS 当成路径转换，需要加 `MSYS_NO_PATHCONV=1`（CI 的 Linux 环境无此问题）。

若之后换成自定义域名：`SITE_URL` 改为域名、`BASE_PATH` 留空（即 `/`），并在 `public/` 放 `CNAME`。


### 浏览器验收

```bash
npm run build
SITE_URL="https://your-domain.example" npx astro preview --port 4322
BASE_URL=http://localhost:4322 npm run verify:nav
BASE_URL=http://localhost:4322 npm run verify:bass
BASE_URL=http://localhost:4322 npm run verify:solutions
BASE_URL=http://localhost:4322 npm run verify:about
BASE_URL=http://localhost:4322 npm run verify:contact
BASE_URL=http://localhost:4322 npm run verify:insights
BASE_URL=http://localhost:4322 npm run verify:footer
BROWSER=webkit BASE_URL=http://localhost:4322 npm run verify:nav
```

验收覆盖：客户端切换、URL 更新、前进 / 后退、激活态、焦点、滚动、无 JS 回退、移动菜单、Escape、reduced motion、详情页直达、404、无无效链接；`verify:bass` 另覆盖 Hero 文案、三系列顺序、12 张卡片数量与顺序、待确认标记、GlobalFooter、响应式列数与无 JS 全量内容；`verify:solutions` 覆盖七区域顺序、3/4/4/3/5 数量与顺序、图标/图片占位、GlobalFooter 与无 JS 全量内容；`verify:about` 覆盖六区域顺序、6 个年份、4 张团队卡、3 行支持表格、8 张设备图、单 Footer、响应式列数与无 JS 全量内容；`verify:contact` 覆盖六区域顺序、4 条联系信息、确认电话、5 个表单字段、必填校验、未接入接口状态、示意地图、4 个合作入口、CTA、单 Footer、响应式列数与无 JS 全量内容；`verify:insights` 覆盖七区域顺序、分类筛选、精选卡、4 张最新卡、3 张专题卡、CTA、统一 Footer、响应式列数与无 JS 全量内容；`verify:footer` 覆盖首页与五个内容页的单 Footer、品牌、5 项导航、当前项、搜索/语言、政策链接、辅助图标、响应式与无 JS 结构。

### 响应式审计

```bash
npm run build
SITE_URL="https://your-domain.example" npx astro preview --port 4326

BASE_URL=http://localhost:4326 npm run audit:responsive              # Chrome
BASE_URL=http://localhost:4326 BROWSER=edge npm run audit:responsive  # Edge
BASE_URL=http://localhost:4326 BROWSER=webkit npm run audit:responsive  # Safari 引擎代理
```

审计覆盖 11 个规定视口 × 12 个页面，检查横向溢出、顶栏遮挡、导航模式、44px 触控目标与移动菜单边界。结果写入 `docs/responsive-audit-{chrome|edge|webkit}.json`，汇总见 `docs/responsive-test-matrix.md`。WebKit 结果只是引擎代理，不等同 Safari 实测。

## 路由

| 路径 | 栏目 |
|---|---|
| `/` | 首页 |
| `/products/` | Bass产品 |
| `/solutions/` | 解决方案 |
| `/technology/` | 技术与研发 |
| `/capabilities/` | 能力与验证 |
| `/about/` | 关于我们 |
| `/insights/` | 新闻与洞察 |
| `/contact/` | 联系我们 |
| `/legal/privacy/`、`/legal/terms/` | 法律页 |
| `/en/` | 英文命名空间占位（`noindex`） |

产品详情：`/products/acoustic-microspheres/{c1|c2|v1|t1}/`。

路由注册表单一定义在 `src/lib/routes.ts`，导航、页脚与 sitemap 都从这里派生。`/technology/` 与 `/capabilities/` 仍是独立可达页面，但**不进入顶部主导航 / 移动菜单**；首页入口与默认 Footer 链接保留。

### URL 策略

- 构建使用目录输出（`dist/technology/index.html`）。
- `trailingSlash: 'ignore'`：带 / 不带尾斜杠都可访问。
- canonical 在 `BaseLayout` 中统一规范为**带尾斜杠的单一 URL**。
- 静态服务器应能解析目录索引；`npx serve dist` 可直接验证。Nginx 参考：

```nginx
server {
  root /var/www/shengji/dist;
  index index.html;

  location / {
    try_files $uri $uri/ $uri/index.html =404;
  }

  error_page 404 /404.html;
  location = /404.html { internal; }
}
```

不要配置 SPA 回退到 `index.html`，否则未知路径会被渲染成首页。

### 详情路由维护

产品型号白名单在 `src/lib/routes.ts` 的 `productDetailRoutes` 中。新增详情页时：

1. 在 `productDetailRoutes` 中加入 `family / grade / path / title / description`。
2. 构建后会自动生成对应页面并加入 sitemap。

未知 slug 不会生成页面，由静态服务器的 404 处理。解决方案与新闻详情路由模式已定义（`detailPatterns`），等内容明确后再加入白名单。

## 导航

- 8 条一级路由定义在 `src/lib/routes.ts`；顶部主导航与移动菜单展示其中 6 项，固定顺序：首页 / Bass产品 / 解决方案 / 关于我们 / 新闻与洞察 / 联系我们。
- `getPrimaryNavRoutes()` 供主导航与移动菜单使用；`getNavRoutes()` 保留全部 8 条路由，供默认 Footer 与 sitemap 使用。`/technology/`、`/capabilities/` 可直达且保留首页入口，但不在主导航中，因此直达时主导航无激活项。
- 首页与五个内容页使用统一 `GlobalFooter`，呈现 5 项主要入口（BASS产品 / 解决方案 / 新闻与洞察 / 关于我们 / 联系我们）；其余页面继续使用默认 `Footer`，输出 8 项路由入口。
- 点击导航是真实链接；ClientRouter 在浏览器支持时接管，URL 正常更新，页面不整页刷新。
- 顶栏为 `position: fixed` 悬浮层，脱离文档流、不占页面高度；半透明背景 + 模糊，滚动时保持可见。
- 主导航为**纯文字栏目 + 下划线激活态**（结构参考 goertek.com）：hover / 键盘聚焦时 2px 下划线自左展开，不再使用胶囊底色。
- 5 个栏目带**二级子标签**：Bass产品、解决方案、关于我们、新闻与洞察、联系我们。桌面端在导航项正下方展开贴页头下沿的面板；移动端在每个栏目右侧提供 44×44 展开按钮与缩进子列表。禁用 JavaScript 时移动端子列表常显、折叠按钮隐藏，不出现死控件。
- 子标签的展开同时支持鼠标 hover 与键盘聚焦；`Escape` 收起面板并把焦点还给栏目链接。
- 子标签数据在 `src/lib/routes.ts` 的 `RouteDefinition.children` 中维护（`label` / `href` / 可选 `pending`）；链接只能是站内绝对路径，构建期会校验。子标签可指向详情路由（如 `/products/acoustic-microspheres/c-series/`）或页内锚点（如 `/solutions/#solutions-acoustic`）。
- 页内锚点目标由各 section 的 `id` 提供；页头高度已计入 `scroll-padding-top`，跳转后标题不会压到顶栏下。
- 顶栏与页脚使用 `transition:persist`，切换时不重新挂载。
- 顶栏使用独立 `view-transition-name` 并禁用其快照动画，避免被根页面交叉淡化带走而闪烁。
- 激活态同时使用视觉样式与 `aria-current="page"`；客户端切换、直达、前进 / 后退后都会更新。
- 切换后焦点移到页面 `h1`（或 `main`），新页面滚动到顶部；前进 / 后退的滚动恢复由 ClientRouter 处理。
- 禁用 JavaScript 时退化为普通整页跳转。
- 移动端菜单在跳转后关闭，Escape 关闭并把焦点还给触发按钮。

## 全局 Footer

首页、`/products/`、`/solutions/`、`/insights/`、`/about/`、`/contact/` 共用 `src/components/site/GlobalFooter.astro`，配置集中在 `src/content/site-footer.ts`：

- 第一行：品牌（Logo 占位 + 深圳生玑科技有限公司 + shengji，点击回首页）、品牌口号、5 项页面导航（带细竖线与当前项短蓝线）、搜索 + `CN | EN`。
- 第二行：版权、隐私政策 / 使用条款 / 网站地图（真实路由）、3 个待确认辅助图标。
- 深色背景 + 细水平分隔线；桌面三段横排，手机纵向堆叠；导航可换行、无横向溢出。
- 搜索、语言切换与辅助图标尚未实现时保持禁用 + 待确认，不伪造功能或平台。
- 其余页面（技术与研发、能力与验证、法律页、`/en/`、404、产品详情）继续使用默认 `Footer`，不属于本次六页统一范围。

## 首页

首页按 `参考图/首页参考图组件拆解与OpenSpec实施说明.md` 实现，由 `HomeShell` + 有序组件配置组合：

| 区 | 组件 | 说明 |
|---|---|---|
| Hero | `HeroSection` | 全幅 CGI 轮播背景 + 文字浮层、双 CTA、产品标注、暂停/播放 |
| 数据带 | `MetricsStrip` | 6 个有出处指标 + 能力入口 |
| 产品 | `ProductCategoryShowcase` | 三张分类卡，整卡进入 `/products/` |
| 方案 | `SolutionShowcase` | 三个编号场景，整卡进入 `/solutions/` |
| 研发 | `RAndDProcess` | 六阶段横向 / 移动纵向流程 |
| 公司 | `CompanyOverview` | 单张全幅背景图 + 框架 7.2 简介 + 能力摘要；基地实景待补 |

- 组件顺序：`src/content/home-config.ts`；注册表：`src/components/home/registry.ts`。
- 内容：`src/content/home.ts`；素材：`src/lib/assets.ts`。
- Hero 使用 3 张 CGI 材料图轮播（WebP，6.5s 自动切换，可暂停；减少动态效果时停止）；声学卡使用 CGI 材料图。
- 关于我们使用单张 CGI 材料背景 + 文字/能力浮层，非轮播；页面标注“基地实景待补充”。
- 显示 / 集成电路 / 场景 / 基地实景图仍为占位。
- 第 7–8 区（历程 / 案例 / 新闻 / 联系 CTA）不在首页第一版。

## Bass产品页

`/products/` 按 `参考图/PolyMole_BASS产品系列页V2_OpenSpec规范_待确认项配置化.md` 实现，页面只包含五个区域，顺序固定：

| 区 | 组件 | 说明 |
|---|---|---|
| Hero | `SeriesHero` | 全宽深色背景、英文眉题、`BASS 产品系列`、两行描述、短蓝线，无 CTA |
| C-BASS 行 | `ProductSeriesRow` | 左介绍、右材料图与图注（两列，无应用区） |
| V-BASS 行 | `ProductSeriesRow` | 同结构，浅蓝灰背景 |
| T-BASS 行 | `ProductSeriesRow` | 同结构，浅灰白背景 |
| Footer | `GlobalFooter` | 六页统一深色 Footer：品牌、5 项导航、工具、政策与辅助图标 |

- 配置：`src/content/bass-series-page-v2.ts`，通过 `contentStore.getBassSeriesPageV2()` 读取；三个系列共用一个行组件。
- 系列行为**左文案 + 右材料图**两列：文案含系列代码、名称、特点、两行说明与「查看详情」；材料图按 3:4 竖幅展示并带图注。桌面端两列居中成组，平板并排，手机上下堆叠。
- 「典型应用场景」模块已于 2026-11-16 移除（D-47）；产品用途由各型号详情页的应用区承接。
- 本页使用统一 `GlobalFooter`；顶部导航保留现状。品牌与版权使用项目权威信息：深圳生玑科技有限公司 / shengji / © 2026。
- 待确认项全部有配置入口并进入 `npm run pending`：Hero 原图与裁切位置、遮罩、材料图转正、搜索、CN/EN、辅助图标等。未确认链接 `href` 为 `null`，渲染为待确认文本或禁用控件。
- 素材：三个系列材料图与 Hero 背景均已接入真实产品摄影（`bass-c1.png` / `bass-v.png` / `bass-t.png`），配置状态已转正，页面不再显示「开发预览 · 非最终素材」角标；12 张场景图保留在资源注册表中供详情页复用。
- 无 JavaScript 时页面完整可读；响应式在桌面两列并排、手机纵向堆叠且不丢内容。
- 验收截图：`docs/screenshots/bass-series-v2-desktop-full.png`、`docs/screenshots/bass-series-v2-mobile-full.png`。

## 解决方案页

`/solutions/` 按 `参考图/PolyMole 声学材料解决方案页.md` 实现，页面严格按以下顺序渲染：

| 区 | 组件 | 说明 |
|---|---|---|
| Hero | `SolutionsHero` | 深色全宽背景、SOLUTIONS 眉题、主标题、副标题、描述、短蓝线，无 CTA |
| 产品原理 | `ProductPrinciple` | 左侧介绍 + 右侧 3 张原理卡与 2 个箭头 |
| 材料优势 | `MaterialAdvantages` | 浅蓝灰背景、左边缘薄片图、中间介绍、右侧 4 项优势与图标占位 |
| 应用场景 | `ApplicationScenarios` | 左侧介绍 + 右侧 4 张应用卡 |
| 产品系列 | `ProductSeries` | 左侧介绍 + 右侧 C-BASS / V-BASS / T-BASS 三张深色覆盖卡 |
| 工程支持 | `EngineeringSupport` | 深色背景、左侧介绍与描边按钮 + 右侧 5 步流程 |
| Footer | `GlobalFooter` | 六页统一的深色 Footer |

- 配置：`src/content/solutions-page.ts`，通过 `contentStore.getSolutionsPage()` 读取；构建期校验 3 个原理步骤、4 项优势、4 张应用卡、3 张系列卡、5 个工程步骤。
- 所有未确认图片、文案、链接与图标均有配置入口并进入 `npm run pending`；未确认链接 `href: null`，卡片不伪装为链接，箭头为装饰。
- 材料优势左图必须是薄片材料，T-BASS 使用薄片占位；当前 Hero、原理 1、部分系列图与工程背景复用 CGI 开发预览并标注非最终素材，其余为浅色占位。
- 图标使用六边形底形 + 虚线占位，不绘制未经确认的业务图形；四个优势与五个工程步骤图标各自可替换。
- Footer 与 `/products/` 共用 `src/content/site-footer.ts`，品牌/导航/工具入口/版权只维护一处。
- 响应式：桌面保持横向分栏，平板优势可两列，手机纵向堆叠且不删除任何步骤或卡片。
- 验收截图：`docs/screenshots/solutions-desktop-full.png`、`docs/screenshots/solutions-mobile-full.png`。

## 关于我们页

`/about/` 按 `参考图/PolyMole 关于我们页面参考图还原规范.md` 实现，页面按以下顺序渲染：

| 区 | 组件 | 说明 |
|---|---|---|
| Hero | `AboutHero` | 深色中性背景、`ABOUT US`、`关于我们`、副标题、公司名称，无 CTA |
| 01 发展历程 | `DevelopmentHistory` | 左文右图、6 个年份、右侧 CGI 预览图与待确认图注 |
| 02 公司介绍 | `CompanyProfile` | 左文右图、深色「了解更多」按钮（pending） |
| 03 核心团队 | `CoreTeam` | 恰好 4 张人物卡片：图片、姓名、职位、简介、装饰箭头 |
| 04 / 05 | `SupportAndEquipment` | 左栏三列表格 3 行；右栏 4×2 设备图；桌面并排 |
| Footer | `GlobalFooter` | 六页统一的深色 Footer |

- 配置：`src/content/about-page.ts`，通过 `contentStore.getAboutPage()` 读取；构建期校验时间线 6、团队 4、表格 3 行、设备 8 张。
- 图片：15 个 `about.*` 资源 key；发展历程图复用 CGI 并标注「开发预览 · 非最终素材」，Hero 建筑、办公前台、4 张团队照与 8 张设备图为显眼占位。
- 待确认项全部进入 `npm run pending`：介绍文案、6 个年份说明、团队姓名/职位/简介、支持单位/类型、图片说明与按钮目标。未确认链接 `href: null`，按钮与卡片不伪造跳转。
- 品牌与版权使用项目权威信息：深圳生玑科技有限公司 / shengji / © 2026；不采用参考图可辨识的「深圳生机科技有限公司」。
- 响应式：桌面双栏、团队四列、底部双栏、设备 4×2；平板团队两列、底部上下排列；手机纵向堆叠、设备两列，不删除年份、卡片、表格行或设备图。
- 验收截图：`docs/screenshots/about-desktop-full.png`、`docs/screenshots/about-mobile-full.png`。

## 联系我们页

`/contact/` 按 `参考图/PolyMole_联系我们页面_OpenSpec规范.md` 实现，页面按以下顺序渲染：

| 区 | 组件 | 说明 |
|---|---|---|
| Hero | `ContactHero` | 深色微孔材料背景、`CONTACT US`、`联系我们`、描述、公司名称与短蓝线，无 CTA |
| 01 联系方式 | `ContactInfo` | 左栏四条联系信息 + 右栏办公前台图；电话使用 D-29 的 13675604767 / 杨磊 |
| 02 在线留言 | `ContactMessage` | 左表单（两行双字段 + 全宽留言框） + 右示意地图卡片 |
| 03 合作咨询 | `ContactCooperation` | 四项入口；整项按钮，点击滚动到表单并聚焦姓名 |
| CTA | `ContactCta` | 深色圆角横幅，左侧文案与描边按钮、右侧材料纹理 |
| Footer | `GlobalFooter` | 六页统一的深色 Footer |

- 配置：`src/content/contact-page.ts`，通过 `contentStore.getContactPage()` 读取；构建期校验联系信息 4 条、表单字段 5 个、合作咨询 4 项，并校验必填字段为 name / phone / email / message。
- 联系方式：电话使用 D-29 已确认的 `13675604767` 与联系人杨磊并输出 `tel:`；完整地址、企业邮箱与工作时间保持 `pending`，不采用参考图中的示例电话、`info@sejitek.com` 或未确认门牌。
- 表单：5 个字段均有可访问 label；必填/邮箱/电话格式校验带字段级错误与焦点移动；提交接口未确认时明确提示「本次留言未发送」，不伪造成功；`data-endpoint` 与 `submit` handler 可直接替换为正式接口。
- 地图：CSS 示意路网 + pin，明确标注「示意地图 · 非真实定位」；「查看地图」按钮为禁用描边控件 + 待确认标记，未设置假外链。
- 合作咨询：4 项入口均为 `<button>`，点击滚动至在线留言并聚焦姓名；说明文案与最终预填/跳转行为为 `pending`。
- 素材：`contact.hero.preview` 与 `contact.cta.preview` 复用 CGI 材料图并标注「开发预览 · 非最终素材」；`contact.office.image` 为占位。
- 品牌与版权使用项目权威信息：深圳生玑科技有限公司 / shengji / © 2026；不采用参考图的「生机科技 / SEJITEK / © 2024」。
- 响应式：桌面联系方式 40/60、表单与地图并排、合作四项横排；平板保留可读双栏、合作两列；手机纵向堆叠、表单单列、合作单列。
- 验收截图：`docs/screenshots/contact-desktop-full.png`、`docs/screenshots/contact-mobile-full.png`。

## 新闻与洞察页

`/insights/` 按 `参考图/新闻与洞察规范.md` 实现，页面按以下顺序渲染：

| 区 | 组件 | 说明 |
|---|---|---|
| Hero | `InsightsHero` | 深色多孔球体背景、`NEWS & INSIGHTS`、`新闻与洞察`、两行描述与短蓝线，无 CTA |
| 面包屑 | `InsightsBreadcrumb` | `首页 › 新闻与洞察`，首页真实链接回 `/` |
| 精选资讯 | `InsightsDiscover` / `FeaturedArticleCard` | 全宽左图右文精选卡，不再与分类栏并排 |
| 分类 + 最新资讯 | `LatestNews` / `CategoryFilter` / `ArticleCard` | 左侧「内容分类」与右侧「最新资讯」标题同一水平线；右侧 4 张卡（桌面两列） |
| 专题洞察 | `FeaturedTopics` / `TopicCard` | 材料技术 / 应用场景 / 行业趋势 3 张宽幅背景卡 |
| CTA | `InsightsCta` | 深色全宽横幅，右侧多孔球体；「联系我们」指向 `/contact/` |
| Footer | `GlobalFooter` | 六页统一：品牌说明、5 项导航、政策链接与待确认辅助图标 |

- 配置：`src/content/insights-page.ts`，通过 `contentStore.getInsightsPage()` 读取；构建期校验 4 个分类、4 张最新卡、3 张专题卡与摘要行数。
- 分类：4 个按钮，默认「全部资讯」选中；点击按 `data-category` 筛选最新资讯并更新 `aria-pressed` 与 live region；最终采用筛选还是路由仍为 `pending`，未创建假分类路由。
- 文章：精选与 4 张最新卡的标题、摘要、日期使用参考资料可辨识文案；企业动态卡标题使用「生玑科技」；所有详情链接 `href: null`，阅读入口禁用并显示待确认。
- 图片：10 个 `insights.*` key；Hero / 精选 / 专题 1 / CTA 复用 CGI 开发预览并标注非最终，最新 4 张与专题 2/3 为占位。
- Footer：复用统一 `GlobalFooter`；品牌说明、3 项真实政策链接（隐私政策 / 使用条款 / 网站地图）与 3 个待确认辅助图标；「新闻与洞察」显示当前栏目下划线。
- 品牌与版权使用项目权威信息：深圳生玑科技有限公司 / shengji / © 2026；不采用参考图的 `PolyMole` / `生机科技` / `© 2024`。
- 响应式：桌面「分类栏 + 最新资讯」两栏（卡片区两列）、专题三列；平板分类栏在最新资讯上方、卡片两列；手机全部纵向单列。
- 验收截图：`docs/screenshots/insights-desktop-full.png`、`docs/screenshots/insights-mobile-full.png`。

## 响应式与浏览器支持

- 移动优先断点：480px / 768px / 1024px / 1440px。
- 1024–1279px 使用紧凑桌面导航（隐藏未实现的 EN 占位）；1280px 起显示完整导航。
- 所有可交互元素至少 44×44 CSS px。
- 顶栏为固定悬浮层，页面内容不为其预留文档流空间。
- 正式支持目标：Chrome 桌面 / Android、Edge Chromium、Safari 桌面（macOS）与 Safari iOS/iPadOS。
- 已实测：Chrome 155、Edge 140；WebKit 27.2 作为 Safari 引擎代理通过 132 项审计与 51 项导航验收。
- Chrome Android、实际 Safari、百度、UC 未在实机测试，矩阵中标记“未测试”，不声明兼容。
- IE 11 不支持现代完整体验；不引入 Polyfill，静态 HTML 仍保留文字、链接与联系方式。
- 搜索、语言切换当前未实现，页面不展示为可用功能；联系我们页表单已有前端校验与状态提示，但提交接口未接入，不伪造成功。
- 完整结果与问题记录：`docs/responsive-test-matrix.md`。

## 语言路由

- 中文为默认语言，URL 无前缀。
- 英文统一在 `/en/*`；当前只生成 `/en/` 占位并标记 `noindex`。
- 内容模型的 `en.status` 为 `ready` 时才输出 `hreflang` 与语言切换链接；当前全部为 `pending`，所以页面不出现英文链接。

## 局部交互

筛选、标签切换、展开收起等局部交互使用查询参数、锚点或页内状态，不为每种状态生成静态路由。只有需要分享时才把状态写入 URL。

Bass产品页 V2、解决方案页、关于我们页与联系我们页均为静态内容页，不引入型号选择或查询参数；未确认的详情/应用/搜索/语言/地图入口在配置中保留 `href: null`，不制造假路由。联系我们页的合作咨询与 CTA 使用页内滚动和焦点转移，不写入 URL。

## 占位机制（做法 B）

每个可替换内容是一条记录：

```ts
{
  key: 'contact.email',
  value: '',
  status: 'pending',
  page: '联系我们',
  note: '企业邮箱待补充',
}
```

- `status: pending` → 渲染显眼占位，不显示 `value`。
- `status: ready` → 渲染 `value`。
- 补齐内容只改 `src/content/pages.ts`、`src/content/home.ts`、`src/content/bass-series-page-v2.ts`、`src/content/solutions-page.ts`、`src/content/about-page.ts`、`src/content/insights-page.ts`、`src/content/contact-page.ts`、`src/content/site-footer.ts` 或 `src/content/manifest.ts`，不需要改组件。
- 图片与文档通过语义 key 引用，映射集中在 `src/lib/assets.ts`；未知 key 构建期抛错。
- `npm run pending` 按页面分组列出欠账。

## 目录

```
src/
  components/        Nav / Footer / Container / Section / Button / Link / Table
                     Placeholder / Value / PlaceholderPage / ResponsiveImage / AssetImage
  components/home/   HomeShell / Hero / Metrics / Products / Solutions / R&D / About
  components/config/ ConfigImage / ConfigLink / PendingTag / helpers
  components/site/   GlobalFooter（首页 + 五个内容页共用）
  components/products-v2/ SeriesHero / ProductSeriesRow
  components/solutions/   SolutionsHero / ProductPrinciple / MaterialAdvantages
                          ApplicationScenarios / ProductSeries / EngineeringSupport
                          SolutionsIntro / IconSlot
  components/about/  AboutHero / DevelopmentHistory / CompanyProfile / CoreTeam
                     SupportAndEquipment / SectionHeading / AboutText / AboutAction
  components/contact/ ContactHero / ContactInfo / ContactMessage / ContactCooperation
                     ContactCta / ContactHeading / ContactIcon
  components/insights/ InsightsHero / InsightsBreadcrumb / InsightsDiscover
                      CategoryFilter / FeaturedArticleCard / LatestNews / ArticleCard
                      FeaturedTopics / TopicCard / InsightsCta
  content/
    manifest.ts      C1 验证条目
    pages.ts         8 个页面的内容记录
    home.ts          首页 6 个区的内容
    home-config.ts   首页组件顺序
    bass-series-page-v2.ts BASS V2 Hero / 三系列 / 待确认配置
    solutions-page.ts 解决方案七区域与待确认配置
    about-page.ts    关于我们六区域与待确认配置
    contact-page.ts  联系我们六区域、表单、地图与合作咨询配置
    insights-page.ts 新闻与洞察七区域、分类、文章与 Footer 扩展配置
    site-footer.ts   六页统一 GlobalFooter 的品牌、导航、政策与辅助图标配置
  layouts/
    BaseLayout.astro 文档壳、SEO、ClientRouter、页头页脚槽位
    SiteLayout.astro 组合导航、页脚与页面内容
  lib/
    content-types.ts 全部页面配置类型（纯类型，零运行时依赖）
    content.ts       ContentStore：聚合内容层、启动期校验、对外转发类型
    map.ts           地图 URL 构造（高德 / OSM），与内容模型解耦
    routes.ts        路由注册表、详情白名单、导航辅助
    assets.ts        语义资源注册表（src 指向最大档 WebP）
    image-variants.ts 由 npm run images 生成的响应式尺寸表
    url.ts           withBase / stripBase：站点 base 前缀
    i18n.ts          hreflang / alternates 策略
  pages/             8 条一级路由、详情页、法律页、/en/、404、sitemap.xml
  styles/
    tokens.css       唯一视觉值来源
    media.css        断点令牌
    global.css       全局基础样式
public/
  assets/              仅部署优化后的 WebP（原图在 图片素材/_原图/）
scripts/
  check-links.mjs       构建后内部链接校验（识别 BASE_PATH）
  verify-base-prefix.mjs 子路径构建后校验所有站内路径都带 base 前缀
  pending-report.ts     欠账清单
  optimize-images.py    生成 WebP 多档尺寸 + src/lib/image-variants.ts（npm run images）
  verify-navigation.mjs 导航与交互验收
  verify-bass-page.mjs  Bass 产品页验收
  verify-solutions-page.mjs 解决方案页验收
  verify-about-page.mjs 关于我们页验收
  verify-contact-page.mjs 联系我们页验收
  verify-insights-page.mjs 新闻与洞察页验收
  verify-global-footer.mjs 六页统一 Footer 验收
  audit-responsive.mjs  11 视口响应式审计
docs/
  responsive-test-matrix.md  测试矩阵、缺口与修复记录
  responsive-audit-*.json    Chrome / Edge / WebKit 审计原始结果
  screenshots/               各页面桌面 / 手机验收截图与六页 GlobalFooter 截图
```

## 当前限制

- 各栏目内容、案例与新闻仍为 `pending`。
- Bass产品页 V2 的 Hero 裁切位置 / 遮罩与 Footer 背景、正式 Logo 仍待确认；Hero 与三个系列材料图已接入真实产品摄影并完成转正；「典型应用场景」模块已按 D-47 移除。
- 解决方案页的 Hero、3 张原理图、材料优势薄片图、4 张应用图、3 张系列图、工程支持背景与 9 个图标均待确认；当前 Hero/原理 1/部分系列图/工程背景为 CGI 开发预览，其余为浅色占位。
- 关于我们页的企业建筑 Hero、办公前台、4 张团队照、8 张设备图与全部人物/单位/设备文案均待确认；发展历程图当前为 CGI 开发预览。
- 联系我们页的完整地址、企业邮箱、工作时间、办公前台照片、合作咨询说明、地图供应商/坐标与表单提交接口均待确认；Hero 与 CTA 纹理为 CGI 开发预览，地图为明确标注的示意路网。
- 新闻与洞察页的文章详情 URL、分类最终行为、查看更多/专题入口、正式文章图片与社交平台均待确认；Hero / 精选 / 专题 1 / CTA 为 CGI 开发预览，最新 4 张与专题 2/3 为占位。
- 三个系列的“查看详情”路由、应用卡片点击、解决方案页的“了解更多/了解详情/联系我们”、关于我们页三处按钮与团队卡详情、新闻详情、搜索、CN/EN、Footer 辅助图标与联系页“查看地图”尚未确认，入口保持禁用/装饰；T-BASS 办公设备说明保持待确认。
- 首页显示 / 集成电路 / 解决方案场景 / 基地实景图仍为占位；第 7–8 区未进入首页第一版。
- 搜索、语言切换未实现；联系页表单已有前端校验与「接口待确认、未发送」状态，但后端未接入，页面不提供可用的空壳提交。
- 英文正文未提供；`/en/` 仅为 `noindex` 占位。
- 百度 / UC / Chrome Android / 实际 Safari 未实机测试；IE 11 不支持。
- WebKit 代理已通过，但 iOS 安全区域与 Safari 键盘 Tab 行为仍需实机复核。
- 正式实拍图片待补；Hero 与声学卡当前使用 CGI 示意图。
- LOGO 仅预留位置。
