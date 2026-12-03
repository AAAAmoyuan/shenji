# BASS Product Detail Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将四条 BASS 产品详情路由升级为统一、精致、响应式的产品介绍页面。

**Architecture:** 保留现有动态路由和 `productDetailRoutes`，新增独立的产品详情数据配置和展示组件。页面由 Hero、核心指标、规格表、材料说明、应用场景、产品切换和 CTA 组成，所有型号共享模板。

**Tech Stack:** Astro 7、TypeScript、原生 CSS、现有 content helpers、Playwright 验收脚本。

---

### Task 1: 建立产品详情数据模型与 C1-C2-V1-T1 配置

**Files:**
- Create: `src/content/bass-product-details.ts`
- Modify: `src/lib/routes.ts`
- Test: `scripts/verify-product-details.mjs`

- [ ] **Step 1: 写失败验收脚本**

脚本启动本地预览后访问四条详情路由，断言每页包含型号标题、规格表、应用区域、`/contact/` CTA 和 Footer，并断言旧的“产品详情占位页面”文本不存在。

- [ ] **Step 2: 运行验收脚本确认失败**

运行 `BASE_URL=http://localhost:4322 node scripts/verify-product-details.mjs`，预期因页面仍为占位页而失败。

- [ ] **Step 3: 添加强类型配置**

定义 `BassProductDetail`、`ProductSpec`、`ProductApplication` 类型，配置四个型号的名称、定位、指标、当前已知参数和待确认字段。C1 参数使用参考图中明确的产品特性、ΔF0、比表面积、水分含量、堆密度、硅铝质量比、尺寸、模组材质、隔离网和应用场景；不确定数据使用现有 pending helper。

- [ ] **Step 4: 更新详情路由描述与列表详情链接**

将四条 `productDetailRoutes` 的 description 更新为真实详情页描述，并将 BASS 列表中的详情链接指向对应路径。

- [ ] **Step 5: 运行类型检查**

运行 `npm run check`，预期 0 errors、0 warnings、0 hints。

### Task 2: 实现统一产品详情页面组件

**Files:**
- Create: `src/components/products/ProductDetailPage.astro`
- Modify: `src/pages/products/[family]/[grade].astro`
- Modify: `src/styles/global.css`
- Test: `scripts/verify-product-details.mjs`

- [ ] **Step 1: 添加页面结构验收断言**

断言页面存在 `product-detail-hero`、`product-detail-summary`、`product-detail-specs`、`product-detail-structure`、`product-detail-applications`、`product-detail-switcher` 和 `product-detail-cta`。

- [ ] **Step 2: 运行验收脚本确认结构失败**

运行同一验收命令，预期结构选择器不存在。

- [ ] **Step 3: 实现组件**

组件接收 `BassProductDetail` 和四条路由，输出：

```astro
<section class="product-detail-hero">...</section>
<section class="product-detail-summary">...</section>
<section class="product-detail-specs">...</section>
<section class="product-detail-structure">...</section>
<section class="product-detail-applications">...</section>
<nav class="product-detail-switcher">...</nav>
<section class="product-detail-cta">...</section>
```

规格字段使用真实表头和表格语义，图片通过 `ConfigImage` 或现有素材访问层引用，待确认内容保留 `PendingTag`。

- [ ] **Step 4: 将动态路由接入组件**

在 `getStaticPaths()` 中把 `detail.grade` 映射到详情配置，使用 `BaseLayout` 或现有详情页布局输出统一 Nav 和 `GlobalFooter`。

- [ ] **Step 5: 运行验收脚本确认结构通过**

运行 `BASE_URL=http://localhost:4322 node scripts/verify-product-details.mjs`，预期四个型号全部通过。

### Task 3: 完成材料科技视觉与响应式布局

**Files:**
- Modify: `src/components/products/ProductDetailPage.astro`
- Modify: `src/styles/tokens.css`
- Modify: `src/styles/global.css`

- [ ] **Step 1: 添加桌面端视觉样式**

使用深蓝黑 Hero、冷白排版、蓝色细线、材料图高光和交错网格布局。Hero 左侧承载型号信息，右侧承载材料视觉锚点；规格区采用浅色纸面与深色标题的对比层次。

- [ ] **Step 2: 添加移动端样式**

在 `max-width: 767px` 下将 Hero、摘要、结构和 CTA 改为单列；规格表设置 `overflow-x: auto`，保持字段不截断；产品切换器变为横向滚动但保持最小 44px 触控高度。

- [ ] **Step 3: 添加可访问性和动效降级**

为图片提供 alt，为当前产品切换链接设置 `aria-current="page"`，在 `prefers-reduced-motion: reduce` 下关闭入场动画和视差效果。

- [ ] **Step 4: 启动预览并检查视觉结果**

运行 `SITE_URL=https://example.invalid npm run build`，再启动 `npx astro preview --port 4322`，用 Playwright 检查桌面端和 375px 移动端截图，确认无溢出、标题层级清晰、Hero 和 Footer 不互相遮挡。

### Task 4: 完成回归验证与文档同步

**Files:**
- Modify: `README.md`
- Modify: `docs/项目现状与交付说明.md`
- Create: `docs/screenshots/product-detail-c1-desktop.png`
- Create: `docs/screenshots/product-detail-c1-mobile.png`

- [ ] **Step 1: 运行类型检查与生产构建**

运行 `npm run check` 和 `$env:SITE_URL='https://example.invalid'; npm run build`，预期检查无错误，16 个以上页面构建成功，内部链接无断链。

- [ ] **Step 2: 运行产品详情和既有页面验收**

运行 `npm run verify:nav`、`npm run verify:bass`、`npm run verify:footer` 和 `node scripts/verify-product-details.mjs`。

- [ ] **Step 3: 运行响应式审计**

启动 4326 预览服务并运行 `npm run audit:responsive`，重点检查四条详情路由在 320px、375px、768px 和 1440px 下的横向溢出与导航状态。

- [ ] **Step 4: 更新交付文档**

在 README 和项目现状文档中记录四条产品详情页已完成、C1 参数来源、正式图片和未确认业务链接仍待替换。
