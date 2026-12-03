﻿﻿﻿# Tasks

## 1. 路由与类型

- [x] 1.1 更新 `src/lib/routes.ts` 的 `productDetailRoutes`：移除 c1/c2，新增 c-series；保留 v1/t1
- [x] 1.2 更新 `src/lib/content.ts`：废弃 `ProductDetailSpecifications`，新增 `SpecRow`、`ProductDetailSubConfig`、更新 `ProductDetailConfig` 支持 `products: ProductDetailSubConfig[]` 和多产品规格表

## 2. 配置数据

- [x] 2.1 重写 `src/content/product-details.ts`：C1/C2 合并为 c-series 配置（`products: [c2, c1]`）；V1/T1 各保留；规格值全部用真实数据替换（参考 design.md 第 2 节规格表）；模组材质/隔离网对 T1 标记为 null（渲染 "—"）；相关产品卡从 4 张改为 3 张（c-series / v1 / t1）
- [x] 2.2 验证配置：`npm run check` 通过；规格相关 pending 条目应归零（或大幅减少）

## 3. 规格组件重写

- [x] 3.1 重写 `src/components/product-detail/ProductDetailSpecs.astro`：从固定 6 行单产品表改为动态 10 行多产品对比表；左三摘要项保持；右表按 `products.length` 决定列数：1 个产品 → 2 列，≥2 个 → N+1 列；表头显示产品型号；单元格 null 渲染 "—"；桌面横向、手机容器内横向滚动
- [x] 3.2 `ProductDetailPage.astro` 传参更新（如有）

## 4. 验证

- [x] 4.1 `npm run check`：0 错误
- [x] 4.2 `SITE_URL=... npm run build`：3 个产品详情页（c-series / v1 / t1）构建成功、0 坏链
- [x] 4.3 浏览器验收：三个页面规格表数据正确（C 系列 10 行 × 3 列、V1/T1 10 行 × 2 列、T1 模组材质和隔离网显示 "—"）；相关产品卡 3 张；Footer 高亮正确；无横向溢出
- [x] 4.4 响应式审计通过
- [x] 4.5 `openspec validate --specs` + `openspec validate use-real-specs-and-merge-c-series` 通过


