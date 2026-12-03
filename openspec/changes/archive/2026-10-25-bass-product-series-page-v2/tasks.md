# Tasks

## 1. 清理与内容基础

- [x] 1.1 删除旧 BASS 页面组件（`src/components/products/*`）、旧目录与 `?model=` 交互，确认 `npm run check` 通过且其它路由不受影响
- [x] 1.2 在 `src/content/bass-series-page-v2.ts` 建立 Hero、C/V/T 三系列、Footer 与链接配置，并在 `src/lib/content.ts` 增加类型与 `getBassSeriesPageV2()`；验证构建期卡片数量为 4、未知字段抛错、`npm run pending` 能列出 V2 pending 条目

## 2. 资源与布局

- [x] 2.1 在 `src/lib/assets.ts` 注册 Hero / C-BASS / V-BASS 预览图与 T-BASS 材料、12 张应用图、Footer 背景占位 key；验证预览图渲染且标注非最终素材，占位图显示 key 且不破图
- [x] 2.2 在 `BaseLayout` 增加 `footerMode="flush"` 并让 `/products/` 使用 `BaseLayout` + `Nav` + 页面级 Footer；验证本页只有一个 Footer、其它页面全站 Footer 不变

## 3. Hero 与系列行

- [x] 3.1 实现 Hero：全宽深色背景、英文眉题、`BASS 产品系列` 唯一 `h1`、两行描述、短蓝线，无 CTA；验证桌面/手机文字可读、背景不拉伸、材料主体偏右
- [x] 3.2 实现可复用 `ProductSeriesRow`：左侧介绍与待确认详情入口、中间材料图与图注、右侧标题 + 恰好 4 张卡片；验证桌面三列与四卡同行、无轮播、无序号/价格等额外元素
- [x] 3.3 配置 C-BASS、V-BASS、T-BASS 三行文案与固定卡片顺序、背景差异（V 偏浅蓝灰），T-BASS 使用薄片占位且办公设备说明保持待确认；验证 12 张卡片顺序与文案逐项正确
- [x] 3.4 实现页面级深色 Footer：Logo 占位与权威品牌、6 项导航复用现有路由、搜索/CN/EN/最右图标为待确认控件、© 2026 版权；验证无额外 Footer 模块、未确认控件不可点击

## 4. 待确认与响应式

- [x] 4.1 将未确认图片/文案/链接/图标的配置项接入 pending 清单，未确认链接 `href` 为 `null` 并显示待确认；验证 `npm run pending` 与页面标记一致
- [x] 4.2 完成响应式：桌面三列四卡、平板卡片 2×2、手机系列纵向与卡片两列/一列；验证 320–1920 无横向溢出、12 张卡片不丢失、无重叠

## 5. 验收与文档

- [x] 5.1 重写 `scripts/verify-bass-page.mjs`：五区域顺序、四卡数量与顺序、Hero 文案、Footer 布局、pending 标记、无 JS 全内容、390/1440 无溢出、无控制台错误；验证 `npm run verify:bass` 全部通过
- [x] 5.2 更新 `scripts/verify-navigation.mjs` 中旧 Hero 选择器与页面断言；运行 `npm run check`、生产构建（含链接校验）、`verify:nav` 与 11 视口审计，验证全部通过
- [x] 5.3 更新 `README.md`、`docs/图片素材需求与尺寸清单.md`、`docs/项目现状与交付说明.md`，记录 V2 结构、页面级 Footer、待确认清单与素材缺口；保存桌面/手机截图并验证文档描述与实现一致

## Workflow follow-up

- 验收通过后归档本 change，并同步主规格。
- 正式素材、系列详情路由、搜索/语言切换与 T-BASS 文案另立 change。
