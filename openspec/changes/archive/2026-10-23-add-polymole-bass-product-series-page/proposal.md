# Proposal: add-polymole-bass-product-series-page

## Why

`/products/` 目前仍是占位页，而业务方已通过 `参考图/openspec-polymole-bass-product-series.md` 给出 BASS 系列页的结构与验收要求，搭建框架表 3–7 也提供了可追溯的产品型号与参数（D-28 / D-36）。现在可以把该栏目建成数据驱动的 BASS 产品系列页，并把导航标签从「产品与材料」改为「Bass产品」，让首页产品区与导航有一致的落点。

## What Changes

- `/products/` 由占位页改为 **BASS 产品系列页**，保留全站顶栏与页脚，阅读顺序为：
  1. 系列 Hero（系列名、主文案、主视觉、主 CTA）
  2. 系列介绍（编辑式图文）
  3. 产品选择区（C'BASS / V'BASS / T'BASS 系列分组，C1 / C2 / V1 / T1 四个型号）
  4. 选中型号详情面板（图片、名称、定位、关键参数摘要、行动链接）
  5. 特性/价值区
  6. 技术参数表
  7. 应用场景区
  8. 选型对比
  9. 页尾 CTA 与联系入口
- 产品目录 **数据驱动**：新增 BASS 目录数据，经内容访问层读取；新增/删除型号不复制页面布局代码。
- 型号选择通过 `?model=` 查询参数表达，支持直达、刷新与前进/后退；无 JS 时四个型号的关键内容仍可在页内访问。
- 导航与页脚标签 `/products/` 由「产品与材料」改为 **「Bass产品」**；页面 title / description / 路由注册表同步更新。
- 参数按 **D-36 公开集**展示：产品特性 / ΔF0 / 比表面积 / 堆密度 / 尺寸定制 / 模组材质 / 隔离网 / 应用场景；水分含量与硅铝质量比显示「可提供」；全表加「典型值，非保证值，以批次检测报告为准」脚注。
- 图片复用现有 CGI 材料图；型号产品图缺失处使用统一显眼占位，不裁切参考图、不伪造产品图。
- 响应式、触控目标、焦点、对比度、reduced motion 沿用既有 `responsive-layout` 与 `design-system` 规则；表格在窄屏内滚动。

**明确排除**：价格/库存/支付/账户/CRM/分析埋点；正式产品摄影；其他产品族（显示、集成电路）的页面；详情页正文补全（4 条详情路由仍为占位）；首页区段改版。

**内容边界**：参数与型号来自搭建框架表 3–7，文案只使用框架、草稿与参考图中可追溯的表述；无出处的营销主张不进入页面。

## Capabilities

### New Capabilities

- `bass-product-series`: BASS 系列页的结构顺序、数据驱动的产品目录与型号选择、参数发布口径、媒体与空数据回退、响应式与无障碍行为。

### Modified Capabilities

- `site-routing`: `/products/` 的导航与页脚标签改为「Bass产品」，并明确型号选择只通过查询参数表达、不新增路由。

## Impact

- 修改：`src/lib/routes.ts`（标签）、`src/content/pages.ts`（页面标题/描述/版块）、`src/lib/content.ts`（BASS 目录访问）、`src/lib/assets.ts`（BASS 图片 key）、`src/pages/products.astro`（替换占位实现）。
- 新增：`src/content/bass-products.ts`（目录数据）、`src/components/products/*`（Hero、介绍、选择区、详情面板、特性、参数表、场景、对比、CTA）、可复用的选择交互脚本。
- 复用：`Container`、`Button`、`AssetImage`、`Placeholder`、`Value`、`Table`、设计令牌与首页视觉语言。
- 验证：`npm run check`、生产构建与链接校验、`verify:nav`、11 视口响应式审计、型号选择/URL 状态/键盘操作冒烟测试。
