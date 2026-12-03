# Tasks

## 1. 组件

- [x] 1.1 删除 `clip-path` 折角与绝对定位图标按钮，表格卡片恢复完整矩形
- [x] 1.2 表格下方新增 `.pd-specs__more` 展开条：44px 胶囊按钮 + 文字标签 + chevron，展开时图标旋转 180°
- [x] 1.3 `tbody` 改用 `id="pd-specs-body"` + `data-expanded`，按钮使用 `aria-expanded` / `aria-controls`，移除 `tbody` 上的无效 ARIA
- [x] 1.4 折叠仅在 `html[data-js]` 下生效；无 JS 时全行可见且展开条隐藏
- [x] 1.5 行数 ≤5 时隐藏整块展开条
- [x] 1.6 移动端（≤639px）取消表格 `min-width`，压缩内边距与字号、允许换行；`.pd-specs__table-area` 加 `min-width: 0`

## 2. 验收

- [x] 2.1 Playwright 手测：默认 5 行 → 点击 10 行、标签切换为「收起参数」、`aria-expanded` 同步、图标旋转
- [x] 2.2 再次点击回到 5 行；直达 `/v1/` 复位为折叠
- [x] 2.3 390px 视口 `scrollWidth === innerWidth`，三列同屏
- [x] 2.4 禁用 JavaScript 时 10 行全可见、展开条不可见
- [x] 2.5 `npm run check` 0 error；生产构建通过

## Workflow follow-up

- 归档后同步 `openspec/specs/product-detail-page`。
- 若业务方仍希望保留角落入口，另立 change 重新设计（需满足 ≥44px 触控与不遮挡内容）。
