# Tasks

## 1. 内容与资源基础

- [x] 1.1 在 `src/content/about-page.ts` 建立 Hero、发展历程、公司介绍、核心团队、支持表格、设备投入与 Footer 配置，并在 `src/lib/content.ts` 增加类型与 `getAboutPage()`；验证构建期 6 / 4 / 3 / 8 数量校验、未知字段抛错、`npm run pending` 能列出「关于我们」条目
- [x] 1.2 在 `src/lib/assets.ts` 注册 15 个 `about.*` 图片 key（历史图 CGI 开发预览，其余 14 个 pending）；验证预览图渲染并标注非最终素材、占位图显示 key 且不破图

## 2. 页面与区块

- [x] 2.1 将 `src/pages/about.astro` 从占位页改为 `BaseLayout footerMode="flush"` + `Nav` + About 页面；验证页面只有一个 `h1`、导航「关于我们」激活、无参考图外模块
- [x] 2.2 实现 `AboutHero`：全宽深色中性背景、`ABOUT US`、`关于我们`、副标题、公司名称，无 CTA；验证桌面/手机文字可读、无伪造建筑图、背景待确认标记可见
- [x] 2.3 实现 `DevelopmentHistory`：左文右图，左侧标题、介绍与恰好 6 个年份（2017 / 2018 / 2019 / 2020 / 2025 / 2026），右侧预览图与两行未确认图注；验证年份顺序、数量与占位稳定
- [x] 2.4 实现 `CompanyProfile` 与 `AboutAction`：左文右图 + 深色「了解更多」按钮；验证 `href: null` 时按钮不可跳转且显示待确认，前台图片占位比例稳定
- [x] 2.5 实现 `CoreTeam`：恰好 4 张人物卡片，含图片、姓名、职位、简介与装饰箭头；验证不虚构身份、卡片不可点击、四列等宽
- [x] 2.6 实现 `SupportAndEquipment`：左栏三列表格（序号 / 单位 / 支持类型，恰好 3 行），右栏恰好 8 张设备图（4×2）；验证 `01`–`03` 序号、按钮不可跳转、设备图不丢失
- [x] 2.7 接入共享 `PageFooter`：页面仅一个深色 Footer，品牌/导航/CN-EN/版权位置正确；验证搜索与最右图标禁用、品牌为深圳生玑科技有限公司 / shengji

## 3. 待确认与响应式

- [x] 3.1 将所有未确认文案、图片、链接接入 pending 清单，未确认链接 `href: null`；验证 `npm run pending` 与页面「待确认」标记一致，无 `href="#"` 或空链接
- [x] 3.2 完成响应式：桌面双栏/四列/底部双栏/设备 4×2，平板团队两列与底部上下排列，手机纵向且设备两列；验证 320–1920 无横向溢出、年份/卡片/表格行/8 张设备图不丢失

## 4. 验收与文档

- [x] 4.1 新增 `scripts/verify-about-page.mjs` 与 `verify:about`：区块顺序、Hero 文案、6 年份、4 团队卡、3 行表格、8 设备图、单 Footer、pending 标记、390/768/1440 无溢出、无控制台错误、无 JS 全内容；验证脚本全部通过
- [x] 4.2 更新 `scripts/verify-navigation.mjs` 与 `scripts/audit-responsive.mjs` 以适配关于我们页；运行 `npm run check`、生产构建（含链接校验）、`verify:about`、`verify:nav`、`verify:bass`、`verify:solutions` 与 11 视口审计
- [x] 4.3 更新 `README.md`、`docs/图片素材需求与尺寸清单.md`、`docs/项目现状与交付说明.md`、`docs/开发决策与问题记录.md`，记录六区域结构、共享 Footer、pending 清单与素材缺口；保存桌面/手机截图并核对文档与实现一致

## Workflow follow-up

- 验收通过后归档本 change，并同步主规格。
- 正式人物/设备/前台/建筑素材、团队详情路由与按钮目标另立 change。
