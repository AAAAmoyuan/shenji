# Tasks

## 1. 结构

- [x] 1.1 `InsightsDiscover` 去掉分类栏与两栏网格，仅保留全宽精选卡
- [x] 1.2 `LatestNews` 新增 `categories` 入参，改为「左侧分类 aside + 右侧标题行与卡片网格」
- [x] 1.3 `insights.astro` 把 `config.categories` 从 `InsightsDiscover` 改传给 `LatestNews`
- [x] 1.4 分类栏 `align-self: start`，与「最新资讯」标题顶端对齐

## 2. 样式与响应式

- [x] 2.1 桌面（`--bp-lg`）两栏：`minmax(12rem, 0.44fr)` + 内容区
- [x] 2.2 卡片区桌面由四列改两列（2×2），平板两列、手机单列
- [x] 2.3 平板及以下分类栏堆叠到最新资讯上方

## 3. 验收与文档

- [x] 3.1 `verify-insights-page.mjs` 新增「分类栏在最新资讯左侧且同排」断言；更新桌面列数断言
- [x] 3.2 `npm run check` 0 error、生产构建 + 链接校验通过、`verify:insights` 59/59
- [x] 3.3 回归 nav 64/64、bass 36/36、solutions 48/48、footer 114/114
- [x] 3.4 更新 README 新闻与洞察页章节、项目现状、决策记录 D-49

## Workflow follow-up

- 归档后同步 `openspec/specs/insights-page`。
- 若业务方希望恢复「最新资讯四列」，需评估是否把分类栏改为可折叠的横向筛选条。
