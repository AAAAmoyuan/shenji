# solutions-page Specification

## Purpose
把 `/solutions/` 建成声学材料解决方案页：按参考图顺序呈现产品原理、材料优势、应用场景、产品系列与工程支持，并把所有不确定资源、文案、链接和图标保留为可配置的待确认项。

## Requirements

### Requirement: Solutions page structure and order
`/solutions/` MUST 按以下顺序渲染八个区域：Hero、产品原理、**声学表现**、材料优势、应用场景、产品系列、工程支持与合作、Footer；MUST 保留现有顶部导航。声学表现区块由业务方提供的参考图（声学表现折线图）明确要求，是本 change 新增的合法区块。

#### Scenario: Full page order
- **WHEN** 访问 `/solutions/`
- **THEN** 八个区域按定义顺序出现
- **THEN** 声学表现区块紧接产品原理、位于材料优势之前
- **THEN** 顶部导航保持现状且「解决方案」激活态正常

#### Scenario: One page heading
- **WHEN** 检查渲染后的页面
- **THEN** 恰好存在一个 `h1`，位于 Hero
- **THEN** 其余区块标题从 `h2` 开始

#### Scenario: No extra modules
- **WHEN** 检查页面主要区域
- **THEN** 不存在客户案例、新闻、统计、表单、弹窗或额外 CTA 等参考图外模块
- **THEN** 声学表现区块（业务方明确要求）不属于此限制

### Requirement: Solutions hero
Hero MUST 为顶部导航下方的全宽深色材料背景横幅；左侧依次显示英文眉题 `SOLUTIONS`、中文主标题 `声学材料解决方案`、副标题、描述与短蓝色装饰线；MUST NOT 添加 CTA。

#### Scenario: Hero text order
- **WHEN** 查看 Hero
- **THEN** 文本依次为 SOLUTIONS、声学材料解决方案、以材料创新，拓展声学边界、为不同终端与应用场景提供高性能声学材料解决方案。
- **THEN** 文本左对齐并位于深色安全区

#### Scenario: Hero background and line
- **WHEN** 在桌面或手机查看 Hero
- **THEN** 背景 cover 裁切且材料球体集中在中间偏右与右侧
- **THEN** 描述下方存在短蓝色装饰线
- **THEN** Hero 后直接进入产品原理

### Requirement: Product principle section
产品原理 MUST 为浅色左右布局：左侧介绍与「了解更多」入口，右侧恰好 3 张原理卡片，卡片间有 2 个向右箭头；卡片顺序 MUST 为多孔结构、空气分子动态吸附与脱附、后腔压力调节。

#### Scenario: Three principle cards
- **WHEN** 查看产品原理区
- **THEN** 右侧恰好 3 张卡片，每张含图片、标题与两行说明
- **THEN** 两张卡片之间各有一个向右箭头

#### Scenario: Pending entry and cards
- **WHEN** 「了解更多」目标或原理卡片点击行为尚未确认
- **THEN** 链接 `href` 为 null，入口不可跳转并标记待确认
- **THEN** 不创建虚假路由

### Requirement: Material advantages section
材料优势 MUST 使用浅蓝灰背景，并呈左边缘薄片材料图、中间介绍、右侧恰好 4 项优势；每项 MUST 含图标占位、标题与两行说明；MUST NOT 使用白色卡片边框或重阴影。

#### Scenario: Left feature image
- **WHEN** 查看材料优势区左边缘
- **THEN** 显示薄片/片层材料图或对应占位
- **THEN** 不使用多孔球体图替代

#### Scenario: Four advantages
- **WHEN** 查看右侧优势项
- **THEN** 恰好 4 项，顺序为低频表现优化、有限空间适配、多孔结构设计、规格与工艺适配
- **THEN** 每项图标位于浅蓝底形中且资源可替换

### Requirement: Application scenarios section
应用场景 MUST 使用浅色左右布局：左侧介绍与「了解更多」，右侧恰好 4 张应用卡片，顺序 MUST 为智能终端、智能穿戴、音响设备、办公设备。

#### Scenario: Four application cards
- **WHEN** 查看应用场景区
- **THEN** 恰好 4 张卡片，含图片、标题与一行说明
- **THEN** 图片比例与圆角一致

#### Scenario: No carousel or fake links
- **WHEN** 卡片点击目标尚未确认
- **THEN** 卡片不伪装为可跳转链接
- **THEN** 不实现轮播或自动播放

### Requirement: Product series section
产品系列 MUST 使用浅蓝灰背景：左侧介绍与「了解详情」，右侧恰好 3 张宽幅卡片，顺序 MUST 为 C-BASS、V-BASS、T-BASS；每张卡片 MUST 含材料图、深色半透明文字覆盖层、名称、副标题与右下箭头。当卡片 `link.behavior === 'link'` 且 `href` 非空时，卡片 MUST 渲染为可点击 `<a>` 元素并链接到对应产品详情页。

#### Scenario: Three series cards
- **WHEN** 查看产品系列区
- **THEN** 恰好 3 张卡片，顺序为 C-BASS、V-BASS、T-BASS
- **THEN** 每张卡片都有名称、副标题与右下箭头

#### Scenario: Cards link to product detail pages
- **WHEN** 点击 C-BASS 卡片
- **THEN** 跳转到 `/products/acoustic-microspheres/c-series/`
- **WHEN** 点击 V-BASS 卡片
- **THEN** 跳转到 `/products/acoustic-microspheres/v1/`
- **WHEN** 点击 T-BASS 卡片
- **THEN** 跳转到 `/products/acoustic-microspheres/t1/`

#### Scenario: T-BASS material
- **WHEN** 查看 T-BASS 卡片
- **THEN** 使用薄片材料图或薄片占位
- **THEN** 不使用球形材料图替代

### Requirement: Engineering support section
工程支持与合作 MUST 为全宽深色横幅：左侧介绍与描边「联系我们」按钮，右侧恰好 5 步流程，步骤间有向右箭头；顺序 MUST 为材料选型、选样测试、工艺验证、质量验证、合作落地。

#### Scenario: Five engineering steps
- **WHEN** 查看工程支持区
- **THEN** 恰好 5 步，每步含图标占位、标题与说明
- **THEN** 步骤间以箭头连接

#### Scenario: Pending contact button
- **WHEN** 「联系我们」目标尚未确认
- **THEN** 按钮保持描边外观且不可跳转
- **THEN** 标记待确认，不编造目标 URL

### Requirement: Solutions footer
`/solutions/` MUST 使用与全站一致的深色页面 Footer：品牌在左、6 项导航在中、搜索与 CN/EN 在右、版权在左下方；MUST NOT 添加二维码、社交图标、订阅表单或额外列。

#### Scenario: Footer layout
- **WHEN** 查看页面底部
- **THEN** 品牌、导航、工具入口与版权位置符合定义
- **THEN** 仅存在一个 Footer

#### Scenario: Pending utility controls
- **WHEN** 搜索、CN/EN 切换或最右图标尚未确认
- **THEN** 保留控件外观并禁用交互
- **THEN** 不擅自赋予搜索、账户或其它业务含义

### Requirement: Pending-item configuration
每个未确认的图片、文案、链接或图标 MUST 有配置入口、pending 状态与说明；未确认链接 `href` MUST 为 null；`npm run pending` MUST 能列出这些项目。

#### Scenario: Placeholder containers
- **WHEN** 某图片或图标没有正式资源
- **THEN** 保留原比例、尺寸、圆角与位置的占位容器
- **THEN** 注明资源待替换，不出现突兀空白

#### Scenario: Pending inventory
- **WHEN** 运行 `npm run pending`
- **THEN** 输出解决方案页仍为 pending 的图片、文案、链接与图标条目
- **THEN** 条目按页面分组显示

### Requirement: Responsive content parity
桌面端 MUST 保持各区块左右分栏与卡片横排；平板端 MAY 减少间距并将四项优势改为两列；手机端 MUST 纵向堆叠且不得删除任何步骤、卡片或 Footer 入口；页面 MUST NOT 横向溢出。

#### Scenario: Tablet layout
- **WHEN** 在 768px 宽度查看页面
- **THEN** 原理流程方向仍清楚，四项优势可两列
- **THEN** 不删除或重排语义项

#### Scenario: Mobile layout
- **WHEN** 在 390px 宽度查看页面
- **THEN** 七个区域纵向排列
- **THEN** 3 个原理步骤、4 项优势、4 张应用卡、3 张系列卡、5 步流程与 Footer 入口全部存在
- **THEN** 页面无横向滚动
