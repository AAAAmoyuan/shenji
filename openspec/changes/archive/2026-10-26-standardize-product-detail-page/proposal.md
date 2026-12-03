# Proposal

## Why

现有产品详情页（`/products/[family]/[grade]/`，C1/C2/V1/T1）是早期搭建的占位实现，区块结构、视觉配色、数据模型与刚完成的六个内容页（首页、Bass产品、解决方案、关于我们、新闻与洞察、联系我们）完全不一致：规格区、应用区、相关产品区的明暗交替与区块顺序不符合参考图规范；应用卡片和相关产品卡片的样式、交互入口与规范定义的 6 区块结构不匹配；产品数据模型 `BassProductDetail` 缺少规范要求的 `specificationSummary`（三个规格摘要）、`applications` 图片、`relatedProducts` 完整四项、`actions` 配置等字段；当前实现还会过滤掉当前产品，只显示 3 张相关产品卡，而规范要求固定 4 张（C1/C2/V1/T1），不排除当前产品。业务方提供了完整的参考图规范《产品介绍详细页面规范.md》，现在按该规范重建产品详情页，推翻现有实现。

## What Changes

- **推翻**现有 `src/components/products/ProductDetailPage.astro`（单文件内联样式），按规范 6 区块拆分为独立组件
- **推翻**现有 `src/content/bass-product-details.ts` 数据模型，按规范第 10 节的 `ProductDetailConfig` 重建；每个产品的 Hero、规格摘要、规格表、应用卡片、相关产品、CTA 全部来自配置数据
- **相关产品区**从当前 3 张（排除自身）改为固定 4 张（C1/C2/V1/T1），不排除当前产品
- **Footer** 从默认 Footer 改为复用全站 `GlobalFooter`（产品详情页在规范范围内）
- 规格区从"左侧标题+右侧表格"改为"左侧标题+简介+三个规格摘要项 + 右侧六行参数表"，桌面双栏
- 应用区从深色背景改为浅蓝白色，应用卡片添加顶部横向图片
- 相关产品区从浅色改为深海军蓝
- CTA 文案和按钮改为规范定义的"为您的声学设计寻找合适材料 / 联系技术团队"
- 所有未确认参数统一显示"待确认"，`href: null` 的链接不执行无效跳转
- 不新增规范排除的核心价值区、工作原理区、评价、FAQ 等区块

## Capabilities

### New Capabilities
- `product-detail-page`: 产品详情页的 6 区块行为契约（Hero、产品规格、典型应用、相关产品、CTA、Footer）、可配置的数据模型、响应式布局及待确认参数处理

### Modified Capabilities
- `site-routing`: 修改 Footer 策略——产品详情页从"默认 Footer"改为"GlobalFooter"（`/products/[family]/[grade]/` 四页）
- `global-footer`: scope 从"六页"扩展到"六页 + 产品详情页"；`global-footer` spec 的 "Out-of-scope pages" scenario 需从列表中移除产品详情页；同时更新 "Current page highlight" scenario 覆盖产品详情页（当前栏目高亮 Bass产品）

## Impact

- **代码删除**：`src/components/products/ProductDetailPage.astro` 整体推翻；`src/content/bass-product-details.ts` 整体推翻
- **新增组件**：`src/components/product-detail/` 目录下的 6 个区块组件（Hero、Specs、Applications、RelatedProducts、CTA 等）
- **新增配置**：新的产品详情页数据配置文件（替代 `bass-product-details.ts`）
- **路由文件**：`src/pages/products/[family]/[grade].astro` 更新引入新组件
- **依赖现有组件**：`Container`、`ConfigImage`、`PendingTag`、`GlobalFooter`、`site-footer.ts`、`productDetailRoutes`（不修改路由数量与参数）
- **不受影响**：其他页面组件（Home、Bass产品系列、解决方案、关于我们、新闻与洞察、联系我们）、导航、设计令牌、构建脚本
