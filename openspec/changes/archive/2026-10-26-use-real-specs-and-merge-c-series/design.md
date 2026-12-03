# Design

## Context

刚完成的 `standardize-product-detail-page` change 已归档，产品详情页框架（6 区块组件、GlobalFooter、BaseLayout）通过了所有验证。现在业务方提供了正式规格数据，且要求 C 系列合并——这意味着：(a) 规格表从单产品 6 行改为多产品 10 行对比表；(b) 路由从 4 条改为 3 条；(c) 所有规格值从"待确认"替换为真实数据。

## Goals / Non-Goals

**Goals:**
- 路由注册表从 c1/c2/v1/t1（4 项）改为 c-series/v1/t1（3 项）
- 规格组件改为动态 10 行多产品对比表
- 所有规格值替换为业务方正式表格数据
- 相关产品卡从 4 张改为 3 张（C系列合并卡 / V1 / T1）
- 保持 Hero/Applications/CTA/Footer 组件结构不变

**Non-Goals:**
- 不重写 Hero、Applications、RelatedProducts、CTA、GlobalFooter 组件
- 不修改导航、设计令牌、pending 机制框架
- 不引入 301 重定向——旧 c1/c2 路径直接 404（静态站点无重定向能力）

## Decisions

### 1. 路由：c1/c2 → c-series

`src/lib/routes.ts` 的 `productDetailRoutes` 从 4 项改为 3 项：

```ts
productDetailRoutes: [
  { grade: 'c-series', title: 'C-BASS 声学功能微球', description: '球形结构 · 高效低频 / 可靠适配' },
  { grade: 'v1',       title: 'V1 声学功能微球',       description: '球形结构 · 灵活空间适配' },
  { grade: 't1',       title: 'T1 声学功能薄片',       description: '薄片结构 · 空间优化' },
]
```

路由文件 `[family]/[grade].astro` 是动态生成的，grade 值来自路由注册表，改注册表即可生效。

### 2. 规格数据结构：动态对比表

废弃固定 6 字段的 `ProductDetailSpecifications`，改用：

```ts
interface SpecRow {
  label: string;           // 参数名（第一列）
  value?: ContentEntry;    // 单产品场景：值
  values?: (ContentEntry | null)[];  // 多产品场景：每列一个值，null 表示不适用（显示 "—"）
}

interface ProductDetailSubConfig {
  slug: string;              // 'c2' | 'c1' | 'v1' | 't1'
  model: string;             // 'C2' | 'C1' | 'V1' | 'T1'
  productCharacteristic: ContentEntry;
  deltaF0: ContentEntry;
  specificSurfaceArea: ContentEntry;
  moistureContent: ContentEntry;
  tapDensity: ContentEntry;
  siAlRatio: ContentEntry;
  dimension: ContentEntry;
  moduleMaterial: ContentEntry | null;  // null = 不适用
  isolationMesh: ContentEntry | null;
  application: ContentEntry;
}
```

C 系列配置：`products: [c2Config, c1Config]`，规格表 10 行 × 3 列
V1/T1 配置：`products: [singleConfig]`，规格表 10 行 × 2 列

### 3. ProductDetailSpecs.astro 重写

从固定左摘要 + 右 6 行表改为：
- 左三规格摘要项保持不变
- 右表改为动态渲染 `SpecRow[]`：
  - `values` 数组存在 → 多产品对比表（N+1 列）
  - `value` 存在 → 单产品表（2 列）
  - 单元格值为 `null` → 渲染 "—"

### 4. 配置文件全量更新

`src/content/product-details.ts`：
- C1/C2 独立配置合并为 c-series 配置
- V1/T1 配置保留但规格值从"待确认"改为真实数据
- 所有规格字段改为 `ready` 状态（不再 pending）
- 相关产品卡从 4 张改为 3 张

### 5. 旧 c1/c2 路由处理

静态站点无 301 重定向能力。`[family]/[grade].astro` 动态路由在静态生成时只生成注册表中的 grade，c1/c2 不再被生成 → 直接 404。用户可能收到旧链接 404 的反馈——如果需要兼容，需要在 `pages/` 下建 `c1.astro` 和 `c2.astro` 做 `<meta http-equiv="refresh">` 重定向，但用户未提此需求，暂不实现。

## Risks / Trade-offs

| 风险 | 缓解 |
|---|---|
| c1/c2 旧链接 404 | 在 C 系列 Hero 面包屑下方加一行提示"原 C1/C2 型号已合并至本页" |
| 规格表多产品列在手机上太窄 | 手机端改为横向可滚动容器，或改为上下堆叠 |
| T1 规格缺失（模组材质、隔离网）显示"—"但组件之前只处理 pending | 明确区分：`null` → "—"；`pending` → "待确认"（规格表已无 pending，但应用图仍可能 pending） |

## Migration Plan

1. 改路由注册表 `productDetailRoutes`（c1/c2 → c-series）
2. 重写规格数据类型 + 配置文件（全量替换规格值为真实数据）
3. 重写 `ProductDetailSpecs.astro` 组件
4. 运行 check + build + pending 验证
5. 浏览器验收

## Open Questions

无——规格数据完整、路由方案已确认。
