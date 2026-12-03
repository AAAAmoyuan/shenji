# Tasks

## 1. 内容与资源基础

- [x] 1.1 在 `src/content/insights-page.ts` 建立 Hero、面包屑、分类、精选资讯、最新资讯、专题洞察、CTA 与 Footer 扩展配置，并在 `src/lib/content.ts` 增加类型与 `getInsightsPage()`；验证构建期 4 / 4 / 3 数量校验、精选摘要 2 行、最新摘要 1 行、未知字段抛错
- [x] 1.2 在 `src/lib/assets.ts` 注册 10 个 `insights.*` 图片 key（Hero / 精选 / 专题 1 / CTA 为 CGI 开发预览，最新 4 张与专题 2/3 为 pending）；验证预览图渲染并标注非最终素材、占位图显示 key 且不破图

## 2. 共享 Footer 扩展

- [x] 2.1 在 `src/lib/content.ts` 为 `SeriesFooterConfig` 增加可选 `tagline` / `policyLinks` / `socialLinks`，在 `src/components/site/PageFooter.astro` 按存在性渲染品牌说明、政策链接、待确认社交图标与当前栏目激活态；验证既有页面默认渲染不变、导航仍为 6 项、工具图标仍为 2 个

## 3. 页面与区块

- [x] 3.1 将 `src/pages/insights.astro` 从占位页改为 `BaseLayout footerMode="flush"` + `Nav` + Insights 页面 + 共享 Footer；验证页面只有一个 `h1`、导航「新闻与洞察」激活、无参考图外模块
- [x] 3.2 实现 `InsightsHero`：深色全宽、`NEWS & INSIGHTS`、`新闻与洞察`、两行描述、底部短蓝线、右侧多孔球体预览；验证桌面/手机文字可读且不遮挡导航
- [x] 3.3 实现 `InsightsBreadcrumb`：`首页 › 新闻与洞察`，首页指向 `/`，当前项不可点击；验证小屏可换行、无假层级
- [x] 3.4 实现 `InsightsDiscover` 与 `CategoryFilter`：左侧恰好 4 项分类，默认「全部资讯」选中，右侧精选卡；实现 `aria-pressed` / 选中样式 / 最新资讯卡片筛选 / live region 播报 / 无 JS 全量可见；验证按钮键盘可用、无匹配时显示空状态、不创建分类路由
- [x] 3.5 实现 `FeaturedArticleCard`：左图右文、标签/标题/两行摘要/日期/阅读入口；蓝色圆点为装饰；验证日期左下、阅读入口右下、未确认链接禁用 + 待确认
- [x] 3.6 实现 `LatestNews`：标题行 + `查看更多资讯` 待确认入口 + 恰好 4 张卡（顺序固定，桌面四列）；验证图片统一高度、标签/标题/摘要/日期/阅读入口完整、企业动态卡使用「生玑科技」
- [x] 3.7 实现 `FeaturedTopics`：标题行 + `查看全部专题` 待确认入口 + 恰好 3 张宽幅背景卡（材料技术 / 应用场景 / 行业趋势）；验证底部遮罩、白字、右下箭头、未确认链接不伪装
- [x] 3.8 实现 `InsightsCta`：深色全宽横幅，左标题/说明/「联系我们」按钮、右多孔球体；验证按钮真实链接 `/contact/`、与 Footer 直接衔接、无第二按钮或表单
- [x] 3.9 接入 Insights Footer 扩展：品牌说明、当前栏目下划线、隐私政策 / 使用条款 / 网站地图真实链接、3 个待确认社交图标；验证页面仅一个 Footer、品牌/版权为深圳生玑科技有限公司 / shengji / © 2026

## 4. 待确认与响应式

- [x] 4.1 将所有未确认文章链接、图片、分类行为、更多入口、社交链接与图标接入 pending 清单，未确认链接 `href: null`；验证 `npm run pending` 与页面「待确认」标记一致，无 `href="#"`、`PolyMole`、`生机科技` 或 `© 2024`
- [x] 4.2 完成响应式：桌面分类+精选并排、最新四列、专题三列；平板精选可上下、最新两列、专题两列；手机纵向、最新单列、专题单列；验证 320–1920 无横向溢出、所有分类/卡片不丢失

## 5. 验收与文档

- [x] 5.1 新增 `scripts/verify-insights-page.mjs` 与 `verify:insights`：区块顺序、Hero 文案、面包屑、4 分类、默认选中、筛选结果、精选卡、4 最新卡、3 专题卡、CTA、单 Footer、政策链接、社交图标、pending 标记、390/768/1440 无溢出、无控制台错误、无 JS 全内容；验证脚本全部通过
- [x] 5.2 更新 `scripts/verify-navigation.mjs` 与 `scripts/audit-responsive.mjs` 以适配新闻与洞察页；运行 `npm run check`、生产构建（含链接校验）、`verify:insights`、`verify:nav`、`verify:contact`、`verify:about`、`verify:bass`、`verify:solutions` 与 11 视口审计
- [x] 5.3 更新 `README.md`、`docs/图片素材需求与尺寸清单.md`、`docs/项目现状与交付说明.md`、`docs/开发决策与问题记录.md`、`docs/responsive-test-matrix.md`，记录七区域结构、分类筛选、Footer 扩展、pending 清单与素材缺口；保存桌面/手机截图并核对文档与实现一致

## Workflow follow-up

- 验收通过后归档本 change，并同步主规格。
- 文章详情 / CMS、分类路由、正式文章图片与社交链接另立 change。
