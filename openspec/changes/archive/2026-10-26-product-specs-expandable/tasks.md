# Tasks: product-specs-expandable

- [x] 1. 给 tbody 加 `data-specs-body` + 默认 `aria-expanded="false"`
- [x] 2. CSS `tbody tr:nth-child(n + 6) { display:none }` 默认只显 5 行
- [x] 3. CSS `tbody[aria-expanded='true'] tr { display:table-row }` 展开全部
- [x] 4. 表格卡片右下角加 toggle 按钮（3 横线 icon + ::before 文字）
- [x] 5. 按钮 hover / focus-visible / icon rotate 样式
- [x] 6. 客户端 script：toggle aria-expanded + aria-label + ≤ 5 行时隐藏按钮
- [x] 7. Astro View Transitions 事件（page-load / after-swap）重新初始化
- [x] 8. npm run check → 0 errors
- [x] 9. npm run build → 15 页 / 0 坏链
- [x] 10. 浏览器验收：C-BASS / V-BASS / T-BASS 三页展开收起全通
