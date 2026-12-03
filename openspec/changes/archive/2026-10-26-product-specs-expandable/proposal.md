# Proposal: Product specs table expandable rows

## Why
产品详情页规格参数表（10 行）默认占空间大，用户进入时一眼看不到其他模块（应用场景、下载）。折叠到 5 行保留核心参数 + 右下角 toggle 展开更多，提升浏览流畅度。

## What
- 规格表默认只显示前 5 行（核心参数）
- 第 6–10 行 CSS `display:none` 隐藏，不破坏 HTML 语义
- 表格卡片右下角加 toggle 按钮（3 横线 hamburger icon + 文字）
- 点击按钮切换 `aria-expanded`，图标旋转 180°，文字"展开全部 ↔ 收起全部"
- 行数 ≤ 5 时自动隐藏按钮（纯单行规格表不需要折叠）

## Impact
- Component: `src/components/product-detail/ProductDetailSpecs.astro`
- No new files, no content config changes
- No build / route changes
