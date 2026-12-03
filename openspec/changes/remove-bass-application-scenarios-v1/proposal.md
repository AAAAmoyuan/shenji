# Proposal: remove-bass-application-scenarios-v1

## Why

业务方要求 `/products/`（BASS 产品系列页）的系列行**去掉「典型应用场景」模块**：不再展示该标题、右侧箭头与 4 张应用卡片。三行目前是「左文字 / 中材料图 / 右应用区」三列结构，应用区占据约一半宽度，导致文字与材料图被压缩、行高偏大。

## What Changes

- `ProductSeriesRow` 由三列改为**两列**：左侧系列文案（代码 / 名称 / 特点 / 两行说明 / 查看详情），右侧材料图与图注；桌面端两列居中成组，材料图按 3:4 竖幅比例展示，不再裁切。
- 删除应用区渲染、相关样式与 `SeriesApplication` 内容模型字段：`applicationsHeading`、`applicationsLink`、`applications`。
- 删除 `bass-series-page-v2.ts` 中的 `application()` 助手、3 组应用数据、"每行恰好 4 张卡片" 的内容校验，以及随之失效的 `pendingLink` / `decorativeLink` 助手。
- 保留 `src/lib/assets.ts` 中 12 个应用图 key（产品详情页仍复用其中 9 个；`.app.4` 三个仅保留素材登记），**不删除任何图片文件**。
- `scripts/verify-bass-page.mjs` 改为断言「应用区已移除、三行各有真实材料图、材料图与文案在桌面并排 / 手机上下堆叠、详情链接指向各型号页」，并修正两处过期断言（详情入口已是真实链接、T-BASS 材料图已是真实图片）。
- 同步 README、项目现状、使用文档与素材清单中关于「三列 + 4 卡」的描述。

**明确排除**：不动 Hero、Footer、导航；不动产品详情页的应用场景模块；不删除 `public/assets/scenes/` 下的图片；不改变三个系列的顺序与文案。

## Capabilities

### New Capabilities

<!-- 无 -->

### Modified Capabilities

- `bass-product-series`：系列行由三列（含应用区）改为两列（文案 + 材料图）；移除"每行 4 张应用卡片"与"应用卡顺序"两条要求。

## Impact

- 修改：`src/components/products-v2/ProductSeriesRow.astro`、`src/content/bass-series-page-v2.ts`、`src/lib/content.ts`（`SeriesRowConfig` / 移除 `SeriesApplication`）、`scripts/verify-bass-page.mjs`、`README.md`、`docs/项目现状与交付说明.md`、`docs/使用文档.md`、`待补充素材汇总.md`、`docs/开发决策与问题记录.md`（D-47）。
- 不变：`/products/` 的 Hero 与 Footer、产品详情页、路由注册表、`public/assets` 素材文件、其余页面。
- 验证：`npm run check`、生产构建（含链接校验）、`verify:bass`（36/36）、`verify:product-details` 的既有失败与本改动无关。

## Risks / Trade-offs

- **信息量减少**：应用场景原本能说明材料用途，移除后由产品详情页的应用区承接；系列行只保留"是什么材料"。
- **素材闲置**：12 张场景图仍有 9 张被详情页复用，其余 3 张仅登记不展示；不删除文件以便随时恢复。
- **两列比例**：材料图为 3:4 竖幅，桌面端限制最大 24rem 并居中成组，避免超宽屏下图片过大。
- **恢复成本**：内容模型字段与组件结构已删除；若业务方回滚，需要恢复 `SeriesApplication` 与三列样式（数据可从本提案的记录还原）。
