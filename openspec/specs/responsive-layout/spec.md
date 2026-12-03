# responsive layout Specification

## Purpose

用一套移动优先的布局规则覆盖手机、平板、笔记本与宽屏，保证内容可读、可触控、无溢出与遮挡，并让所有设备获得一致的信息结构。

## Requirements

### Requirement: Required viewports have no horizontal overflow
站点 MUST 在以下视口下不产生横向页面滚动，且主要内容不被裁切：320×568、375×812、390×844、430×932、844×390、768×1024、1024×768、1280×720、1366×768、1440×900、1920×1080。

#### Scenario: Viewport matrix
- **WHEN** 在任一规定视口打开任一已实现页面
- **THEN** `documentElement.scrollWidth` 不超过视口宽度
- **THEN** 页面标题、导航与正文均未被裁切

#### Scenario: Landscape phone
- **WHEN** 手机横屏使用 844×390
- **THEN** 导航、内容与页脚仍可用
- **THEN** 不出现横向溢出

### Requirement: Mobile-first breakpoint scale
断点 MUST 以移动优先方式定义，至少覆盖 480px、768px、1024px、1440px 四级；布局 MUST 按可用宽度切换，MUST NOT 为具体设备型号写死尺寸。

#### Scenario: Breakpoint transition
- **WHEN** 视口从 479px 变为 480px、767px 变为 768px、1023px 变为 1024px、1439px 变为 1440px
- **THEN** 对应布局规则按定义切换
- **THEN** 页面不发生跳变、重叠或内容丢失

#### Scenario: No device-specific widths
- **WHEN** 检查响应式样式
- **THEN** 不存在以具体设备名称或固定物理分辨率为条件的规则

### Requirement: Desktop composition
在 1024px 及以上视口，桌面导航与联系入口 MUST 可见可用；Hero、产品、解决方案、研发流程与公司介绍 MUST 在空间足够时采用分栏或横向布局，并保持内容区最大宽度。

#### Scenario: Desktop navigation fits one row
- **WHEN** 在 1024×768 打开任一页面
- **THEN** 主导航保持单行
- **THEN** 悬浮顶栏不覆盖页面标题或正文

#### Scenario: Wide screen line length
- **WHEN** 在 1920×1080 查看正文
- **THEN** 内容区限制最大宽度
- **THEN** 单行文字长度不因超宽屏而失控

### Requirement: Tablet adaptation
768px 至 1023px MUST 使用适合平板的布局，MUST NOT 直接套用桌面完整多栏；卡片列数、间距、导航与图片比例 MUST 按可用宽度调整。

#### Scenario: Tablet portrait and landscape
- **WHEN** 在 768×1024 与 1024×768 查看页面
- **THEN** 内容无溢出、无重叠
- **THEN** 触控操作不依赖悬停

#### Scenario: Process flow on tablet
- **WHEN** 研发流程在平板宽度下放不下
- **THEN** 转为纵向或可读的横向滚动
- **THEN** 关键步骤与说明仍然可访问

### Requirement: Mobile navigation
手机端 MUST 使用独立导航交互：Logo 在左，菜单按钮在右；菜单 MUST 可打开、关闭、通过键盘操作，并在跳转后关闭。

#### Scenario: Open and close menu
- **WHEN** 用户在手机视口点击菜单按钮
- **THEN** 导航面板出现且不超出视口
- **WHEN** 用户再次关闭或按 Escape
- **THEN** 面板关闭，焦点回到菜单按钮

#### Scenario: Navigate from menu
- **WHEN** 用户从移动菜单选择一个栏目
- **THEN** 菜单关闭并进入目标页面
- **THEN** 焦点落在目标页面主内容

### Requirement: Mobile content layout
手机端 MUST 使用单列或适合窄屏的布局；标题、描述与 CTA MUST 清晰可见；正文 MUST NOT 为容纳桌面布局而缩小到难以阅读。

#### Scenario: Mobile reading
- **WHEN** 在 320×568 查看页面
- **THEN** 正文保持可读字号
- **THEN** Hero 标题、描述、CTA 均可见且不被遮挡

#### Scenario: Card layout
- **WHEN** 产品与解决方案卡片在手机端渲染
- **THEN** 使用单列、双列或可滑动形式
- **THEN** 卡片内容不被裁切

### Requirement: Touch targets
所有可交互元素 MUST 提供至少约 44×44 CSS px 的触控区域；文字型链接在窄屏下 MUST 扩展到至少 44px 高。

#### Scenario: Navigation and menu targets
- **WHEN** 在手机视口检查 Logo、菜单按钮、导航项与 CTA
- **THEN** 每个触控区域至少 44px 高

#### Scenario: Footer and legal links
- **WHEN** 在手机视口检查页脚导航、电话与法律链接
- **THEN** 每个链接的触控高度至少 44px

### Requirement: Content parity across devices
重要产品信息、技术说明与联系入口 MUST 在所有设备可访问；不同设备 MUST NOT 出现互相矛盾的信息结构。

#### Scenario: Mobile access to key content
- **WHEN** 在手机端浏览
- **THEN** 产品、解决方案、技术与联系入口均可到达
- **THEN** 不因设备不同而隐藏关键信息

### Requirement: Responsive images
图片 MUST 设置合理的宽高比例与替代文本，MUST NOT 拉伸变形；裁切 MUST 保留材料主体；MUST NOT 用固定整页背景截图实现布局。

#### Scenario: Image rendering
- **WHEN** 图片在任一视口渲染
- **THEN** 保持原始宽高比
- **THEN** 替代文本存在且描述用途
- **THEN** 关键主体未被裁掉

#### Scenario: No fixed screenshot background
- **WHEN** 检查页面背景
- **THEN** 响应式布局不依赖整页背景截图

### Requirement: Mobile-friendly tables and long content
表格、流程图与长参数列表 MUST 在窄屏使用可读呈现方式，MUST NOT 造成页面横向溢出。

#### Scenario: Wide table on phone
- **WHEN** 表格列宽超过手机视口
- **THEN** 表格区域内部滚动或转为堆叠呈现
- **THEN** 页面本身不横向滚动

### Requirement: Fixed elements do not obscure content
固定或悬浮元素 MUST NOT 遮挡标题、正文、表单或关键操作；页面 MUST 提供足够的滚动偏移。

#### Scenario: Floating header
- **WHEN** 页面在任一规定视口打开
- **THEN** 首个内容标题位于悬浮顶栏下方
- **THEN** 锚点跳转后标题不被顶栏遮住

### Requirement: Visual consistency and contrast
品牌色、字体层级、间距、按钮与卡片风格 MUST 在各设备保持一致；关键文字与背景 MUST 有足够对比度。

#### Scenario: Cross-device consistency
- **WHEN** 同一页面在手机、平板与桌面打开
- **THEN** 品牌色与组件风格一致
- **THEN** 关键文字对比度可读

### Requirement: No hover-only access
关键内容与主要操作 MUST NOT 仅依赖鼠标悬停才能访问或执行。

#### Scenario: Touch-only device
- **WHEN** 设备没有悬停能力
- **THEN** 导航、下拉、卡片操作与联系入口仍可触控完成

### Requirement: Future interactive features are responsive
搜索、语言切换与表单在实现后 MUST 适配触屏、键盘与窄屏，输入控件 MUST 有足够触控区域；未实现的功能 MUST NOT 显示为可用。

#### Scenario: Search and language when implemented
- **WHEN** 搜索或语言切换已实现
- **THEN** 在手机、平板与桌面均可操作
- **THEN** 输入与选择控件满足触控目标

#### Scenario: Unimplemented feature is honest
- **WHEN** 功能尚未实现
- **THEN** 页面不展示为可用的搜索、语言切换或表单
- **THEN** 占位明确标注待补充
