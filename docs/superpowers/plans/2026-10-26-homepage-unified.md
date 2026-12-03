# Homepage Unified Visual Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 重构首页六个现有区块，使其与产品、解决方案、关于我们、新闻与洞察、联系我们页面共享统一视觉语言。

**Architecture:** 保留 `HomeShell`、首页注册表和现有内容模型，重点重构六个首页组件的布局与 CSS。复用 `Container`、`SectionIntro`、`AssetImage`、`Button`、`ProcessIcon` 和 `GlobalFooter`，不新增业务模块。

**Tech Stack:** Astro 7、TypeScript、原生 CSS、现有设计 Token、Playwright 验收脚本。

---

### Task 1: 建立首页结构验收

**Files:**
- Create: `scripts/verify-homepage-unified.mjs`
- Modify: `package.json`

- [ ] **Step 1: 写失败验收脚本**

脚本访问首页并断言唯一 `h1`、六个区块选择器、GlobalFooter、产品入口、解决方案入口、技术入口和关于我们入口存在，同时断言没有首页之外的新业务模块标记。

- [ ] **Step 2: 运行脚本确认旧结构差异**

运行 `BASE_URL=http://localhost:4322 npm run verify:home-unified`，在本地浏览器环境不可用时保留脚本供预览服务运行后执行。

- [ ] **Step 3: 注册 npm 命令**

在 `package.json` 增加 `verify:home-unified`，指向该脚本。

### Task 2: 重构 Hero 与数据带

**Files:**
- Modify: `src/components/home/HeroSection.astro`
- Modify: `src/components/home/MetricsStrip.astro`

- [ ] **Step 1: 保留 Hero 轮播行为测试覆盖**

验收脚本继续断言 Hero 含唯一 `h1`、产品索引、产品入口和解决方案入口，不改变暂停、reduced-motion 与无 JS 首图回退。

- [ ] **Step 2: 调整 Hero 视觉**

统一其他页面的深海军蓝背景、左侧标题层级、英文眉标、细蓝线和右下产品索引；控制首屏高度，避免标题与导航重叠。

- [ ] **Step 3: 调整 MetricsStrip**

将指标带改为紧凑横向分隔布局，桌面端 6 项横排，移动端自然换行；沿用现有真实指标，不新增数字。

- [ ] **Step 4: 运行类型检查**

运行 `npm run check`，预期 0 errors、0 warnings、0 hints。

### Task 3: 重构产品、解决方案和技术研发区

**Files:**
- Modify: `src/components/home/ProductCategoryShowcase.astro`
- Modify: `src/components/home/SolutionShowcase.astro`
- Modify: `src/components/home/RAndDProcess.astro`

- [ ] **Step 1: 调整产品与材料区**

左侧使用章节编号和 SectionIntro，右侧保持三张统一比例卡片，增强图片、英文标签、箭头和 hover/focus 状态。产品卡继续指向真实 `/products/` 页面。

- [ ] **Step 2: 调整解决方案区**

使用深海军蓝背景，卡片改为低对比度边框和深色信息层，三张卡横向排列，统一 `/solutions/` 入口。

- [ ] **Step 3: 调整研发流程区**

桌面端使用六节点横向连接线，节点包含图标、中文标题、英文标签和简短描述；移动端改为纵向流程，不删内容。

- [ ] **Step 4: 运行构建验证**

运行 `$env:SITE_URL='https://example.invalid'; npm run build`，预期首页和其余页面全部构建成功，内部链接无断链。

### Task 4: 重构关于我们入口区与全页视觉节奏

**Files:**
- Modify: `src/components/home/CompanyOverview.astro`
- Modify: `src/components/home/SectionIntro.astro`
- Modify: `src/styles/tokens.css` only if existing tokens cannot express the shared spacing or color treatment

- [ ] **Step 1: 调整 About 入口区**

改为浅色内容区配深色 CTA 处理，保留公司简介、3 个能力摘要和 `/about/` 入口；不使用未经确认的建筑图，继续显示现有素材状态。

- [ ] **Step 2: 统一章节节奏**

让六个区块复用相同的容器、章节标题、英文眉标、卡片间距和移动端边距，避免大面积空白。

- [ ] **Step 3: 运行首页结构验收**

运行 `BASE_URL=http://localhost:4322 npm run verify:home-unified`，预期六个区块、主要链接和 Footer 通过。

### Task 5: 回归验证与文档同步

**Files:**
- Modify: `README.md`
- Modify: `docs/项目现状与交付说明.md`

- [ ] **Step 1: 运行静态检查和构建**

运行 `npm run check` 与 `SITE_URL=https://example.invalid npm run build`。

- [ ] **Step 2: 运行既有导航、Footer 和响应式验收**

运行 `npm run verify:nav`、`npm run verify:footer` 和 `npm run audit:responsive`，记录浏览器环境限制或失败原因。

- [ ] **Step 3: 做静态产物检查**

检查 `dist/index.html` 仅有一个 `h1`，包含六个首页区域、`/products/`、`/solutions/`、`/technology/`、`/about/` 和 GlobalFooter。

- [ ] **Step 4: 更新项目文档**

记录首页已完成统一视觉重构，保留正式图片、内容字段和业务链接待确认状态。
