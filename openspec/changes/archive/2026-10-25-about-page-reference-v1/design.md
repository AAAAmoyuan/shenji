# Design

## Context

见 `proposal.md` 的 Why。`/about/` 当前由 `PlaceholderPage` 渲染；项目已有 Astro 静态输出、ClientRouter、`contentStore` 内容访问层、语义资源注册表、统一占位组件、图片/链接配置组件，以及 BASS V2 与解决方案页沉淀的深色页面级 Footer。参考规范要求六个主体区域严格排序，未知项全部配置化。

## Goals / Non-Goals

**Goals:**

- 六个主体区域的顺序、左右位置、数量与背景层级贴合参考规范。
- 未知图片、文案、团队身份、支持单位、链接全部有配置入口并进入 pending 清单。
- 复用现有导航、设计令牌、页面级 Footer 与配置组件，不另起视觉系统。
- 桌面、平板、手机不丢内容、不横向溢出。

**Non-Goals:**

- 不实现顶部导航、搜索、语言切换、真实人物/单位/设备资料或正式摄影。
- 不添加参考图之外的 Logo 墙、证书墙、统计、新闻、表单或联系方式区块。
- 不把低清截图小字当作确定事实，不猜测团队详情或设备用途。

## Decisions

### 1. 内容配置与访问层

新增 `src/content/about-page.ts`，类型加入 `src/lib/content.ts`，通过 `contentStore.getAboutPage()` 读取；`aboutEntries` 并入 `allEntries`，使 `npm run pending` 覆盖文案与链接。

- 标题、编号、年份、表头与按钮文案等可确认内容使用 `ready`；介绍、团队身份、支持单位、图片说明、链接一律 `pending`。
- 构建期校验：时间线 = 6、团队卡 = 4、支持表行 = 3、设备图 = 8；数量不符直接抛错。
- 图片走 `about.*` 资源 key；不新增虚假图片文件。

### 2. 组件拆分

- `AboutHero`：全宽深色 Hero；企业建筑背景缺失时使用深蓝黑中性渐变 + 右侧材料光晕，不使用 CGI 建筑或球形图冒充建筑；右下角保留待确认标记。
- `SectionHeading`：编号、中文标题、英文副标签的统一结构，输出 `h2`。
- `DevelopmentHistory`：左文右图；左栏标题、介绍、6 节点时间线；右栏图片与底部两行说明叠层。右侧复用 `acoustic-porous.webp` 作 CGI 开发预览并标注非最终素材。
- `CompanyProfile`：左文右图；左侧标题、介绍与「了解更多」按钮，右侧前台图片占位。
- `CoreTeam`：恰好 4 张卡片；图片、姓名、职位、简介、装饰箭头；链接未确认时卡片为静态。
- `SupportAndEquipment`：同一区块内左右两栏；左栏三列三行表格，右栏 4×2 图片网格；各自带按钮。
- `AboutAction`：统一深色矩形按钮；`behavior === 'link'` 时输出 `<a>`，否则输出带 `aria-disabled` 的 `<span>` 与 `PendingTag`，避免假跳转。
- `AboutText`：`ready` 输出正文，`pending` 输出紧凑占位块，保持行高与段落位置。

### 3. 布局与视觉

- Hero、主体、Footer 的深浅关系与参考图一致；主体背景使用现有浅色令牌，`01` 区块用浅蓝灰 `--color-series-cool-bg` 做轻微分区，其余保持浅色。
- `01`、`02` 桌面双栏约 1.1 : 0.9；`03` 四列；`04` / `05` 两栏等宽；设备网格严格 4×2。
- 图片容器使用固定宽高比与圆角：历史图约 4:3、前台约 3:2、团队图约 4:3、设备图约 4:3；占位与正式图共用比例，避免 CLS。
- 不加重阴影、渐变按钮、浮动按钮或参考图外装饰；箭头只出现在按钮与团队卡片。

### 4. 占位与待确认策略

- 15 个 `about.*` 图片 key：历史图使用 CGI 预览（ready，标注非最终），其余 14 个 pending。
- Hero 背景不注册图片 key 的伪路径；以 `about.hero.background` pending 资源 + 中性背景呈现。
- 团队姓名、职位、简介、支持单位、支持类型、介绍文案、图片说明与按钮目标全部逐项配置。
- 未确认链接 `href: null`、`behavior: 'disabled'`；不输出 `href="#"`，不创建详情路由。
- 所有 pending 项按 `关于我们` 页面分组进入 `npm run pending`。

### 5. Footer 与品牌口径

- `/about/` 使用 `BaseLayout footerMode="flush"` + `PageFooter` + 共享 `siteFooterConfig`，与 `/products/`、`/solutions/` 一致；仅一个 Footer。
- 品牌、英文名与版权使用项目权威信息「深圳生玑科技有限公司 / shengji / © 2026」；参考图中的「深圳生机科技有限公司」视为截图识别差异，不采用。
- 搜索、CN / EN、最右图标沿用共享 Footer 的禁用控件。

### 6. 响应式

复用 30 / 48 / 64 / 90em 断点。桌面保持双栏、四列团队、底部双栏与设备 4×2；平板团队两列、`04` / `05` 上下排列、`01` / `02` 可收缩；手机全部纵向堆叠，设备网格两列，任何断点都不隐藏年份、卡片、表格行或设备图。

### 7. 验收

新增 `scripts/verify-about-page.mjs` 与 `verify:about`：区块顺序、Hero 文案、6 年份、4 团队卡、3 行表格、8 设备图、按钮/卡片不可跳转、单 Footer、pending 标记、390/768/1440 无横向溢出、无控制台错误、无 JS 全内容。同步更新 `verify-navigation.mjs` 的 `/about/` 断言与响应式审计的页面清单。

## Risks / Trade-offs

- **Hero 无企业建筑素材** → 使用中性深色背景 + 光晕，保持文字与裁切位置；不用其它场景图冒充。正式图到位后只替换资源。
- **大量人物/设备占位导致图示密集** → 保持统一比例、紧凑占位与稳定布局；不使用随机图库或 AI 人物。
- **团队箭头可能被误解为可点击** → 未配置链接时箭头为 `aria-hidden` 装饰，卡片无 `href`。
- **共享 Footer 变更影响其它页面** → 本 change 只复用不改组件；回归运行 `verify:bass` / `verify:solutions` / `verify:nav`。
- **截图小字不确定** → 所有低清文案保留 pending；确认后只改内容层。

## Migration Plan

1. 建立 About 内容配置、类型、资源 key 与 store getter。
2. 实现各区块组件并替换 `/about/` 占位页。
3. 接入 pending 清单与共享 Footer。
4. 新增 `verify:about`，更新导航/审计脚本，跑构建、回归与截图。
5. 回滚：恢复 `src/pages/about.astro` 的 `PlaceholderPage` 实现并移除 About 配置；资源 key 与组件可保留。

## Open Questions

- 正式企业建筑 Hero、办公前台、4 张团队照片、8 张设备照片的素材交付时间（替换资源 key 即可）。
- 4 位团队成员的姓名、职位、简介与详情路由。
- 3 家支持单位的名称、支持类型与「了解更多」目标。
- 公司介绍、发展历程六个节点与图注的正式文案；设备投入介绍与「了解详情」目标。
