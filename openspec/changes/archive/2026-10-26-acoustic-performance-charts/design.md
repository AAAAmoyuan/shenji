# Design

## Context

解决方案页现有 6 个区块，产品原理和材料优势之间有留白需要填补。参考图提供了完整的视觉规范：浅蓝白色背景区块、三张带折线图的卡片并排、每张图有坐标轴/网格/标注/图例。项目"零客户端框架"约束下必须用纯 SVG 绘制。

## Goals / Non-Goals

**Goals:**
- 1:1 复刻参考图的视觉效果（区块结构、卡片布局、图表样式）
- 纯 SVG 折线图（不引入任何图表库）
- 数据驱动绘制（折线点、标注点、轴范围来自配置）
- 接入解决方案页正确位置

**Non-Goals:**
- 不引入 Chart.js / D3 / Canvas 等客户端库
- 不修改现有 6 个组件的内部结构
- 不做图表交互（hover tooltip / 动画等）——参考图是静态的

## Decisions

### 1. 组件拆分：AcousticPerformance + AcousticChart

```
src/components/solutions/
  AcousticPerformance.astro   # 区块壳：标题 + 三卡网格 + 底部小注
  AcousticChart.astro         # 单张图表卡片：标题 + 说明 + SVG 折线图
```

AcousticPerformance 负责区块结构和网格布局，接收 `config` props；AcousticChart 负责从数据数组渲染 SVG。

### 2. SVG 绘制原理

AcousticChart 的输入：

```ts
interface ChartSeries {
  label: string;       // '优化方案' | '基准方案'
  color: string;       // '#2c83bd' | '#c0cdd6'
  dashed: boolean;
  points: { x: number; y: number }[];  // 原始坐标（频率 Hz / dB / mm）
}
interface ChartConfig {
  title: ContentEntry;
  description: ContentEntry;
  xLabel: string;        // '频率 (Hz)'
  yLabel: string;        // '声压级 (dB)' / '振幅 (mm)' / '声压级 (dB)'
  xRange: [number, number];   // [20, 20000]
  yRange: [number, number];
  xTicks: number[];      // [20, 100, 1000, 10000, 20000]
  yTicks: number[];      // [-20, -10, 0, 10] / [0, 1, 2, 3, 4, 5] / [-30, -20, -10, 0, 10, 20]
  series: ChartSeries[];   // 恰好两条
  annotations: { x: number; label: string; textAnchor: 'start' | 'end' | 'middle' }[];
}
```

SVG 画布内部坐标映射：

```
内部宽度 400，内部高度 220，边距 {top: 20, right: 16, bottom: 28, left: 36}
可绘制区域：x [36, 384]，y [20, 192]
xLog: 将原始频率 (20-20000) 映射到 [36, 384]，用对数刻度（因为频率范围跨 3 个数量级）
yLinear: 原始 dB/mm 值线性映射到 [192, 20]
折线 path: M x1 y1 L x2 y2 ...
```

X 轴用**对数刻度**——20Hz 到 20kHz 跨 3 个数量级，线性刻度会把低频频段压缩到极窄区域。参考图中的频率刻度（20、100、1k、10k、20k）也是对数分布的视觉效果。

### 3. 参考图数据分析

| 图 | Y 轴 | 范围 | 标注 |
|---|---|---|---|
| 频响变化 | 声压级 (dB) | -20 ~ +10 | ΔSPL @ 400Hz |
| 振幅响应 | 振幅 (mm) | 0 ~ 5.0 | 最大振幅 |
| 低频增益 | 声压级 (dB) | -30 ~ +20 | BASS 系列对比 |

### 4. 配色方案

- 优化方案线：`#2c83bd`（与项目 accent 色一致），实线，粗 2px
- 基准方案线：`#c0cdd6`（浅灰蓝），虚线，粗 1.5px
- 网格线：`#e2ebf0`，细 1px
- 轴文字：`#718998`
- 标注文字：`#17364a`
- 背景：`#f5fafd`（区块整体），卡片白色或极浅蓝

### 5. 接入位置

`src/pages/solutions.astro`：`<ProductPrinciple>` 之后、`<MaterialAdvantages>` 之前插入 `<AcousticPerformance>`。

## Risks / Trade-offs

| 风险 | 缓解 |
|---|---|
| SVG 折线点坐标是手工估算的，可能和参考图视觉有差异 | 组件提供密集的点数（如每倍频程 2-3 个点），配合对数刻度插值，视觉效果接近参考图 |
| 对数刻度实现复杂度 | 用简单 `log10` 映射即可，频率轴从 20 到 20000 是 3 个 decade |
| 图表在手机上太窄 | 卡片网格手机端改为单列纵向排列 |

## Open Questions

无。
