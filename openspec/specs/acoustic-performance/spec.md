# acoustic-performance Specification

## Purpose

定义解决方案页声学表现区块的行为契约：三张纯 SVG 折线图卡片、可配置的数据驱动绘制、图例、响应式布局。

## Requirements

### Requirement: Solutions page has acoustic performance section

解决方案页 MUST 在产品原理区块之后、材料优势区块之前插入声学表现区块；区块 MUST 为浅蓝白色背景（与参考图一致）；MUST 包含标题"声学表现"（英文眉题 + 中文标题 + 一行引导文案）。

#### Scenario: Section order
- **WHEN** 访问 `/solutions/`
- **THEN** 区块顺序为 Hero → 产品原理 → **声学表现** → 材料优势 → 应用场景 → 产品系列 → 工程支持 → Footer
- **THEN** 声学表现区块紧接产品原理、位于材料优势之前

### Requirement: Acoustic performance has three chart cards

声学表现区块 MUST 横向排列恰好三张图表卡片：频响变化、振幅响应、低频增益；每张卡片 MUST 包含卡片标题、一行简短说明、SVG 折线图、图例。桌面端三张卡片横排，平板 MAY 换行，手机 MUST 改为单列纵向排列。

#### Scenario: Three cards in order
- **WHEN** 查看声学表现区块
- **THEN** 三张卡片顺序为：频响变化 → 振幅响应 → 低频增益
- **THEN** 每张有标题、说明和 SVG 图表

#### Scenario: Chart has two line series
- **WHEN** 查看任一图表
- **THEN** 包含两条折线：优化方案（蓝色实线）、基准方案（灰色虚线或浅灰色细线）
- **THEN** 图表下方有图例标注两条线

### Requirement: Chart SVG is pure inline SVG

图表 MUST 用纯内联 SVG 绘制，不引入 Chart.js / D3 / Canvas 或其他客户端图表库；折线、坐标轴、网格线、标注点、图例 MUST 全部由 SVG 元素构建；线条颜色 MUST 与项目设计令牌对齐（优化方案用 `--color-accent` 或接近值 `#2c83bd`，基准方案用浅灰色 `#c0cdd6`）。

#### Scenario: No external chart library
- **WHEN** 检查构建产物中的声学表现区块
- **THEN** 不包含 chart.js / d3 / canvas 相关脚本或资源引用
- **THEN** SVG 内联在 HTML 中

#### Scenario: Chart colors match design tokens
- **WHEN** 查看图表折线颜色
- **THEN** 优化方案线为蓝色（接近 #2c83bd）
- **THEN** 基准方案线为浅灰色虚线

### Requirement: Chart data comes from config

图表的折线点坐标、标注点位置与文本、X 轴 Y 轴范围、网格线位置 MUST 全部通过数据配置提供；SVG 绘制组件 MUST 接收数据后渲染，不得在组件内硬编码折线点。

#### Scenario: Chart points from config
- **WHEN** 修改配置中的折线点数组
- **THEN** SVG 折线随之改变，无需修改组件代码

### Requirement: Each chart has axis labels and units

每张图表 MUST 显示 X 轴（频率 Hz，范围 20-20k）和 Y 轴（量纲 + 单位）；Y 轴量纲：频响变化和声压级为 dB（范围 -20 ~ +10）、振幅响应为 mm（范围 0 ~ 5.0）、低频增益为 dB（范围 -30 ~ +20）。

#### Scenario: Axis labels
- **WHEN** 查看任一图表
- **THEN** X 轴标注"频率 (Hz)"，刻度 20、100、1k、10k、20k
- **THEN** Y 轴标注量纲和单位

### Requirement: Charts have annotation markers

每张图 MUST 在优化方案线指定频率点上放置蓝色圆圈标注；圆圈 MUST 同时向上延伸虚线连接到顶部说明标签、向下延伸虚线到 X 轴；X 轴交接处 MUST 有一个明显的频率 pill 标签（蓝色圆角矩形 + 白色粗体字）显示该点对应的频率值。

#### Scenario: Circle on data point
- **WHEN** 查看任一图表
- **THEN** 蓝色圆圈精确落在优化方案线对应频率的数据点上
- **THEN** 圆圈向上有虚线连接到说明标签

#### Scenario: X-axis frequency pill
- **WHEN** 查看任一图表
- **THEN** 蓝色圆圈向下有虚线延伸到 X 轴
- **THEN** X 轴交接处有小标记点
- **THEN** X 轴下方有蓝色 pill 标签显示该标注点的频率值（如 "400"、"1k"）

#### Scenario: ΔSPL annotation
- **WHEN** 查看频响变化图
- **THEN** 圆圈位置对应 ΔSPL 标注的频率点
- **THEN** 上方说明标签包含 "ΔSPL @ 400Hz"

#### Scenario: Amplitude annotation
- **WHEN** 查看振幅响应图
- **THEN** 圆圈位于优化方案线波峰位置
- **THEN** 上方说明标签为"最大振幅"

### Requirement: Charts responsive without horizontal overflow

所有图表在桌面端 MUST 保持横排三卡布局且每张卡片宽度 >= 320px；平板 MAY 换行或缩小间距；手机端 MUST 改为纵向单列排列；MUST NOT 出现横向页面溢出。

#### Scenario: Mobile no overflow
- **WHEN** 在 320px 视口查看声学表现区块
- **THEN** 三张卡片纵向堆叠
- **THEN** SVG 图表宽度自适应容器，不产生横向溢出
