# Tasks

## 1. 组件与内容模型

- [x] 1.1 `ProductSeriesRow.astro` 删除应用区（标题 / 箭头 / 4 卡）及其样式，桌面端改为「文案 + 材料图」两列、材料图 3:4 竖幅与最大宽度约束
- [x] 1.2 `src/lib/content.ts` 移除 `SeriesRowConfig.applicationsHeading / applicationsLink / applications` 与 `SeriesApplication` 接口
- [x] 1.3 `src/content/bass-series-page-v2.ts` 删除 `application()` 助手、3 组应用数据、4 卡校验，以及失效的 `pendingLink` / `decorativeLink`
- [x] 1.4 保留 `assets.ts` 的 12 个应用图 key 与 `public/assets/scenes/` 图片文件（详情页复用 9 个）

## 2. 验收

- [x] 2.1 `scripts/verify-bass-page.mjs` 改为断言应用区已移除、三行材料图为真实图片、桌面并排 / 手机堆叠、详情链接指向 c-series / v1 / t1
- [x] 2.2 修正两处过期断言：详情入口已是真实链接（不再是 disabled span）、T-BASS 材料图已是真实图片（不再是占位）
- [x] 2.3 `npm run check`（0 error）、生产构建（链接校验通过）、`verify:bass`（36/36）

## 3. 文档

- [x] 3.1 更新 `README.md`（系列行结构、待确认项、素材说明）、`docs/项目现状与交付说明.md`（欠账数字与结构描述）、`docs/使用文档.md`、`待补充素材汇总.md`、`docs/开发决策与问题记录.md`（D-47）

## Workflow follow-up

- 验收通过后归档并同步 `openspec/specs/bass-product-series`。
- 若业务方后续要求恢复应用区，另立 change：两列改回三列，并从 `assets.ts` 已保留的 key 还原数据。
