# insights-page Specification

## Purpose
把 `/insights/` 建成新闻与洞察页：按参考资料顺序呈现深色 Hero、面包屑、分类筛选、精选资讯、最新资讯、专题洞察、深色 CTA 与共享 Footer，并把所有不确定内容保留为可配置的待确认项。

## Requirements

### Requirement: Insights page structure and order
`/insights/` MUST 按以下顺序渲染：深色 Hero、面包屑、分类列表与精选资讯组合卡、最新资讯标题行与 4 张资讯卡、专题洞察标题行与 3 张专题卡、深色 CTA、深色 Footer；MUST 保留现有顶部导航，MUST NOT 添加参考图之外的模块。

#### Scenario: Full page order
- **WHEN** 访问 `/insights/`
- **THEN** 上述区块按定义顺序出现
- **THEN** 顶部导航保持现状且「新闻与洞察」显示激活态

#### Scenario: One page heading
- **WHEN** 检查渲染后的页面
- **THEN** 恰好存在一个 `h1`，位于 Hero
- **THEN** 各区块标题从 `h2` 开始

#### Scenario: No extra modules
- **WHEN** 检查页面主要区域
- **THEN** 不存在分页器、收藏、播放、轮播控制、订阅、评论、作者头像、阅读量或点赞数

### Requirement: Insights hero
Hero MUST 位于导航下方并横向铺满，深色背景、左侧文案、右侧大型多孔球体主视觉；依次显示英文眉题 `NEWS & INSIGHTS`、中文标题 `新闻与洞察`、两行描述 `关注声学材料创新，分享行业趋势、技术进展` 与 `与应用实践，帮助客户把握更广阔的可能。`；底部 MUST 有短亮蓝装饰线；MUST NOT 添加独立按钮。

#### Scenario: Hero text and line
- **WHEN** 查看 Hero
- **THEN** 文案左对齐，标题层级高于描述，底部短蓝线可见
- **THEN** 主视觉位于右侧且不与公共导航或文案重叠

#### Scenario: Hero background preview
- **WHEN** 正式 Hero 素材尚未交付
- **THEN** 使用 CGI 多孔球体图作为开发预览并标注「开发预览 · 非最终素材」
- **THEN** 加载失败时保留深色底色，文字仍可读

### Requirement: Breadcrumb
Hero 下方 MUST 显示面包屑 `首页 › 新闻与洞察`；`首页` MUST 链接到 `/`，`新闻与洞察` MUST 为当前页且不可点击；MUST NOT 新增其它层级。

#### Scenario: Breadcrumb links
- **WHEN** 查看面包屑
- **THEN** 「首页」指向 `/`，「新闻与洞察」为当前项
- **THEN** 分隔符为向右箭头样式

### Requirement: Category list and filtering
内容区 MUST 为左侧纵向分类列表，恰好 4 项：`全部资讯`、`企业动态`、`技术洞察`、`应用实践`，每项右侧有向右箭头；`全部资讯` MUST 默认选中；MUST NOT 添加计数、图标或二级菜单。

#### Scenario: Four categories
- **WHEN** 查看分类列表
- **THEN** 四项按上述顺序出现，仅「全部资讯」默认有选中样式
- **THEN** 每项为可键盘操作的按钮

#### Scenario: In-page filtering
- **WHEN** 点击任一分类
- **THEN** 选中态立即更新，「最新资讯」只显示该分类的卡片
- **THEN** 无匹配卡片时不显示伪造占位文章
- **THEN** 屏幕阅读器获得筛选结果数量

#### Scenario: Final category behavior pending
- **WHEN** 分类最终采用路由跳转而非本页筛选
- **THEN** 配置中保留 `href: null` 与待确认说明
- **THEN** 当前实现不创建假分类路由

#### Scenario: No-JS fallback
- **WHEN** JavaScript 不可用
- **THEN** 四张最新资讯卡全部可见
- **THEN** 「全部资讯」仍为服务端渲染的选中态

### Requirement: Featured article card
内容区右侧 MUST 显示一张左图右文的精选资讯卡；标签 MUST 位于标题上方，依次为分类标签 `技术洞察`、标题 `多孔声学材料如何优化有限腔室内的低频表现`、两行摘要、底部左侧日期 `2026.10.12`、底部右侧「阅读详情」与向右箭头；MUST NOT 添加收藏、播放或轮播按钮。

#### Scenario: Featured layout
- **WHEN** 查看精选卡
- **THEN** 左侧为横向大图，右侧为标签、标题、摘要、日期与阅读入口
- **THEN** 日期在左下、阅读入口在右下

#### Scenario: Decorative marks
- **WHEN** 渲染参考图中的蓝色小圆点
- **THEN** 仅作为 `aria-hidden` 装饰，不承担轮播或控制功能
- **THEN** 其含义保留配置说明

#### Scenario: Pending article link
- **WHEN** 精选文章 URL 尚未确认
- **THEN** 阅读入口为禁用样式并显示待确认标记
- **THEN** 标题、图片与标签不伪装为可用链接

### Requirement: Latest news section
`最新资讯` 区域 MUST 含中文标题、英文副标签 `LATEST NEWS`、右侧 `查看更多资讯` 与箭头；下方 MUST 恰好 4 张等宽资讯卡，桌面一行四列，顺序固定；每张卡 MUST 含统一高度图片、分类标签、标题、摘要、日期、右下角「阅读详情」与箭头。

#### Scenario: Four cards in order
- **WHEN** 查看最新资讯
- **THEN** 卡片顺序为智能手机应用实践、企业动态合作、音响设备应用实践、材料结构技术洞察
- **THEN** 图片高度一致，标签、标题、摘要、日期与阅读入口层级一致

#### Scenario: Reference copy and brand
- **WHEN** 渲染企业动态卡标题
- **THEN** 使用项目品牌口径「生玑科技与行业伙伴达成深度合作」
- **THEN** 不采用参考图可辨识的「生机科技」

#### Scenario: Pending links and images
- **WHEN** 文章 URL 或正式图片尚未确认
- **THEN** 阅读入口保持禁用并显示待确认标记
- **THEN** 图片显示同尺寸占位，不拉伸；不伪造日期、文章内容或详情页

### Requirement: Featured topics section
`专题洞察` 区域 MUST 含中文标题、英文副标签 `FEATURED TOPICS`、右侧 `查看全部专题` 与箭头；下方 MUST 恰好 3 张等宽宽幅背景图卡，顺序为 `材料技术`、`应用场景`、`行业趋势`；每张 MUST 在底部深色遮罩上显示白色标题、说明与右下箭头，MUST NOT 添加日期、标签或统计数字。

#### Scenario: Three topic cards
- **WHEN** 查看专题洞察
- **THEN** 恰好 3 张卡，桌面横向等宽排列
- **THEN** 标题与说明位于卡片下部偏左，箭头位于右下

#### Scenario: Pending topic links
- **WHEN** 专题目标链接尚未确认
- **THEN** 卡片不伪装为可用链接，显示待确认说明
- **THEN** Hover 不改变卡片尺寸

### Requirement: Insights CTA
CTA MUST 位于专题洞察之后、Footer 之前，为深色全宽横幅；左侧 MUST 显示标题 `获取更多行业洞察`、说明 `欢迎与我们交流，了解更多材料技术动态与应用案例。` 与带箭头的「联系我们」按钮，右侧 MUST 为大型多孔球体背景；按钮 MUST 链接到真实 `/contact/` 路由；MUST NOT 添加第二个按钮或表单。

#### Scenario: CTA link and layout
- **WHEN** 查看 CTA
- **THEN** 文案与按钮在左、球体在右，横幅高度低于 Hero
- **THEN** 「联系我们」指向 `/contact/`，不指向外部或空链接
- **THEN** CTA 与 Footer 直接衔接，不遮挡 Footer

### Requirement: Shared footer with insights extensions
`/insights/` MUST 复用 `PageFooter`，页面 MUST 只有一个 Footer；品牌与版权 MUST 使用「深圳生玑科技有限公司 / shengji / © 2026」；Footer MUST 显示品牌说明 `专注声学材料创新，赋能美好生活`、当前栏目「新闻与洞察」激活态、政策链接 `隐私政策` / `使用条款` / `网站地图`（分别指向真实页面），以及待确认的圆形社交图标。

#### Scenario: Footer layout
- **WHEN** 查看 Footer
- **THEN** 左侧为品牌与说明，中部为 6 项全站导航且「新闻与洞察」有激活下划线
- **THEN** 右侧保留 CN / EN、搜索与圆形图标；底部显示版权与三项政策链接

#### Scenario: Pending social links
- **WHEN** 社交平台名称与 URL 尚未确认
- **THEN** 圆形图标保留外观并禁用，提供可读的待确认名称
- **THEN** 不生成猜测的外链

### Requirement: Pending-item configuration
每个未确认的文章链接、图片、分类行为、更多入口、社交链接或图标 MUST 有配置入口、`pending` 状态与说明；未确认链接 `href` MUST 为 null；`npm run pending` MUST 能列出新闻与洞察页条目。

#### Scenario: Pending inventory
- **WHEN** 运行 `npm run pending`
- **THEN** 输出新闻与洞察页仍为 pending 的文章链接、图片、分类行为、更多入口与社交条目
- **THEN** 条目按「新闻与洞察」页面分组显示

#### Scenario: No fabricated content
- **WHEN** 检查页面源码与内容层
- **THEN** 不出现不存在的文章详情路由、`href="#"`、`PolyMole`、`生机科技` 或 `© 2024`
- **THEN** 未确认项不显示破图图标或空白文本

### Requirement: Responsive content parity
桌面端 MUST 保持分类与精选卡并排、最新资讯四列、专题三列；平板 MAY 将最新资讯改为两列、专题两列或缩小、精选卡改为上下结构；手机 MUST 纵向堆叠、最新资讯单列、专题单列、分类列表可读，页面 MUST NOT 横向溢出。

#### Scenario: Tablet layout
- **WHEN** 在 768px 宽度查看页面
- **THEN** 内容顺序不变，精选卡可上下排列，最新资讯两列，专题可两列

#### Scenario: Mobile layout
- **WHEN** 在 390px 宽度查看页面
- **THEN** 4 张最新资讯卡与 3 张专题卡全部存在
- **THEN** 页面无横向滚动，分类按钮与阅读入口可操作

### Requirement: Accessibility and motion
页面 MUST 支持键盘访问与清晰焦点；分类按钮 MUST 报告选中态；纯装饰图片使用空替代或 CSS 背景；动画 MUST 尊重 `prefers-reduced-motion`。

#### Scenario: Keyboard category filtering
- **WHEN** 仅使用键盘聚焦分类按钮并按 Enter / Space
- **THEN** 选中态与卡片列表更新，焦点保持可见
- **THEN** 筛选结果通过 live region 播报

#### Scenario: Reduced motion
- **WHEN** 系统启用减少动态效果
- **THEN** 卡片 hover 与过渡不改变布局，动画被关闭或缩短
