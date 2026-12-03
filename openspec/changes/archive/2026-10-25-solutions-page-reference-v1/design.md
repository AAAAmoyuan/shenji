# Design

## Context

见 `proposal.md` 的 Why。`/solutions/` 目前由 `PlaceholderPage` 渲染；项目已有 Astro 静态输出、ClientRouter、`contentStore` 内容访问层、语义资源注册表、统一占位组件，以及 BASS V2 页面沉淀的图片/链接配置组件和页面级 Footer。参考规范要求七个区域严格排序，未知项全部配置化。

## Goals / Non-Goals

**Goals:**

- 七个区域顺序、左右位置、卡片数量与背景层级贴合参考规范。
- 未知图片、文案、链接、图标全部有配置入口并进入 pending 清单。
- 复用现有导航、设计令牌、Footer 与配置组件，不另起一套视觉系统。
- 桌面、平板、手机不丢内容、不横向溢出。

**Non-Goals:**

- 不实现顶部导航、搜索、语言切换、真实跳转或正式图标/摄影。
- 不添加案例、新闻、统计、表单、弹窗等参考图外模块。
- 不把示意图形解释为科学模型或业务事实。

## Decisions

### 1. 内容配置与访问层

新增 `src/content/solutions-page.ts`，类型加入 `src/lib/content.ts`，通过 `contentStore.getSolutionsPage()` 读取。所有文本使用 `ContentEntry`（`ready` 对应 confirmed、`pending` 对应待确认）；图片/链接复用现有 `SeriesPageAsset` / `SeriesPageLink` 语义。

- 配置导出 `solutionsEntries` 并并入 `allEntries`，使 `npm run pending` 覆盖文案、链接与待确认说明。
- 构建期校验：原理步骤 = 3、优势 = 4、应用卡 = 4、产品系列 = 3、工程步骤 = 5；数量不符直接抛错。
- 图片走资源 key；图标暂用配置项 + 占位组件，不新增虚假图标资源。

### 2. 通用组件与共享 Footer

- 将 BASS V2 的 `ConfigImage`、`ConfigLink`、`PendingTag`、`helpers` 迁移到 `src/components/config/`，由 BASS 与解决方案页共用。
- 将 `products-v2/SeriesFooter` 迁移为 `src/components/site/PageFooter.astro`，接受 `SeriesFooterConfig`；BASS 与解决方案页共用同一份 `src/content/site-footer.ts` 配置，避免两套 Footer 漂移。
- Footer 配置 key 改为 `site.footer.*`，两页 pending 清单共用；本页只通过配置读取，不写死品牌/导航。

### 3. 各区块布局

- **Hero**：全宽深色背景 + 左侧 scrim，左侧文本区依次为眉题、`h1`、副标题、描述、短蓝线；无 CTA；背景 cover，主体偏右。
- **产品原理**：浅色；桌面左 30% 介绍、右 70% 三卡；卡片用 `1fr auto 1fr auto 1fr` 网格，箭头为装饰；手机纵向堆叠，箭头旋转 90°。
- **材料优势**：浅蓝灰；桌面左边缘薄片图（约 15%）、中间介绍、右侧 4 项优势；宽屏 3 段网格，优势内部 4 列；平板优势 2×2；手机纵向。
- **应用场景**：浅色；左侧介绍 + 右侧 4 卡同行；平板 2×2；手机 2 列或 1 列。
- **产品系列**：浅蓝灰；左侧介绍 + 右侧 3 张宽卡；卡片图片上叠加底部深色渐变与文字；平板仍 3 列或 2+1，手机纵向。
- **工程支持**：深色背景 + 右上球体安全区；左侧介绍与描边按钮，右侧 5 步横排，箭头连接；平板/手机纵向，箭头可转向下。
- **Footer**：复用 `PageFooter`，与 `/products/` 一致。

### 4. 图片与图标占位策略

- Hero：复用 `hero-porous.webp` 作为 CGI 开发预览（pending，标记非最终）。
- 原理 1：复用 `acoustic-porous.webp` 预览；原理 2（分子节点）与 3（扬声器结构）无素材，使用 4:3 占位。
- 材料优势左图：必须是薄片纹理，当前无素材，使用竖向/通栏薄片占位，禁止使用球形图。
- 应用场景 4 图：16:10 占位，保留圆角与间距。
- 产品系列：C-BASS 用 `acoustic-porous` 预览、V-BASS 用 `hero-porous-2` 预览、T-BASS 薄片占位。
- 工程支持背景：复用 `hero-porous-3` 预览并加 scrim。
- Footer 背景：共享 Footer 配置中的占位。
- 图标：`IconSlot` 组件渲染六边形/盾形底形 + 虚线占位，保持尺寸与蓝色/浅蓝底形；图标资源 key 为 pending 配置，不绘制未经确认的业务图形。

### 5. 链接与交互

- 「了解更多」「了解详情」「联系我们」、应用卡片、产品系列卡片：未确认时 `href: null`，用 `ConfigLink` 的 disabled/decorative 分支渲染，显示「待确认」或不提供点击。
- 卡片本身不使用 `<a>`；不设置 `href="#"`，不产生虚假跳转。
- 原理与工程支持箭头为装饰（`aria-hidden`），不绑定行为。
- Footer 搜索、CN/EN、最右图标沿用共享 Footer 的禁用控件。

### 6. 响应式

复用现有断点令牌（30/48/64/90em）。桌面横排、平板减少间距并按语义分组、手机纵向堆叠；所有卡片、步骤与 Footer 入口在任意断点均保留。图片容器固定比例，占位与正式图共用宽高比，避免 CLS。

### 7. 验收

新增 `scripts/verify-solutions-page.mjs` 与 `verify:solutions`：七区域顺序、Hero 文案、3/4/4/3/5 数量与顺序、深/浅背景、Footer 唯一性、pending 标记、无横向溢出（390/768/1440）、无控制台错误、无 JS 全内容。同步更新 `verify-navigation.mjs` 中 `/solutions/` 的断言（当前只检查 h1），确保导航验收不依赖占位页。

## Risks / Trade-offs

- **参考图主要展示桌面端** → 手机布局按规范语义重排，不声称来自截图；用 390/768/1440 截图人工核对。
- **大量素材缺失导致占位密集** → Hero 与部分材料/背景复用 CGI 撑住视觉；占位保持显眼且标注资源 key；不伪造正式素材。
- **共享 Footer 重构影响 BASS 页** → 仅迁移组件/配置，不改视觉与行为；重跑 `verify:bass`、`verify:nav` 与响应式审计。
- **图标语义未知** → 只保留底形与占位，不绘制波形/立方体/齿轮等可能误导的图形；正式图标后补。
- **链接全部未确认导致页面“不可点”** → 这是规范要求；入口保留位置与样式，配置 `href` 后即可启用。

## Migration Plan

1. 迁移通用配置组件与共享 Footer，更新 BASS 页引用，跑 BASS 验收确保无回归。
2. 建立解决方案配置、类型与资源 key，先以占位渲染七区域。
3. 逐区实现并接入配置，删除旧解决方案占位版块。
4. 新增解决方案验收脚本，跑构建、导航、BASS、响应式审计与截图。
5. 回滚：恢复 `src/pages/solutions.astro` 占位实现与旧页面记录；共享组件迁移可保留（向后兼容）。

## Open Questions

- Hero、原理图、材料优势大图、应用图、产品系列图、工程支持背景与 Footer 背景的正式素材何时交付（替换资源 key 即可）。
- 「了解更多」「了解详情」「联系我们」、应用卡片与产品系列卡片的真实目标路由。
- 四个优势图标与五个工程步骤图标的正式 SVG 及其业务语义。
- Footer 搜索、CN/EN 与最右图标的确切交互；完整版权文案。
