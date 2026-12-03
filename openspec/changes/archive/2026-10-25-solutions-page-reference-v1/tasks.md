# Tasks

## 1. 共享组件与内容基础

- [x] 1.1 将 `ConfigImage` / `ConfigLink` / `PendingTag` / `helpers` 迁移到 `src/components/config/`，将 `SeriesFooter` 迁移为 `src/components/site/PageFooter.astro`，并建立共享 `src/content/site-footer.ts`；验证 BASS 页仍通过 `verify:bass`
- [x] 1.2 在 `src/content/solutions-page.ts` 建立 Hero、产品原理、材料优势、应用场景、产品系列、工程支持与链接配置，并在 `src/lib/content.ts` 增加类型与 `getSolutionsPage()`；验证构建期 3/4/4/3/5 数量校验、重复 key 守卫与 `npm run pending`
- [x] 1.3 在 `src/lib/assets.ts` 注册解决方案所需预览图与占位 key（Hero、原理、优势大图、应用、系列、工程背景）；验证预览图与占位按比例渲染，缺失素材不破图

## 2. Hero 与产品原理

- [x] 2.1 实现解决方案 Hero：全宽深色背景、SOLUTIONS 眉题、`声学材料解决方案` 唯一 `h1`、副标题、描述与短蓝线，无 CTA；验证桌面/手机文字可读、主体偏右、无新增按钮
- [x] 2.2 实现产品原理区：左侧介绍与待确认「了解更多」，右侧恰好 3 张卡片与 2 个箭头，顺序与两行说明正确；验证桌面横排、手机纵向且箭头可转向下

## 3. 材料优势与应用场景

- [x] 3.1 实现材料优势区：浅蓝灰背景、左边缘薄片图占位、中间介绍、右侧恰好 4 项优势与图标占位；验证不使用球形图替代薄片图、优势顺序正确、无白色卡片/重阴影
- [x] 3.2 实现应用场景区：左侧介绍与待确认「了解更多」，右侧恰好 4 张应用卡片，顺序为智能终端、智能穿戴、音响设备、办公设备；验证无第五张卡片、非轮播、卡片不可伪装跳转

## 4. 产品系列与工程支持

- [x] 4.1 实现产品系列区：浅蓝灰背景、左侧介绍与待确认「了解详情」，右侧恰好 3 张 C-BASS / V-BASS / T-BASS 卡片，图片 + 深色覆盖层 + 名称/副标题/右下箭头；验证 T-BASS 为薄片占位、无第四张卡片
- [x] 4.2 实现工程支持区：深色背景、左侧介绍与描边「联系我们」待确认按钮、右侧恰好 5 步流程与箭头，顺序正确；验证无数字编号、无第六步、文字对比度可读
- [x] 4.3 接入共享 `PageFooter`：本页仅一个深色 Footer，品牌/导航/CN-EN/版权位置正确；验证搜索与最右图标禁用、不编造交互

## 5. 待确认与响应式

- [x] 5.1 将所有未确认图片、文案、链接与图标接入 pending 清单，未确认链接 `href: null` 且不跳转；验证 `npm run pending` 与页面标记一致
- [x] 5.2 完成响应式：桌面横向分栏、平板优势 2×2/流程方向清楚、手机纵向全量保留；验证 320–1920 无横向溢出、无重叠、无缺失卡片或步骤

## 6. 验收与文档

- [x] 6.1 新增 `scripts/verify-solutions-page.mjs` 与 `verify:solutions`：七区域顺序、Hero 文案、3/4/4/3/5 数量与顺序、背景深浅、Footer 唯一性、pending 标记、390/768/1440 无溢出、无控制台错误、无 JS 全内容；验证脚本全部通过
- [x] 6.2 更新 `scripts/verify-navigation.mjs` 与 `scripts/audit-responsive.mjs` 以适配解决方案页（h1、页脚导航数量等）；运行 `npm run check`、生产构建（含链接校验）、`verify:nav`、`verify:bass` 与 11 视口审计
- [x] 6.3 更新 `README.md`、`docs/图片素材需求与尺寸清单.md`、`docs/项目现状与交付说明.md`，记录七区域结构、共享 Footer、待确认清单与素材缺口；保存桌面/手机截图并核对

## Workflow follow-up

- 验收通过后归档本 change，并同步主规格。
- 正式素材、真实路由、图标文件与 Footer 工具体验另立 change。
