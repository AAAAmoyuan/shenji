# Proposal: insights-category-beside-latest-v1

## Why

业务方看 `/insights/` 时指出：内容分类和最新资讯不在同一视觉水平线上。原实现把分类栏与精选卡并排（`InsightsDiscover` 两栏），最新资讯在下一区全宽四列，导致分类栏悬在页面上半部分、与它实际控制的卡片相距一整块区域，读起来像"分类管的是精选卡"。用户要求**把内容分类移到最新资讯左侧**，两者同一水平线。

## What Changes

- `InsightsDiscover` 只保留精选卡，改为全宽一行（去掉两栏网格与分类栏）。
- `LatestNews` 新增 `categories` 入参，内部改为两栏：左侧 `CategoryFilter`（`aside`），右侧「最新资讯」标题行 + 资讯卡网格。
- 分类栏顶部与「最新资讯」标题顶部对齐；测试断言改为「分类栏在标题左侧且 top 差值 ≤ 8px」。
- 最新资讯卡片区因左侧多了分类栏而变窄：桌面由四列改为**两列**（2×2），避免卡片被挤成细条；平板两列、手机单列不变。
- 响应式：平板及以下分类栏回到最新资讯上方（单列堆叠）。

**明确排除**：不改分类数据、筛选逻辑、计数与 `aria-pressed` 行为；不改精选卡内部结构；不改专题洞察、CTA、Footer；不新增分类路由。

## Capabilities

### New Capabilities

<!-- 无 -->

### Modified Capabilities

- `insights-page`：页面结构由「分类与精选并排」改为「精选独占一行、分类与最新资讯并排」；最新资讯桌面列数由四列改为两列；补充分类栏与标题同排对齐要求。

## Impact

- 修改：`src/components/insights/InsightsDiscover.astro`、`src/components/insights/LatestNews.astro`、`src/pages/insights.astro`、`scripts/verify-insights-page.mjs`、`README.md`、`docs/项目现状与交付说明.md`、`docs/开发决策与问题记录.md`（D-49）。
- 不变：`src/content/insights-page.ts` 内容配置、`CategoryFilter.astro` 交互逻辑、页面其他区块。
- 验证：`npm run check`、生产构建（含链接校验）、`verify:insights`（59/59）、nav / bass / solutions / footer 回归、三视口截图（1440 / 768 / 390 无横向溢出）。

## Risks / Trade-offs

- **最新资讯从四列变两列**：单屏卡片数减少，页面变长；换取的是卡片宽度可读（约 400px vs 198px）。
- **精选卡独占一行显得空**：全宽左图右文仍有足够视觉重量，但右侧文字区留白增多；可后续用「最新资讯」上移或精选卡加摘要缓冲。
- **锚点复用**：分类按钮仍通过 `aria-controls="insights-latest-list"` 指向同一列表，区块 id `insights-discover` / `insights-latest` 未变，导航子标签（`#insights-discover` 等）继续有效。
