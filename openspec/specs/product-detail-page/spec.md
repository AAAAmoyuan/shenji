# product-detail-page Specification

## Purpose

定义四个声学微球型号（C1/C2/V1/T1）的通用产品详情页行为契约：统一的 6 区块页面结构、可配置的数据模型、待确认参数处理、响应式布局与交互。产品差异全部通过配置数据控制，组件不写死任何产品特定内容。

## Requirements

### Requirement: Product detail pages use six-section structure

产品详情页 MUST 严格按以下顺序渲染 6 个区块：01 产品详情 Hero 首屏 → 02 产品规格区 → 03 典型应用区 → 04 相关产品系列区 → 05 产品咨询 CTA 区 → 06 全站 Footer。区块顺序不得调整；不得新增规范排除的核心价值区、工作原理区、评价、FAQ 等区块。

#### Scenario: Section order on product detail page
- **WHEN** 访问任一产品详情页（`/products/acoustic-microspheres/c1/`、`/c2/`、`/v1/`、`/t1/`）
- **THEN** 页面按 Hero → 规格 → 应用 → 相关产品 → CTA → Footer 顺序渲染
- **THEN** 区块之间无额外插入

#### Scenario: No excluded sections
- **WHEN** 检查产品详情页 DOM
- **THEN** 不包含"核心价值""工作原理""评价""FAQ""下载中心""产品对比"等区块

### Requirement: Hero displays breadcrumb, eyebrow, title, subtitle, description, two buttons, and right-side image

Hero MUST 为深色横向大背景；左侧 MUST 按顺序渲染：面包屑（分类可点击、当前型号不可点击）→ 英文分类眉题（如 `ACOUSTIC MATERIALS · C1`）→ 产品主标题 → 产品副标题 → 产品介绍文案 → 主操作按钮（亮蓝实心"查看技术参数 →"）→ 次操作按钮（描边"咨询产品方案 →"）；右侧 MUST 渲染多孔微球主题背景图。文案和图片 MUST 来自产品配置，组件内不写死。

#### Scenario: Hero elements render in order
- **WHEN** 访问 C1 产品详情页
- **THEN** Hero 从左上到右下依次显示面包屑、英文眉题、主标题"C1 声学功能微球"、副标题、介绍文案、两个按钮
- **THEN** 右侧显示微球主题图片

#### Scenario: Breadcrumb navigation
- **WHEN** 点击面包屑中的"BASS产品"
- **THEN** 进入 `/products/`

#### Scenario: Primary button scrolls to specs
- **WHEN** 点击"查看技术参数"
- **THEN** 滚动到本页产品规格区

#### Scenario: Secondary button links to contact
- **WHEN** 点击"咨询产品方案"
- **THEN** 进入 `/contact/`

#### Scenario: Hero text not obscured by image
- **WHEN** 比较 Hero 左侧文字与右侧背景图
- **THEN** 标题与按钮未被图片覆盖
- **THEN** 文字区域有足够的蒙层保证可读性

### Requirement: Specs section uses left-right two-column layout with three summary items and expandable specs table

产品规格区 MUST 为浅蓝白色区块；桌面端 MUST 采用左右双栏布局：左侧渲染区块标题（英文眉题 `PRODUCT SPECIFICATIONS` + 中文标题 `产品规格`）+ 产品简介 + **恰好三个规格摘要项**（每项由浅蓝色圆形图标底 + 标题 + 说明组成，项目之间以细浅蓝竖线分隔）；右侧渲染**规格表格**（两列：参数名称 / 参数值，使用细浅蓝分隔线）。表格默认可折叠：默认显示前 5 行核心参数，其余行通过右下角 toggle 按钮展开。参数缺失时 MUST 显示"待确认"，不得显示 undefined、null 或空白。

#### Scenario: Specs section layout
- **WHEN** 访问任一产品详情页并查看规格区
- **THEN** 左侧有标题、简介和 3 个摘要项
- **THEN** 右侧有 6 行规格表格
- **THEN** 左侧与右侧顶部对齐

#### Scenario: Summary items are exactly three
- **WHEN** 检查规格摘要项
- **THEN** 恰好三项：材料类型、适用频段、测试标准
- **THEN** 每项有图标、标题、说明

#### Scenario: Specs table default shows 5 rows
- **WHEN** 检查规格表格
- **THEN** 默认只显示前 5 行（产品特性、ΔF0、堆密度、含水率、Si-Al 比）
- **THEN** HTML 完整渲染所有行以保持可访问性，折叠由 CSS 控制

#### Scenario: Missing param shows pending text
- **WHEN** 某参数值未在产品配置中提供
- **THEN** 该行参数值显示"待确认"
- **THEN** 不出现 undefined 或空白

### Requirement: Specs table expand/collapse toggle button

表格卡片右下角 MUST 有 toggle 按钮：3 横线 SVG icon + 文字标签（"展开全部" / "收起全部"，由 CSS ::before 伪元素提供），支持键盘点击（Enter / Space），MUST 有 `aria-expanded` 状态与 `aria-label`。

#### Scenario: Expand action
- **WHEN** 点击 toggle 按钮（默认 collapsed）
- **THEN** tbody `aria-expanded` 变为 `true`
- **THEN** 所有行可见
- **THEN** 按钮文字变为"收起全部"
- **THEN** SVG icon 旋转 180°

#### Scenario: Collapse action
- **WHEN** 再次点击 toggle（已 expanded）
- **THEN** tbody `aria-expanded` 变回 `false`
- **THEN** 恢复 5 行可见
- **THEN** 按钮文字回到"展开全部"
- **THEN** SVG icon 复位

#### Scenario: ≤ 5 rows → button hidden
- **WHEN** 规格表总行数 ≤ 5
- **THEN** 按钮自动隐藏
- **AND** tbody 默认 `aria-expanded="true"` 确保所有行可见

#### Scenario: SPA navigation resets toggle state
- **WHEN** 通过 Astro View Transitions SPA 从一个产品页跳到另一个
- **THEN** 新页面的 toggle 初始化到默认 collapsed 状态（5 行）
- **THEN** 不保留上一页的 expanded 状态

### Requirement: Applications section shows exactly three cards

典型应用区 MUST 为浅蓝白色区块，紧接规格区之后；桌面端 MUST 横向排列**恰好三张**应用卡片（C1 固定为智能手机 / 智能穿戴 / AI眼镜）；每张卡片 MUST 包含：顶部横向应用图片、下方浅色文字区、应用名称、一句简短说明、右侧向右箭头。卡片样式：浅色背景、图片顶边轻微圆角、卡片外框淡蓝细线、整体圆角较小、无厚重阴影。

#### Scenario: Exactly three application cards
- **WHEN** 查看典型应用区
- **THEN** 恰好三张卡片横向排列
- **THEN** 每张有图片、标题、说明和箭头

#### Scenario: Cards are clickable
- **WHEN** 应用卡片配置了 `applicationUrl`
- **THEN** 整张卡片可点击并跳转
- **WHEN** 未配置 `applicationUrl`
- **THEN** 卡片保持视觉样式但不执行跳转

### Requirement: Related products section shows exactly four cards including current product

相关产品系列区 MUST 为**深海军蓝**区块（与应用区浅色形成明暗对比）；桌面端 MUST 横向排列**恰好四张**产品卡片：C1、C2、V1、T1，包括当前产品（不排除自身）；每张卡片 MUST 包含：产品缩略图、型号、产品简短名称/说明、右侧向右箭头。卡片样式：深蓝色透明底、浅蓝色细边框、浅色文字、高度一致。

#### Scenario: Exactly four related product cards
- **WHEN** 查看相关产品系列区
- **THEN** 恰好四张卡片：C1、C2、V1、T1
- **THEN** 当前产品自身也包含在内（不排除）

#### Scenario: Cards link to detail pages
- **WHEN** 点击任一相关产品卡片
- **THEN** 跳转到对应产品详情页（如 C2 → `/products/acoustic-microspheres/c2/`）

#### Scenario: Related products section has dark background
- **WHEN** 与上方典型应用区对比
- **THEN** 相关产品系列区为深海军蓝背景
- **THEN** 典型应用区为浅蓝白色背景

### Requirement: CTA section has title, description, button, and blue texture background

产品咨询 CTA 区 MUST 为相关产品系列区下方、Footer 上方的横向深色横幅；左侧 MUST 渲染主标题"为您的声学设计寻找合适材料"、辅助文案"专业团队为您提供定制化的声学材料解决方案。"、描边按钮"联系技术团队 →"；背景 MUST 使用蓝色声学材料纹理，纹理集中在右侧并向左自然暗化；按钮 MUST 跳转到 `/contact/`。

#### Scenario: CTA elements
- **WHEN** 查看 CTA 区
- **THEN** 标题、辅助文案和按钮位于左侧
- **THEN** 右侧有蓝色材料纹理背景
- **THEN** 按钮为深色透明底 + 浅色细边框

#### Scenario: CTA button behavior
- **WHEN** 点击"联系技术团队"
- **THEN** 进入 `/contact/`

### Requirement: Product detail pages use GlobalFooter

所有四个产品详情页 MUST 复用全站 `GlobalFooter`，与首页、Bass产品系列页、解决方案页、关于我们页、新闻与洞察页、联系我们页使用同一份 Footer 实现；MUST NOT 使用默认 Footer；MUST NOT 为 C1、C2、V1、T1 创建不同的 Footer 结构。当前栏目高亮 MUST 为 Bass产品（`aria-current="page"`）。

#### Scenario: Product detail pages use GlobalFooter
- **WHEN** 访问任一产品详情页
- **THEN** Footer 为 GlobalFooter 样式（深蓝黑背景、两行结构、5 项导航、版权、政策链接、辅助图标）
- **THEN** 品牌为项目权威信息"深圳生玑科技有限公司 / shengji"

#### Scenario: Footer navigation highlights Bass products
- **WHEN** 访问任一产品详情页
- **THEN** GlobalFooter 的"BASS产品"项显示当前栏目高亮

### Requirement: Product detail configuration model

产品详情页的全部差异化内容 MUST 通过数据配置提供，每个产品 MUST 使用独立配置，配置字段 MUST 覆盖规范第 10 节定义的结构：`slug`、`category`、`model`、`eyebrow`、`title`、`subtitle`、`description[]`、`heroImage`、`specifications`（materialType/structureFeature/frequencyRange/density/poreStructure/testStandard）、`specificationSummary[]`（每项 icon/title/description）、`applications[]`（每项 title/description/image/url）、`relatedProducts[]`（每项 model/description/image/url）、`actions`（techSpecsAction/consultationUrl）。组件 MUST NOT 写死任何产品特定文案、图片或规格值。

#### Scenario: Product differences come from config
- **WHEN** 分别访问 C1 和 C2 产品详情页
- **THEN** Hero 标题、副标题、规格表、应用卡片、相关产品说明均来自各自配置
- **THEN** 不出现 C1 文案被复制到 C2 的情况

#### Scenario: Missing param falls back to "待确认"
- **WHEN** 某产品配置缺少某个规格字段值
- **THEN** 该字段在规格表中显示"待确认"
- **THEN** 不显示 undefined、null 或空白

#### Scenario: Missing image shows placeholder
- **WHEN** 某个产品图片资源未配置
- **THEN** 显示项目统一的图片占位
- **THEN** 不使用无关图片冒充

#### Scenario: No fake routing for missing product pages
- **WHEN** 某个相关产品的 `url` 未配置
- **THEN** 卡片保持视觉样式但不执行跳转
- **THEN** 不创建假路由

### Requirement: Responsive layout adapts without overflow

桌面端 MUST 保持：Hero 左文案右图、规格区左摘要右表格、应用区三卡横排、相关产品区四卡横排、CTA 左文案右纹理。平板 MAY 缩小间距，规格区 MAY 改为上下布局，卡片 MAY 换行。手机端 MUST 改为单列或窄屏网格，Hero 背景图 MUST 调整裁切避免主体被遮挡，规格表 MUST 保持可读（必要时容器内横向滚动），应用卡和相关产品卡 MUST 改为纵向排列或横向滑动列表，CTA MUST 改为垂直排列，Footer MUST 使用项目现有移动端页脚模式；MUST NOT 出现横向页面溢出。断点沿用项目现有规范（480 / 768 / 1024 / 1440px）。

#### Scenario: Mobile no overflow
- **WHEN** 在 320px 视口查看产品详情页
- **THEN** 页面无横向滚动
- **THEN** 所有区块改为单列布局

#### Scenario: Specs table readable on mobile
- **WHEN** 在 320px 查看规格表
- **THEN** 表格内容不被截断
- **THEN** 必要时容器内可横向滚动

#### Scenario: Related products on mobile
- **WHEN** 在 390px 查看相关产品区
- **THEN** 四张卡片改为纵向排列或横向滑动
- **THEN** 四张卡片全部可见

### Requirement: No invented brand or content from reference doc

品牌 MUST 使用项目权威信息"深圳生玑科技有限公司 / shengji"；MUST NOT 使用参考图中的 `PolyMole` 或 `生机科技`；MUST NOT 使用参考图的 `info@sejitek.com` 邮箱、`© 2024` 年份或 `SEJITEK` 品牌。

#### Scenario: Brand authority
- **WHEN** 检查产品详情页的品牌、版权、邮箱等信息
- **THEN** 全部来自项目权威来源
- **THEN** 不出现 PolyMole、生机科技、SEJITEK 等参考图品牌
