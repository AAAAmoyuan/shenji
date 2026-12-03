# Spec Delta

## MODIFIED Requirements

### Requirement: Series page structure and order
`/products/` MUST 按以下顺序渲染五个区域：深色 Hero、C-BASS 系列行、V-BASS 系列行、T-BASS 系列行、深色图片 Footer；MUST 保留现有顶部导航，MUST NOT 添加参考图之外的模块。

#### Scenario: Full page order
- **WHEN** 访问 `/products/`
- **THEN** Hero、C-BASS、V-BASS、T-BASS、Footer 依次出现
- **THEN** 顶部导航保持现状，Bass产品激活态正常

#### Scenario: One page heading
- **WHEN** 检查渲染后的页面
- **THEN** 恰好存在一个 `h1`，位于 Hero
- **THEN** 其余区域标题从 `h2` 开始

#### Scenario: No extra modules
- **WHEN** 检查页面主要区域
- **THEN** 不存在侧边栏、型号选择器、参数表、咨询横幅或其它截图中没有的模块

### Requirement: Media and content fallbacks
图片 MUST 通过配置项与语义资源引用；未确认图片 MUST 有配置入口并进入 pending 清单；开发预览 MUST 明确标注非最终素材；缺失图片 MUST 渲染显眼占位，MUST NOT 破图；图片容器 MUST 保持稳定比例。

#### Scenario: Preview asset is marked
- **WHEN** 页面使用现有 CGI 材料图作为 Hero 或材料图预览
- **THEN** 配置中该项状态为 pending
- **THEN** 页面或配置明确标注其为开发预览、非最终素材

#### Scenario: Missing product image
- **WHEN** 某应用卡片或 T-BASS 材料图没有正式素材
- **THEN** 显示带资源 key 的占位块
- **THEN** 不出现破图或空图框
- **THEN** 图片区域高度在加载前后一致

#### Scenario: No invented product content
- **WHEN** 页面渲染图片、文案或链接
- **THEN** 只使用规范中有出处的内容或已确认的项目信息
- **THEN** 无出处的项目保持待确认

### Requirement: No-JavaScript and failure fallback
页面 MUST 为静态可读；JavaScript 不可用时 MUST 仍显示 Hero、三个系列的全部文案、材料图或占位、12 张应用卡片与 Footer；MUST NOT 依赖脚本揭示内容。

#### Scenario: JavaScript disabled
- **WHEN** 禁用 JavaScript 打开 `/products/`
- **THEN** Hero、三个系列行、12 张卡片与 Footer 全部可见
- **THEN** 已确认的导航链接仍可点击

#### Scenario: Script initialization fails
- **WHEN** 页面脚本未执行或初始化失败
- **THEN** 页面内容保持完整可读
- **THEN** 不出现空白区域或隐藏的卡片

## ADDED Requirements

### Requirement: Hero composition
Hero MUST 为顶部导航下方的全宽深色横幅；文字左对齐，顺序为英文眉标题 `BASS PRODUCT SERIES`、中文主标题 `BASS 产品系列`、两行描述；标题组下方 MUST 有一条短蓝色装饰线；背景 MUST 使用 cover 裁切并保留材料球体在中间偏右与右侧；MUST NOT 添加 CTA。

#### Scenario: Hero text order
- **WHEN** 查看 Hero
- **THEN** 依次显示英文眉标题、中文主标题、两行描述与短蓝线
- **THEN** 标题为页面唯一 `h1`

#### Scenario: Hero background
- **WHEN** 在桌面或手机查看 Hero
- **THEN** 背景铺满且未拉伸
- **THEN** 材料主体位于中间偏右或右侧，左侧文字保持可读

#### Scenario: No hero CTA
- **WHEN** 检查 Hero 内容
- **THEN** 不存在按钮或行动链接

### Requirement: Product series row structure
三个系列 MUST 复用同一行组件，并按左文字、中材料图、右应用区的三列结构渲染；每行 MUST 恰好包含 4 张应用卡片，卡片结构与顺序一致；桌面端 MUST NOT 改为轮播。

#### Scenario: Three rows share structure
- **WHEN** 查看 C-BASS、V-BASS、T-BASS 三行
- **THEN** 每行都包含系列代码、产品名称、特点描述、两行说明、查看详情入口、材料图与图注、典型应用场景标题与 4 张卡片

#### Scenario: Exactly four cards
- **WHEN** 统计任一系列的应用卡片
- **THEN** 数量为 4
- **THEN** 卡片包含图片、标题与一行说明

#### Scenario: No desktop carousel
- **WHEN** 在桌面视口查看应用区
- **THEN** 4 张卡片在同一行显示
- **THEN** 不出现轮播控件

### Requirement: Series content and application card order
三个系列 MUST 使用规范指定的文案与卡片顺序；C-BASS 与 V-BASS 使用球形材料图，T-BASS MUST 使用薄片材料图或薄片占位；T-BASS 第 4 张卡片说明 MUST 保持待确认。

#### Scenario: C-BASS order
- **WHEN** 查看 C-BASS 应用卡片
- **THEN** 顺序为智能手机、笔记本电脑、平板电脑、AI 眼镜

#### Scenario: V-BASS order
- **WHEN** 查看 V-BASS 应用卡片
- **THEN** 顺序为智能手机、平板电脑、笔记本电脑、智能穿戴

#### Scenario: T-BASS order and pending copy
- **WHEN** 查看 T-BASS 应用卡片
- **THEN** 顺序为电脑设备、智能音响、音频设备、办公设备
- **THEN** 办公设备说明显示待确认，不补全未知文字

### Requirement: Series background differentiation
C-BASS 与 T-BASS 行 MUST 使用浅灰白背景；V-BASS 行 MUST 使用略偏冷的浅蓝灰背景；三行 MUST 保持相同的列结构与内边距节奏。

#### Scenario: Row backgrounds
- **WHEN** 比较三个系列行背景
- **THEN** C-BASS 与 T-BASS 为浅灰白
- **THEN** V-BASS 为浅蓝灰

### Requirement: Page footer
本页 MUST 使用全宽深色图片 Footer 替换全站 Footer：品牌在左、6 项导航在中、工具入口在右、版权在左下方；MUST NOT 添加参考图之外的 Footer 模块；品牌与版权 MUST 使用项目权威信息。

#### Scenario: Footer layout
- **WHEN** 查看页面底部
- **THEN** 品牌区在左、导航在中、搜索与 CN/EN 在右、版权在左下方

#### Scenario: Authoritative brand and copyright
- **WHEN** 渲染品牌与版权
- **THEN** 显示深圳生玑科技有限公司 / shengji / © 2026
- **THEN** 不显示截图识别出的“生机科技 / SEJITEK / © 2024”

#### Scenario: Footer navigation
- **WHEN** 查看 Footer 导航
- **THEN** 显示首页、BASS产品、解决方案、新闻动态、关于我们、联系我们
- **THEN** 已确认项链接到现有注册路由

### Requirement: Pending-item configuration
每个未确认的图片、文案、链接或图标 MUST 有配置入口、pending 状态与说明；未确认链接 `href` MUST 为 `null`；未确认控件 MUST NOT 赋予未经确认的业务行为；`npm run pending` MUST 能列出这些项目。

#### Scenario: Pending link is not fabricated
- **WHEN** 系列详情、应用卡片、搜索、CN/EN 或最右图标尚未确认
- **THEN** 对应 `href` 为 `null`
- **THEN** 入口以禁用或装饰形式呈现，并标注待确认

#### Scenario: Pending inventory
- **WHEN** 运行 `npm run pending`
- **THEN** 输出 V2 页面仍为 pending 的图片、文案与链接条目
- **THEN** 条目按页面分组显示

### Requirement: Responsive content parity
桌面端 MUST 保持三列与 4 张卡片同行；平板端 MAY 将卡片改为两列两行；手机端 MUST 将系列纵向排列、卡片两列或一列；MUST NOT 因响应式省略任何系列、文案或卡片；页面 MUST NOT 产生横向溢出。

#### Scenario: Tablet layout
- **WHEN** 在 768px 宽度查看页面
- **THEN** 四张卡片按顺序显示为两列两行或仍可读的排列
- **THEN** 不删除卡片、不改顺序

#### Scenario: Mobile layout
- **WHEN** 在 390px 宽度查看页面
- **THEN** C-BASS、V-BASS、T-BASS 纵向排列
- **THEN** 12 张应用卡片全部存在且页面无横向滚动

## REMOVED Requirements

### Requirement: Data-driven product catalog
**Reason**: V2 规范不再提供型号选择区，页面改为三个固定系列行。
**Migration**: 由 `Product series row structure` 与 `Series content and application card order` 替代；型号级信息在详情页后续提供。

### Requirement: Product selection keeps all views in sync
**Reason**: V2 页面没有选择器或详情面板。
**Migration**: 删除选择交互；系列行内容静态配置。

### Requirement: Selected model is represented in the URL
**Reason**: V2 不再以 `?model=` 表达状态。
**Migration**: `/products/` 恢复为单一静态地址，不保留查询参数交互。

### Requirement: Specification publication and fallback
**Reason**: V2 页面不展示参数表。
**Migration**: 参数与 D-36 口径保留在内容层，后续详情页或参数模块再使用。

### Requirement: Responsive comparison and tables
**Reason**: V2 没有参数表或对比表。
**Migration**: 由 `Responsive content parity` 替代三列与卡片的响应式规则。

### Requirement: Accessible dynamic selection
**Reason**: V2 没有动态选择控件。
**Migration**: 页面为静态内容；卡片与链接的待确认状态由配置控制。

### Requirement: Closing actions
**Reason**: V2 在 Footer 前不插入 CTA。
**Migration**: 行动入口仅保留系列“查看详情”（待确认）与 Footer 导航。
