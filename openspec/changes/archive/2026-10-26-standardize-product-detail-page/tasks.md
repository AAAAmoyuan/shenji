# Tasks

## 1. 数据模型与配置

- [x] 1.1 在 `src/lib/content.ts` 或新建类型文件中定义 `ProductDetailConfig` 类型（覆盖规范第 10 节全部字段：slug、category、model、eyebrow、title、subtitle、description[]、heroImage、specifications 六字段、specificationSummary 三摘要项、applications 三卡片、relatedProducts 四卡片、actions 按钮配置）
- [x] 1.2 创建 `src/content/product-details.ts`，为 C1/C2/V1/T1 四个型号各写一份完整 ProductDetailConfig；规格值缺失统一写 "待确认"；Hero 图、应用图、相关产品图使用项目现有 assets key（hero 用 C/V 系列已有 preview，T1 薄片图 pending）；四个产品的 relatedProducts 固定包含 C1/C2/V1/T1 全部四项（不排除自身）；所有待确认内容走 pending 机制
- [x] 1.3 验证新配置文件：`npm run check` 通过、`npm run pending` 能正确导出产品详情页的待确认条目

## 2. 组件实现

- [x] 2.1 创建 `src/components/product-detail/ProductDetailHero.astro`：深色大背景；左侧面包屑（分类可点击 `/products/`，当前型号不可点击）、英文眉题、主标题、副标题、介绍文案（多行数组渲染）、主按钮（滚动到 `#specs`）、次按钮（跳转 `/contact/`）；右侧微球主题图；文案来自 config；样式遵循深海军蓝 + 白字
- [x] 2.2 创建 `src/components/product-detail/ProductDetailSpecs.astro`：浅蓝白色区块；左侧标题（英文眉题 `PRODUCT SPECIFICATIONS` + 中文标题 `产品规格`）+ 简介 + 三个规格摘要项（浅蓝色圆形图标底 + 标题 + 说明，细蓝竖线分隔）；右侧恰好六行两列表格（材料类型/结构特征/适用频段/密度/孔隙结构/测试标准）；参数缺失显示"待确认"；桌面双栏、手机上下
- [x] 2.3 创建 `src/components/product-detail/ProductDetailApplications.astro`：浅蓝白色区块（与规格区同背景色）；标题（英文 `TYPICAL APPLICATIONS` + 中文 `典型应用`）；桌面三张卡片横排；每张卡片：顶部横向应用图、浅色文字区、标题、一句说明、右侧箭头；未配置 url 时卡片不跳转
- [x] 2.4 创建 `src/components/product-detail/ProductDetailRelated.astro`：**深海军蓝**区块（与应用区浅色形成明暗对比）；标题（英文 `RELATED PRODUCT SERIES` + 中文 `相关产品系列`，白色）；桌面四张卡片横排（C1/C2/V1/T1 全部，包括当前产品）；每张卡片：缩略图、型号、说明、右侧箭头；卡片跳转对应产品详情页
- [x] 2.5 创建 `src/components/product-detail/ProductDetailCta.astro`：深色横幅；主标题"为您的声学设计寻找合适材料"、辅助文案"专业团队为您提供定制化的声学材料解决方案。"、描边按钮"联系技术团队 →"跳转 `/contact/`；右侧蓝色材料纹理背景，向左自然暗化
- [x] 2.6 创建 `src/components/product-detail/ProductDetailPage.astro`：页面壳组件，按 Hero → Specs → Applications → Related → CTA → GlobalFooter 顺序组合五个区块组件；接收 `productConfig` 和 `siteFooterConfig` props
- [x] 2.7 验证组件：`npm run check` 通过

## 3. 路由接入与旧文件清理

- [x] 3.1 更新 `src/pages/products/[family]/[grade].astro`：import 改为新 `ProductDetailPage.astro`（product-detail 目录）和新内容读取函数；Props 保持 `detail`（ProductDetailRoute），从中取 grade 再调用新的 `getProductDetailConfig(grade)`
- [x] 3.2 验证路由接入：`npm run check` 通过、`SITE_URL=... npm run build` 通过、四个产品详情页 HTML 生成且无坏链
- [x] 3.3 删除旧文件 `src/components/products/ProductDetailPage.astro` 和 `src/content/bass-product-details.ts`
- [x] 3.4 清理后验证：`npm run check` 通过、`npm run build` 通过、`npm run pending` 条目数合理（旧条目被移除，新产品详情页 pending 条目出现）

## 4. 视觉与交互验收

- [x] 4.1 启动预览服务器，浏览器访问四个产品详情页，确认 Hero → 规格 → 应用 → 相关产品 → CTA → Footer 六区块顺序正确；深色/浅色交替符合规范；规格区桌面双栏、手机上下；应用区三卡、相关产品区四卡；CTA 位置正确；Footer 为 GlobalFooter 且高亮 BASS产品
- [x] 4.2 验证交互：面包屑分类项可跳 `/products/`、主按钮滚动到规格区、次按钮和 CTA 按钮跳 `/contact/`、相关产品卡跳转对应详情页；所有未配置 url 的卡片不执行无效跳转
- [x] 4.3 验证待确认参数：C2/V1/T1 的规格字段缺失处显示"待确认"而非 undefined 或空白
- [x] 4.4 验证响应式：在 320 / 390 / 768 / 1024 / 1440 视口查看，页面无横向溢出、布局按断点正确切换

## 5. 构建与规格校验

- [x] 5.1 `npm run check`：0 错误 / 0 警告 / 0 提示
- [x] 5.2 `SITE_URL=... npm run build`：16 个页面构建成功、0 坏链
- [x] 5.3 `openspec validate --specs`：14 项主规格 + 本次 3 个 delta spec 全部通过
- [x] 5.4 `npm run pending`：导出产品详情页待确认条目，数量合理且不再引用旧配置

## Workflow follow-up

- 浏览器验收后截图（四个产品详情页桌面/手机），更新 `docs/screenshots/`
- 验收通过后归档本 change（`openspec archive standardize-product-detail-page`）
- 归档后运行 `openspec sync --specs` 将 delta spec 合并到主 specs



