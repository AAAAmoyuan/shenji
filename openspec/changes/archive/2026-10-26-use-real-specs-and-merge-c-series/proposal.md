# Proposal

## Why

刚完成的产品详情页规范（`standardize-product-detail-page`）使用 6 行规格表和大量"待确认"占位——因为当时还没有真实规格数据。业务方现在提供了三张正式产品规格表（C-BASS 系列 C2/C1 对比表、V-BASS V1、T-BASS T1），数据完整、可以用在生产页。同时，参考图中 C1 和 C2 的规格表是**并排对比展示在同一张表**里的（左 C2 右 C1，10 行参数），这意味着 C 系列应该合并为一个页面 `/c-series/`，而不是两个独立详情页 `/c1/` 和 `/c2/`。路由和数据模型都需要调整以支持：(a) 规格表从单产品 6 行 → 多产品对比 10 行；(b) C 系列合并页展示 C1/C2 并排对比；(c) 所有规格值从"待确认"替换为真实数据。

## What Changes

### 路由
- 移除 `/products/acoustic-microspheres/c1/` 和 `/c2/` 两条独立路由
- 新增 `/products/acoustic-microspheres/c-series/` 合并路由，展示 C1 + C2
- 保留 `/v1/` 和 `/t1/` 两条独立路由（V/T 系列各只有一个型号）
- c1/c2 旧路径 → `/c-series/` 重定向（或 404，以实现为准但不产生死链）

### 数据模型
- `ProductDetailSpecifications`（6 字段固定结构）→ `SpecRow[]`（10 行 × N 产品列的动态对比表结构）
- `ProductDetailConfig` 增加 `products: ProductDetailSubConfig[]` 字段，支持多产品合并页（C 系列：C1 + C2 两个子配置；V1/T1 系列各只有一个子配置）
- `productDetailRoutes` 从 4 项改为 3 项：`c-series`、`v1`、`t1`

### 规格表组件
- 从固定 6 行单产品表改为动态 10 行多产品对比表
- C 系列页：10 行 × 3 列（参数名 / C2 / C1）
- V1/T1 页：10 行 × 2 列（参数名 / 参数值）
- 表头显示产品型号和系列名称（如 "C-BASS C1 / C2"、"V-BASS V1"、"T-BASS T1"）
- 10 行固定为：产品特性、ΔF0、比表面积、水分含量、堆密度（振实密度）、硅铝质量比、尺寸定制、模组材质、隔离网、产品应用场景

### 规格数据（来自业务方正式表格）
| 参数 | C2 | C1 | V1 | T1 |
|---|---|---|---|---|
| 产品特性 | 球型，白色/浅粉色 | 球型，白色/浅粉色 | 球型，白色/浅粉色 | 薄片状，白色/浅粉色 |
| ΔF0 (1cc, 0.3cc微球) | >120Hz | >120Hz | >120Hz | >100Hz |
| 比表面积 | >275 m²/g | >275 | >275 | >200 |
| 水分含量 | ≤2% | ≤2% | ≤2% | ≤2% |
| 堆密度 g/mL | 0.38±0.02 | 0.38±0.02 | **0.56±0.02** | **0.40±0.05** |
| 硅铝质量比 | <200 | <200 | <200 | <200 |
| 尺寸定制 μm | 250-500 | 250-500 | **150-350** | **1000-5000** |
| 模组材质 | 非全钢模组；全钢模组 | 非全钢模组 | 非全钢模组 | — |
| 隔离网 | 尼龙网、金属编制网、金属刻蚀网 | 尼龙网、金属编制网、金属刻蚀网 | 尼龙网 | — |
| 产品应用场景 | 旗舰机/折叠手机 | 中高端手机/高端平板/AI眼镜 | 中低端手机/平板/电脑/音响 | 电脑，音响 |

> 模组材质和隔离网在 T-BASS 表中未列出（标记为 "—"），组件需支持单元格为空值时显示"—"而非"待确认"。

### 不受影响
- 组件目录结构（`src/components/product-detail/` 五个区块组件保持拆分）
- Hero / Applications / RelatedProducts / CTA / GlobalFooter 五个区块组件的结构
- Nav、首页、Bass产品系列页（`/products/`）、解决方案、关于我们、新闻与洞察、联系我们
- 设计令牌、构建脚本、pending 机制框架

## Capabilities

### Modified Capabilities
- `product-detail-page`（主 spec）：规格表从"6 行单产品"改为"10 行多产品对比"；路由从 4 条（c1/c2/v1/t1）改为 3 条（c-series/v1/t1）；C 系列合并页展示并排对比
- `site-routing`（主 spec）：产品详情页路由集合从 4 条（c1/c2/v1/t1）改为 3 条（c-series/v1/t1）
- `global-footer`（主 spec）：Current page highlight scenario 中的产品详情页路径从 c1/c2/v1/t1 改为 c-series/v1/t1

## Impact

- **路由**：`[family]/[grade].astro` 仍保留动态路由，但路由注册表从 4 项改为 3 项；旧 c1/c2 路径要么 404 要么重定向（以静态路由实现为准）
- **数据模型**：`ProductDetailSpecifications` 废弃（或保留旧接口兼容），新增 `SpecRow` 对比表结构和多产品子配置
- **规格组件**：`ProductDetailSpecs.astro` 完全重写——单产品双栏布局 → 多产品动态对比表
- **配置文件**：`src/content/product-details.ts` 全部规格条目从"待确认"改为真实值；C 系列配置增加 `products: [c1Config, c2Config]` 结构
- **旧文件**：无需要删除的文件（旧组件在 archive change 之前已经重建）
- **pending 条目减少**：规格相关的 pending 条目应归零
