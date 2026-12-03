# Proposal: fix-specs-expand-control-v1

## Why

产品详情页规格表右下角的展开控件观感很差：表格容器被 `clip-path` 斜切出一个折角，28×28px 的三斜线图标浮在切口上，既压住最后一行的数值（如 `g/mL` 被切掉），又低于 44px 的触控最小尺寸；折叠态下整块卡片看起来像被裁坏了。移动端另有独立问题：表格 `min-width: 28rem` 撑破栅格，C1 列被裁、页面出现横向溢出（响应式审计中三个详情页的 overflow 即由此产生）。

## What Changes

- **移除折角设计**：删除 `clip-path` 斜切与右下角绝对定位的图标按钮，表格卡片保持完整矩形。
- **改为表格下方的展开条**：44px 高的胶囊按钮，文字标签「展开全部参数 / 收起参数」+ chevron 图标（展开时旋转 180°），右对齐；手机端按钮占满一行。
- **语义与状态**：按钮使用 `aria-expanded` + `aria-controls="pd-specs-body"`；折叠状态由 `tbody[data-expanded]` 驱动（不再把 `aria-expanded` 写在 `tbody` 上，那是无效 ARIA）。
- **无 JS 降级**：仅在 `html[data-js]` 下折叠；禁用 JavaScript 时全部行可见、按钮隐藏，不出现点不动的控件。
- **≤5 行**：整块展开条隐藏（不是只隐藏按钮留下空隙）。
- **移动端表格**：`≤639px` 取消 `min-width: 28rem`，压缩内边距与字号、参数列允许换行，三列在一屏内展示，不再横向滚动或裁列；`table-area` 加 `min-width: 0` 防止栅格被内容撑破。
- 同步 `openspec/specs/product-detail-page` 中关于规格表布局与 toggle 的旧要求（原要求"右下角 3 横线 + CSS `::before` 文字"）。

**明确排除**：不改规格数据与行序、不改左栏三个摘要项、不改其它区块、不引入新依赖。

## Capabilities

### New Capabilities

<!-- 无 -->

### Modified Capabilities

- `product-detail-page`：规格表展开控件从「右下角折角图标」改为「表格下方文字按钮」；补充无 JS 与移动端行为要求。

## Impact

- 修改：`src/components/product-detail/ProductDetailSpecs.astro`（结构、脚本、样式）、`docs/screenshots/` 中的规格区截图。
- 不变：`product-details.ts` 内容配置、左栏摘要、页面其它区域。
- 验证：`npm run check`、生产构建、Playwright 手测（展开 / 收起 / 直达复位 / 390px 无横向溢出 / 无 JS 全行可见）。

## Risks / Trade-offs

- **视觉更"普通"**：放弃折角噱头后与常见"展开更多"一致，但可读性与可点性明显更好。
- **移动端三列更挤**：字号降到 12px、数值换行，极端长文案仍可能撑高行；比横向滚动更易读。
- **规格表长页面更高**：展开后 10 行全部展示，页面高度增加，属预期。
