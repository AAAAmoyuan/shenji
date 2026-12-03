# Tasks

## 1. 统一配置与组件

- [x] 1.1 将 `src/content/site-footer.ts` 调整为六个页面共用的 Footer 配置：导航改为 5 项（去掉首页）、新增品牌口号、3 项政策链接与 3 个待确认辅助图标；品牌/版权继续使用深圳生玑科技有限公司 / shengji / © 2026
- [x] 1.2 将 `src/components/site/PageFooter.astro` 重构并重命名为 `GlobalFooter.astro`：品牌 Logo 链接首页、品牌口号、5 项导航 + 竖线分隔 + 当前项下划线、搜索 + CN/EN、水平分隔线、版权、3 项政策链接、3 个待确认辅助图标；保留 `.series-footer` 类名与 44px 触控目标
- [x] 1.3 在 `src/lib/content.ts` 增加 `GlobalFooterConfig` 类型别名并保持 `SeriesFooterConfig` 兼容；检查默认 `Footer.astro`、`SiteLayout` 与路由表不被连带修改

## 2. 六页接入

- [x] 2.1 将 `/products/`、`/solutions/`、`/insights/`、`/about/`、`/contact/` 的 `PageFooter` 导入与渲染替换为 `GlobalFooter`，继续使用共享 `siteFooterConfig`
- [x] 2.2 将首页从 `SiteLayout` 改为 `BaseLayout footerMode="flush"` + `Nav` + `HomeShell` + `GlobalFooter`；验证首页主体内容不变、只有一份 Footer
- [x] 2.3 清理 `src/content/insights-page.ts` 的页面级 tagline / policyLinks / socialLinks 与 `insightsFooterConfig` 拼接，统一改用 `siteFooterConfig`；验证 pending 分组迁移后无重复 key
- [x] 2.4 验证六个页面每页只渲染一份 Footer；`/technology/`、`/capabilities/`、法律页、`/en/`、404 与产品详情仍使用默认 Footer，页面主体未被修改

## 3. 验收与文档

- [x] 3.1 新增 `scripts/verify-global-footer.mjs` 与 `verify:footer`：六页单 Footer / flush / 品牌链接 / 口号 / 5 项导航顺序 / 首页不高亮 / 五个内容页高亮 / 搜索与语言禁用 / 分隔线 / 版权 / 3 项政策链接 / 3 个辅助图标 / 无空链接 / 390/768/1440 无溢出 / 无控制台错误 / 无 JS 结构完整
- [x] 3.2 更新 `scripts/verify-bass-page.mjs`、`verify-solutions-page.mjs`、`verify-about-page.mjs`、`verify-contact-page.mjs`、`verify-insights-page.mjs` 的 Footer 断言：导航 5 项、搜索 1 个禁用、语言 2 个、辅助图标 3 个、insights 新口号；更新 `audit-responsive.mjs` 的 Footer 链接期望（六页 5、默认页 8）
- [x] 3.3 运行 `npm run check`、生产构建（含链接校验）、`verify:footer`、`verify:nav`、五个页面专项验收与 11 视口三引擎审计；保存桌面/手机截图
- [x] 3.4 更新 `README.md`、`docs/项目现状与交付说明.md`、`docs/开发决策与问题记录.md`、`docs/responsive-test-matrix.md`、memory 与 `.learnings`，记录六页统一 Footer、5 项导航、政策/工具配置与仍使用默认 Footer 的页面

## Workflow follow-up

- 验收通过后归档本 change，并同步主规格。
- 其余页面是否迁移 GlobalFooter、正式 Logo/社交平台/搜索与语言实现，另立 change。
