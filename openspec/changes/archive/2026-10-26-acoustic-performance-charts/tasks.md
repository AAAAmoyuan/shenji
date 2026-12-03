# Tasks

## 1. 数据配置

- [x] 1.1 创建 `src/content/acoustic-performance.ts`：定义三张图表的数据（频响变化 / 振幅响应 / 低频增益），包括标题、说明、X/Y 轴范围和刻度、对数刻度频率数组、两条折线点（优化方案 / 基准方案）、标注点位置
- [x] 1.2 更新 `src/content/solutions-page.ts`：引入并整合新的 acousticPerformance 配置
- [x] 1.3 更新 `src/lib/content.ts` 或 solutions-page 类型：增加 AcousticPerformanceConfig 和 AcousticChartConfig 类型；在 contentStore 中注册

## 2. 组件实现

- [x] 2.1 创建 `src/components/solutions/AcousticChart.astro`：纯 SVG 折线图组件，接收 ChartConfig props，内部计算对数刻度映射、生成折线 path、绘制坐标轴/网格/标注/图例
- [x] 2.2 创建 `src/components/solutions/AcousticPerformance.astro`：区块壳组件，接收 acousticPerformance config，渲染标题、三张图表卡片网格、底部小注；浅蓝白色背景
- [x] 2.3 更新 `src/pages/solutions.astro`：在 ProductPrinciple 和 MaterialAdvantages 之间插入 `<AcousticPerformance>`

## 3. 验证

- [x] 3.1 `npm run check`：0 错误
- [x] 3.2 `SITE_URL=... npm run build`：解决方案页构建成功、0 坏链
- [x] 3.3 浏览器验收：访问 /solutions/，确认声学表现区块位置正确（产品原理→**声学表现**→材料优势）、三张图表卡片视觉与参考图一致（浅蓝白背景、SVG 折线、两条线、图例、标注）、底部小注存在
- [x] 3.4 响应式：手机端三张卡片纵向排列、SVG 自适应宽度，无横向溢出
- [x] 3.5 `openspec validate --specs` 通过


