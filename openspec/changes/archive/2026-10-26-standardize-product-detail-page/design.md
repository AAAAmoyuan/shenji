# Design

## Context

项目已有产品详情页路由 `/products/[family]/[grade]/`，四个型号 C1/C2/V1/T1 在 `productDetailRoutes` 注册表中。现有实现：单文件 `ProductDetailPage.astro` 组件（内联样式 120+ 行），数据模型 `BassProductDetail` 在 `bass-product-details.ts`。参考图规范要求完全推翻现有实现，重建为 6 区块结构。现有 GlobalFooter 在六个内容页使用，产品详情页目前用默认 Footer——需切到 GlobalFooter。

## Goals / Non-Goals

**Goals:**
- 按规范 6 区块拆分组件，每个区块独立、样式集中、不内联
- 数据模型覆盖规范第 10 节全部字段，待确认参数统一显示"待确认"
- 相关产品固定 4 张（C1/C2/V1/T1），不排除当前产品
- 产品详情页切换到 GlobalFooter
- 构建通过、类型检查通过、坏链检查通过

**Non-Goals:**
- 不修改 `/products/` 系列列表页、解决方案页、关于我们页等其他页面
- 不修改路由注册表 `productDetailRoutes`（数量、结构、路径都不变）
- 不修改 GlobalFooter 组件本身，只复用
- 不新增技术参数下载、产品对比、案例详情等规范未提及的功能

## Decisions

### 1. 组件拆分：5 个区块组件 + 1 个页面壳

替代单文件 `ProductDetailPage.astro`，拆为：

```
src/components/product-detail/
  ProductDetailPage.astro     # 页面壳：组合 5 个区块 + GlobalFooter
  ProductDetailHero.astro     # Hero 首屏
  ProductDetailSpecs.astro    # 规格区（左摘要+右表格）
  ProductDetailApplications.astro  # 典型应用区
  ProductDetailRelated.astro  # 相关产品系列区
  ProductDetailCta.astro      # 产品咨询 CTA
```

**理由**：六个区块职责完全不同（深色/浅色交替、不同的卡片/表格结构），拆分后每个组件独立迭代，便于后续验收脚本按区块检查。单文件 120+ 行样式已难维护。

**替代方案**：保持单文件、内部 `<section>` 分块 → 样式耦合严重，响应式修改需要在 120+ 行内定位，放弃。

### 2. 数据模型：新建 `ProductDetailConfig`，替代 `BassProductDetail`

`src/content/bass-product-details.ts` 整体推翻，新建 `src/content/product-details.ts`。新类型：

```ts
type ProductDetailConfig = {
  slug: string; category: string; model: string;
  eyebrow: string; title: string; subtitle: string;
  description: string[];
  heroImage: string;
  specifications: {
    materialType?: string; structureFeature?: string;
    frequencyRange?: string; density?: string;
    poreStructure?: string; testStandard?: string;
  };
  specificationSummary: { icon: string; title: string; description: string }[];
  applications: { title: string; description: string; image: string; url?: string }[];
  relatedProducts: { model: string; description: string; image: string; url?: string }[];
  actions: { techSpecsAction?: string; consultationUrl?: string };
};
```

字段缺失统一回退"待确认"。同时保留项目的 pending 机制——对于不确定内容（型号参数、图片、链接），用 `ContentEntry` 标记 `pending`，进入 `npm run pending`。

**理由**：现有 `BassProductDetail` 缺少规范要求的 `specificationSummary`、带图片的 `applications`、完整 4 项 `relatedProducts`、`actions` 等字段；`specs` 数组是 8 行而不是规范要求的 6 行；字段命名（code/kicker/structureTitle 等）与规范不一致，硬改会在两种语义间混乱。

**替代方案**：在 `BassProductDetail` 上加可选字段 → 新旧字段共存，组件需要判断哪些字段有值，维护成本高，放弃。

### 3. 相关产品固定 4 项，不排除当前产品

产品配置中 `relatedProducts` 数组固定包含 C1/C2/V1/T1 全部四项。当前产品的卡片仍保留、可点击（回到自身 URL 或禁用跳转）。

**理由**：规范第 7.3 节明确"桌面端横向展示四张产品卡片：C1 / C2 / V1 / T1"，未提排除当前产品。现有实现通过 `routes.filter(grade !== detail.grade)` 过滤掉自身只显示 3 张，与规范不符。

**替代方案**：过滤当前产品只显示 3 张 → 与规范矛盾，放弃。

### 4. 路由文件更新，Footer 切换到 GlobalFooter

`src/pages/products/[family]/[grade].astro` 更新：
- import 从 `ProductDetailPage.astro`（旧）改为 `product-detail/ProductDetailPage.astro`（新）
- import 从 `getBassProductDetail` / `bassProductDetails` 改为新的内容读取函数
- Footer 保持 `GlobalFooter`（现有代码已经是 GlobalFooter，但 spec 之前说应该用默认 Footer——现在 spec 改了，代码行为与 spec 对齐）

**注意**：现有 `[family]/[grade].astro` 代码已经用了 GlobalFooter，但这是"正确但不符合旧 spec"的行为。新 spec 把它合法化了，代码无需改 Footer 部分，只需改组件引用和数据来源。

### 5. 全局状态：产品详情页在 GlobalFooter 下高亮 Bass产品

**实施修正**：原假设 GlobalFooter 用前缀匹配判断当前栏目、无需修改组件——不成立。实际 `isActive` 为精确路径匹配（`normalizePath(href) === currentPath`），产品详情页不会命中 `/products/`。按 spec 要求（产品详情页高亮「BASS产品」），已将 `isActive` 改为「精确匹配或栏目前缀匹配」（`currentPath.startsWith(normalized)`），这是对 GlobalFooter 的最小修改，与设计 Non-Goal「不修改 GlobalFooter」冲突，以 spec 为准。

## Risks / Trade-offs

| 风险 | 缓解 |
|---|---|
| 旧 `ProductDetailPage.astro` 删除后，如果路由文件忘记更新会构建失败 | 路由文件的 import 作为第一步任务，紧接着跑 `npm run check` |
| 新数据模型字段多，C2/V1/T1 的规格值大部分未知，pending 项会增加 | 接受——pending 机制就是为这个场景设计的，`npm run pending` 可以完整统计 |
| Hero 等区块的视觉效果（深海军蓝 + 浅蓝白交替）与现有设计令牌 `--bg-dark-*` / `--bg-light-*` 是否对齐 | 组件内联局部 CSS 变量或复用现有 tokens；如果 token 值不完全匹配，在组件内定义区块专属背景色 |
| 四个产品的 `relatedProducts` 数组内容固定（都指向 C1/C2/V1/T1），需要在每个产品配置中各自写一遍 | 抽取共享的 `allRelatedProducts` 常量，每个产品的 `relatedProducts` 字段可以通过函数引用该常量并标记哪些是 pending |

## Migration Plan

1. 写入新组件到 `src/components/product-detail/`
2. 写入新数据配置到 `src/content/product-details.ts`
3. 更新路由文件 `[family]/[grade].astro`
4. `npm run check` → `npm run build` → `npm run pending`
5. 删除旧 `ProductDetailPage.astro` 和旧 `bass-product-details.ts`
6. 浏览器验收 + 截图

回滚：git revert（项目尚未初始化 git，需要先 init）

## Open Questions

无——规范已完整定义所有字段和区块行为，所有待确认项用 pending 机制处理。
