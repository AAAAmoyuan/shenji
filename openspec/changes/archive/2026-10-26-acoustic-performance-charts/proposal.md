# Proposal

## Why

解决方案页（`/solutions/`）目前有 6 个区块（Hero → 产品原理 → 材料优势 → 应用场景 → 产品系列 → 工程支持），但缺少"声学表现"区块——这是业务方上传参考图明确要求的内容。参考图展示了一个浅蓝白色区块，标题"声学表现"下并排三张带折线图的卡片（频响变化、振幅响应、低频增益），每张卡片有标题、一行说明、SVG 折线图、图例（优化方案 / 基准方案）。这是产品材料性能的核心可视化证据，业务方要求 1:1 复刻。

## What Changes

- 新增 `src/components/solutions/AcousticPerformance.astro` 组件（浅蓝白色区块 + 三张 SVG 折线图卡片）
- 新增 `src/content/acoustic-performance.ts` 配置（图表数据、标题、说明、标注点）
- 更新 `src/content/solutions-page.ts` 引入新配置模块
- 更新 `src/pages/solutions.astro` 在产品原理和材料优势之间插入 `<AcousticPerformance>`
- 更新 audit-responsive.mjs 的 footer 预期（如需要）
- 不引入 Chart.js 或其他图表库——全部用纯 SVG 绘制折线图，符合项目"零客户端框架"约束

## Capabilities

### New Capabilities
- `acoustic-performance`: 声学表现区块的行为契约（区块结构、图表 SVG 绘制、数据模型、图例、响应式）

### Modified Capabilities
- `solutions-page`: 页面区块顺序从 6 个变为 7 个（产品原理 → **声学表现** → 材料优势 → 应用场景 → 产品系列 → 工程支持 → Footer）
- `site-routing`: 解决方案页仍是 GlobalFooter，不变

## Impact

- **组件新增**：`AcousticPerformance.astro`、`AcousticChart.astro`（内部子组件，负责单张 SVG 折线图）
- **配置新增**：`src/content/acoustic-performance.ts`
- **路由不变**：仅解决方案页内部区块顺序调整
- **不影响**：其他页面、导航、设计令牌、pending 机制框架
