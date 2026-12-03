# about-page Specification

## Purpose
把 `/about/` 建成企业介绍页：按参考图顺序呈现 Hero、发展历程、公司介绍、核心团队、政府与企业支持、设备投入与深色 Footer，并把所有不确定内容保留为可配置的待确认项。

## Requirements

### Requirement: About page structure and order
`/about/` MUST 按以下顺序渲染：深色 Hero、`01 发展历程`、`02 公司介绍`、`03 核心团队`、并排的 `04 政府与企业支持` 与 `05 设备投入`、深色 Footer；MUST 保留现有顶部导航，MUST NOT 添加参考图之外的模块。

#### Scenario: Full page order
- **WHEN** 访问 `/about/`
- **THEN** 上述区块按定义顺序出现
- **THEN** 顶部导航保持现状且「关于我们」显示激活态

#### Scenario: One page heading
- **WHEN** 检查渲染后的页面
- **THEN** 恰好存在一个 `h1`，位于 Hero
- **THEN** 各区块标题从 `h2` 开始

#### Scenario: No extra modules
- **WHEN** 检查页面主要区域
- **THEN** 不存在客户 Logo 墙、证书墙、统计数字、新闻列表、表单、弹窗或额外 CTA

### Requirement: About hero
Hero MUST 位于导航下方并横向铺满，深色背景、左侧文字；依次显示英文眉题 `ABOUT US`、中文标题 `关于我们`、副标题 `以材料创新，拓展声学边界` 与公司名称；MUST NOT 添加按钮或浮层。

#### Scenario: Hero text order
- **WHEN** 查看 Hero
- **THEN** 文本依次为 ABOUT US、关于我们、以材料创新，拓展声学边界、深圳生玑科技有限公司
- **THEN** 文本左对齐且与深色背景对比清晰

#### Scenario: Pending hero background
- **WHEN** 企业建筑背景原图尚未提供
- **THEN** 使用与深色科技风一致的中性背景，保留区域尺寸与文字位置
- **THEN** 显示待确认标记，不出现破图图标或伪造建筑图

### Requirement: Development history timeline
`01 发展历程` MUST 采用左文右图布局；左侧含编号、中文标题、英文副标签、介绍与纵向时间线；时间线 MUST 恰好包含 6 个年份：2017、2018、2019、2020、2025、2026，顺序不变，MUST NOT 增删年份。

#### Scenario: Six timeline years
- **WHEN** 查看发展历程区
- **THEN** 时间线按顺序显示 2017、2018、2019、2020、2025、2026
- **THEN** 每年有独立说明位置，未确认说明显示占位而非编造文案

#### Scenario: Right feature image
- **WHEN** 查看发展历程右侧
- **THEN** 显示保持目标比例的图片容器与叠加说明位置
- **THEN** 正式素材缺失时显示占位并标注待确认

### Requirement: Company profile section
`02 公司介绍` MUST 采用左文右图布局；左侧含编号、标题、英文副标签、介绍文案与「了解更多」按钮；右侧为办公前台图片；未确认链接 MUST 保持静态，MUST NOT 跳转或打开空白页。

#### Scenario: Profile layout and button
- **WHEN** 查看公司介绍区
- **THEN** 左侧为标题、介绍与带右箭头的深色按钮，右侧为前台图片或同尺寸占位
- **THEN** 按钮 `href` 为 null 时点击不产生导航

#### Scenario: Reception image placeholder
- **WHEN** 办公前台照片尚未提供
- **THEN** 使用同尺寸、同圆角占位，不使用其他办公场景替代

### Requirement: Core team cards
`03 核心团队` MUST 恰好包含 4 张等宽人物卡片，从左至右顺序固定；每张 MUST 含人物照片、姓名、职位/角色、简短介绍与右箭头；MUST NOT 虚构姓名、职位、履历或详情路由。

#### Scenario: Exactly four cards
- **WHEN** 查看核心团队区
- **THEN** 恰好显示 4 张卡片，宽度与间距一致
- **THEN** 每张卡片包含图片、姓名、角色、简介与箭头位置

#### Scenario: Unknown team identity
- **WHEN** 正式照片与人物信息尚未提供
- **THEN** 图片显示固定比例占位，姓名、角色与简介显示待确认
- **THEN** 卡片不呈现为可用链接

### Requirement: Government and enterprise support table
`04 政府与企业支持` MUST 含编号、标题、英文副标签、介绍、三列表格与「了解更多」按钮；表格列 MUST 为序号、单位、支持类型，且 MUST 恰好包含 3 行数据，序号为 01、02、03。

#### Scenario: Three table rows
- **WHEN** 查看支持表格
- **THEN** 表头为序号、单位、支持类型
- **THEN** 恰好 3 行，序号依次为 01、02、03

#### Scenario: Unknown organizations
- **WHEN** 单位与支持类型尚未确认
- **THEN** 对应单元格显示待确认占位
- **THEN** 不猜测机构名称或支持内容

### Requirement: Equipment investment gallery
`05 设备投入` MUST 含编号、标题、英文副标签、介绍、设备图片网格与「了解详情」按钮；网格 MUST 恰好包含 8 张图片，桌面端为 4 列 × 2 行，MUST NOT 添加图片标题、序号或说明文字。

#### Scenario: Eight equipment images
- **WHEN** 查看设备投入区
- **THEN** 恰好显示 8 个图片容器，桌面端为四列两行
- **THEN** 正式设备照片缺失时显示同尺寸占位，不推断型号或用途

#### Scenario: Pending detail button
- **WHEN** 「了解详情」目标尚未确认
- **THEN** 按钮保持深色矩形外观且不可跳转
- **THEN** 显示待确认标记，不设置 `href="#"`

### Requirement: Shared footer and authoritative brand
`/about/` MUST 复用现有深色页面级 Footer，页面 MUST 只有一个 Footer；品牌与版权 MUST 使用项目权威信息「深圳生玑科技有限公司 / shengji / © 2026」，MUST NOT 采用参考图可辨识的「生机科技」。

#### Scenario: Single shared footer
- **WHEN** 查看页面底部
- **THEN** 仅存在一个深色 Footer，导航、搜索、CN / EN 与版权位置与其它页面级 Footer 一致
- **THEN** 不新增二维码、社交图标或订阅表单

#### Scenario: Pending utility controls
- **WHEN** 搜索、语言切换或最右图标尚未确认
- **THEN** 保留控件外观并禁用交互
- **THEN** 不赋予猜测的搜索或账户行为

### Requirement: Pending-item configuration
每个未确认的图片、文案、链接或图标 MUST 有配置入口、`pending` 状态与说明；未确认链接 `href` MUST 为 null；`npm run pending` MUST 能列出 About 页条目。

#### Scenario: Pending inventory
- **WHEN** 运行 `npm run pending`
- **THEN** 输出关于我们页仍为 pending 的文案、图片、链接与图标条目
- **THEN** 条目按页面分组显示

#### Scenario: Stable placeholders
- **WHEN** 任一图片或文本处于 pending
- **THEN** 容器保持目标比例、尺寸与圆角，页面布局不塌陷
- **THEN** 不显示破图图标或空文本

### Requirement: Responsive content parity
桌面端 MUST 保持 `01`、`02` 左右双栏，团队 4 列，`04` / `05` 并排，设备图 4×2；平板 MAY 将团队改为两列并将 `04` / `05` 上下排列；手机 MUST 纵向堆叠且保留全部年份、卡片、表格行与 8 张设备图；页面 MUST NOT 横向溢出。

#### Scenario: Tablet layout
- **WHEN** 在 768px 宽度查看页面
- **THEN** 内容顺序不变，团队卡片可两列
- **THEN** 支持表格 3 行与设备 8 图全部保留

#### Scenario: Mobile layout
- **WHEN** 在 390px 宽度查看页面
- **THEN** 六个年份、4 张团队卡、3 行表格与 8 张设备图全部存在
- **THEN** 页面无横向滚动，Footer 入口完整
