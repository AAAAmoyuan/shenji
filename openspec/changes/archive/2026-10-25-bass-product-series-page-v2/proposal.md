# Proposal: bass-product-series-page-v2

## Why

用户提供了第二版 BASS 产品系列页规范（`参考图/PolyMole_BASS产品系列页V2_OpenSpec规范_待确认项配置化.md`），要求按参考图重建 `/products/`，并明确舍弃当前九段式、带型号选择器的页面。第一版 change `add-polymole-bass-product-series-page` 已归档；本次用新结构、配置化待确认项与页面级 Footer 替换实现。

## What Changes

- **替换** `/products/` 页面，移除：型号选择 tabs、详情面板、参数表、对比表、特性/应用场景卡、页尾 CTA。
- 按 V2 规范固定渲染五个区域，顺序不可变：
  1. 深色 Hero 产品系列横幅
  2. C-BASS 产品系列行
  3. V-BASS 产品系列行
  4. T-BASS 产品系列行
  5. 深色图片 Footer
- 顶部导航栏保留现状，不在本 change 重复实现；侧边栏、筛选项、咨询横幅等参考图中不存在的模块不添加。
- 三个系列行共用一个可复用组件，文案、材料图、应用卡片、背景与链接分别配置；每行恰好 4 张应用卡片，顺序固定。
- 每行三列：左产品介绍、中材料图与图注、右“典型应用场景”+ 4 张卡片；C-BASS / T-BASS 浅灰白，V-BASS 浅蓝灰。
- 本页 Footer 使用页面级深色图片 Footer，替换 `/products/` 上的全站 Footer；其它页面不变。
- **待确认项配置化**：Hero/材料/应用/Footer 背景、12 张应用图、系列详情路由、应用标题箭头、卡片点击、搜索、CN/EN、最右图标、完整版权文案等，全部有配置入口；未确认链接 `href` 为 `null`，未确认控件不赋予业务行为。
- 开发预览：Hero 与 C/V-BASS 球形材料图复用现有 CGI 材料图，并明确标注非最终素材；T-BASS 薄片图、12 张应用图、Footer 背景使用显眼占位。
- 品牌与版权采用项目权威信息：深圳生玑科技有限公司 / shengji / © 2026；不采用截图识别出的“生机科技 / SEJITEK / © 2024”。
- 响应式：桌面三列 + 四卡同行；平板卡片 2×2；手机纵向排列，卡片两列或一列；不省略任何系列、文案或卡片。

**明确排除**：顶部导航实现、BASS 型号参数表、型号选择器、价格/库存/支付、真实产品摄影、其它产品族页面、搜索/语言切换的真实功能。

## Capabilities

### New Capabilities

无。

### Modified Capabilities

- `bass-product-series`: 用 V2 的五区域结构、三系列固定行、配置化待确认项与页面级 Footer 替换原九段式与型号选择行为。

## Impact

- 修改：`src/pages/products.astro`、`src/lib/content.ts`、`src/lib/assets.ts`、`src/layouts/BaseLayout.astro`（页面级 Footer 支持）。
- 新增：`src/content/bass-series-page-v2.ts`、`src/components/products-v2/*`。
- 删除：原 `src/components/products/*`（Hero/Intro/Selector/Features/Specs/UseCases/Comparison/Closing）与旧 BASS 目录及 `?model=` 交互。
- 验证：`npm run check`、生产构建与链接校验、改写后的 `verify:bass`、`verify:nav`、11 视口响应式审计、桌面/手机截图比对。
- 文档：`README.md`、`docs/图片素材需求与尺寸清单.md`、`docs/项目现状与交付说明.md`，并输出仍为 pending 的配置清单。
