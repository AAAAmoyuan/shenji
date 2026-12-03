# Design

## Context

见 `proposal.md` 的 Why。当前首页与其余 `SiteLayout` 页面使用默认 `Footer`（8 项路由 + 联系信息），五个内容页使用 `PageFooter`（6 项 + 可选政策/社交扩展）。用户要求六个页面统一 Footer，且只修改六个页面。项目已有深色页面级 Footer、`site-footer.ts` 单一配置与共享样式类，应重构复用，而不是新建第三套实现。

## Goals / Non-Goals

**Goals:**

- 六个页面共用同一份 `GlobalFooter`，结构与视觉一致。
- 品牌区、5 项导航、搜索/语言、分隔线、版权、政策链接、辅助图标一次配置、六页生效。
- 当前页高亮准确，首页不强制高亮。
- 未确认功能与平台安全降级，不伪造链接或图标语义。
- 只改 Footer，不改六个页面的主体、Hero、卡片与交互。

**Non-Goals:**

- 不修改顶部导航、路由表、sitemap 或页面主体。
- 不修改六个页面之外的 Footer（技术与研发、能力与验证、法律页、`/en/`、404、产品详情）。
- 不实现搜索、语言切换或真实社交平台。
- 不使用参考图的 `PolyMole` 品牌或 `© 2024`。

## Decisions

### 1. 组件复用与命名

- 将 `src/components/site/PageFooter.astro` 重命名为 `GlobalFooter.astro`，保留现有 `.series-footer` 样式类，避免破坏已有验收选择器。
- 不复制六份代码；五个内容页与首页都引入同一组件。
- `SeriesFooterConfig` 继续使用；新增 `GlobalFooterConfig` 类型别名，供新代码语义化引用。

### 2. 六个页面的接入

- `/products/`、`/solutions/`、`/insights/`、`/about/`、`/contact/`：把 `PageFooter` 导入与渲染改为 `GlobalFooter`，继续传入 `config.footer`（即 `siteFooterConfig`）。
- 首页：从 `SiteLayout` 改为 `BaseLayout footerMode="flush"` + `Nav` + `HomeShell` + `GlobalFooter`；只替换 Footer 接入方式，首页主体不变。
- 每页保留 `footerMode="flush"`，确保只有一份 Footer；默认 Footer 不参与这些页面。
- 其他 `SiteLayout` 页面继续使用默认 `Footer`，符合规范 §1.2 的六页边界。

### 3. 统一配置

`site-footer.ts` 成为六个页面 Footer 的唯一数据源：

- `nav` 改为 5 项：BASS产品、解决方案、新闻与洞察、关于我们、联系我们；移除首页项。
- 新增 `tagline`：`专注声学性能与创新，赋能美好生活`（参考规范；待确认）。
- 新增 `policyLinks`：隐私政策 `/legal/privacy/`、使用条款 `/legal/terms/`、网站地图 `/sitemap.xml`。
- 将 insights 页面级 `socialLinks`（3 个待确认辅助图标）移入全站 Footer 配置。
- 品牌、版权继续使用项目权威信息：深圳生玑科技有限公司 / shengji / © 2026。
- `insights-page.ts` 删除本地 `tagline` / `policyLinks` / `socialLinks` 与 `insightsFooterConfig` 拼接，直接使用 `siteFooterConfig`。

### 4. 组件结构

- 第一行：
  - `FooterBrand`：Logo 占位 + 深圳生玑科技有限公司 + shengji，整体为 `<a href="/">`；下方品牌口号；Logo pending 标记。
  - `FooterNavigation`：5 个真实链接；项间细竖线；当前项 `aria-current="page"` + 短蓝下划线；首页不强制高亮。
  - `FooterUtilities`：搜索按钮（禁用 + pending）、CN / EN（禁用 span + pending 说明）。
- 分隔线：第二行顶部 `border-top`。
- 第二行：
  - 版权（左）。
  - 政策链接（中右，3 项真实路由）。
  - 辅助图标（右，3 个禁用圆形按钮，accessible label 为「辅助图标 N（待确认）」）。
- 移除第一行原有的“最右图标”按钮；`utilities.rightIcon` 配置保留但不再渲染（作为后续辅助图标配置入口），不新增假链接。

### 5. 视觉与响应式

- 继续使用深蓝黑背景、材料背景占位与 scrim；文字使用现有低对比度浅灰蓝 token。
- 桌面：第一行 3 栏（品牌 / 导航 / 工具），第二行 flex 三段。
- 平板：缩小间距，第二行允许换行。
- 手机：品牌 → 导航 → 工具 → 分隔线 → 版权 → 政策 → 辅助图标；导航可换行，隐藏竖线分隔，页面无横向溢出。
- 当前项下划线使用伪元素，不影响布局；所有交互目标保持 ≥44px。

### 6. 无障碍

- 品牌链接 `aria-label="返回首页"`。
- 当前导航项 `aria-current="page"` + 下划线，不只依赖颜色。
- 搜索、语言、辅助图标都有可读名称或 `aria-disabled` 说明；装饰图标 `aria-hidden`。
- 政策链接为真实 `<a>`，键盘可聚焦。

### 7. 验收

- 新增 `verify:footer`，遍历六个页面检查：单 Footer、flush、品牌链接、tagline、5 项导航与顺序、首页不高亮、五个内容页高亮、搜索/语言禁用、分隔线、版权、3 项政策链接、3 个辅助图标、无空链接、390/768/1440 无横向溢出、无控制台错误、无 JS 结构完整。
- 更新五个页面专项脚本的 Footer 断言：导航 5 项、搜索 1 个禁用、语言 2 个、辅助图标 3 个、insights tagline 新文案。
- 更新 `audit-responsive.mjs`：六个页面的 Footer 链接期望从 6 改为 5；首页从 8 改为 5；其余默认 Footer 页面仍 8。
- 运行三引擎 11 视口审计。

## Risks / Trade-offs

- **站内仍有两种 Footer** → 规范只允许改六个页面；其他页面保持默认 Footer，后续可另立 change 统一。
- **首页 Footer 从浅色联系信息块变深色 GlobalFooter** → 只影响 Footer，主体不变；审计与截图确认。
- **Footer 导航从 6 项变 5 项** → 移除首页项，用 Logo 回首页；所有验收计数同步修改。
- **搜索/语言/社交未实现** → 禁用 + pending，避免假功能。
- **品牌口号与旧 insights 文案不同** → 统一采用新规范文案并标记待确认；旧页面级 tagline 删除。
- **`.series-footer` 类名保留** → 组件改名但样式类不变，降低回归风险。

## Migration Plan

1. 重命名组件并调整结构；把 tagline / policyLinks / socialLinks 迁入 `site-footer.ts`。
2. 六个页面接入 GlobalFooter；首页切换到 BaseLayout。
3. 更新 insights 配置、页面专项脚本、审计与新增 `verify:footer`。
4. 运行 check/build/verify/audit，截图；回滚可恢复 PageFooter 与旧配置。

## Open Questions

- 正式 Logo、品牌口号最终文案与版权年份确认。
- 搜索入口的实际调用方式与语言切换机制。
- 3 个辅助图标对应的平台、图标、目标与外部链接策略。
- 是否后续把其他页面也迁移到 GlobalFooter。
