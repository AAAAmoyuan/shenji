# Spec Delta

## Purpose

把 `/products/` 建成数据驱动的 BASS 产品系列页：访客能快速理解系列定位、比较全部型号、读取已发布参数，并沿清晰路径进入详情、选型或联系。

## ADDED Requirements

### Requirement: Series page structure and order
`/products/` MUST 按以下顺序渲染九个区块：系列 Hero、系列介绍、产品选择区、选中型号详情面板、特性/价值区、技术参数表、应用场景区、选型对比、页尾 CTA；MUST 保留全站顶栏与页脚。

#### Scenario: Full page order
- **WHEN** 访问 `/products/`
- **THEN** 九个区块按定义顺序出现
- **THEN** 顶栏、页脚与「Bass产品」激活态正常显示

#### Scenario: One page heading
- **WHEN** 检查渲染后的页面
- **THEN** 恰好存在一个 `h1`，位于系列 Hero
- **THEN** 其余区块标题从 `h2` 开始

### Requirement: Data-driven product catalog
页面 MUST 从内容访问层读取 BASS 目录并渲染全部已配置型号；新增或删除型号 MUST 只改数据，不复制页面布局代码。

#### Scenario: All configured products are browsable
- **WHEN** 打开 `/products/`
- **THEN** C1、C2、V1、T1 四个型号均可选择
- **THEN** 每个型号显示所属系列 C'BASS / V'BASS / T'BASS

#### Scenario: Catalog change without layout change
- **WHEN** 目录中新增一个型号记录
- **THEN** 选择区、详情面板、参数表与对比区自动包含该型号
- **THEN** 无需修改页面组件

### Requirement: Product selection keeps all views in sync
选中型号 MUST 同步更新详情面板的图片、名称、定位、关键参数与 CTA；选中态 MUST 同时具有可见样式与程序可读状态。

#### Scenario: Pointer or touch selection
- **WHEN** 用户选择 C2
- **THEN** 详情面板、参数表与对比高亮均切换到 C2
- **THEN** C2 控件暴露选中状态，其他型号不再选中

#### Scenario: Keyboard selection
- **WHEN** 用户仅用键盘聚焦型号控件并激活
- **THEN** 选中结果与指针操作一致
- **THEN** 焦点保持可见且不意外跳转

### Requirement: Selected model is represented in the URL
选中型号 MUST 通过 `?model=` 查询参数表达；MUST 支持直达、刷新与浏览器前进/后退恢复，MUST NOT 为型号新增路由。

#### Scenario: Deep link
- **WHEN** 直接打开 `/products/?model=v1`
- **THEN** V1 被选中并展示对应内容
- **THEN** 其他型号内容不处于选中态

#### Scenario: Back and forward
- **WHEN** 依次选择 C1、T1，然后点击后退
- **THEN** 选中态恢复到 C1
- **WHEN** 再点击前进
- **THEN** 恢复到 T1

#### Scenario: Unknown model value
- **WHEN** 查询参数指向不存在的型号
- **THEN** 页面回退到默认型号并保持可用
- **THEN** 不出现空白面板或报错

### Requirement: Specification publication and fallback
参数 MUST 按 D-36 公开集展示：产品特性、ΔF0、比表面积、堆密度、尺寸定制、模组材质、隔离网、应用场景；水分含量与硅铝质量比 MUST 显示「可提供」；不可用值 MUST 使用明确的「待确认」状态，不得留空。

#### Scenario: Published specification set
- **WHEN** 查看任一型号的参数表
- **THEN** 公开集字段显示可追溯数值或描述
- **THEN** 水分含量与硅铝质量比显示「可提供」

#### Scenario: Typical-value footnote
- **WHEN** 参数表渲染
- **THEN** 显示「典型值，非保证值，以批次检测报告为准」脚注

#### Scenario: Missing value
- **WHEN** 某型号缺少某项参数
- **THEN** 该项显示「待确认」
- **THEN** 不渲染空单元格

### Requirement: Media and content fallbacks
产品图片 MUST 通过语义资源 key 引用；缺失图片 MUST 渲染统一占位，MUST NOT 出现破图；图片容器 MUST 保持稳定比例以避免布局位移。

#### Scenario: Missing product image
- **WHEN** 某型号没有正式产品图
- **THEN** 显示带资源 key 的占位块
- **THEN** 图片区域高度在加载前后一致

#### Scenario: No invented product content
- **WHEN** 页面渲染价格、库存或营销主张
- **THEN** 只使用框架、草稿或参考图中有出处的表述
- **THEN** 无出处的内容保持占位或省略

### Requirement: No-JavaScript and failure fallback
JavaScript 不可用时，系列介绍、四个型号的名称与关键参数摘要、参数表、对比与 CTA MUST 仍可访问；MUST NOT 让选择交互成为获取信息的唯一途径。

#### Scenario: JavaScript disabled
- **WHEN** 禁用 JavaScript 打开 `/products/`
- **THEN** 默认型号与全部型号摘要可见
- **THEN** 详情页、联系等链接仍可点击

#### Scenario: Script initialization fails
- **WHEN** 选择脚本未执行或初始化失败
- **THEN** 页面保持可读，不出现空面板
- **THEN** 用户仍可通过详情链接获取型号信息

### Requirement: Responsive comparison and tables
桌面、平板与手机 MUST 无横向页面溢出；参数表与对比区 MUST 在各自标注容器内重排或横向滚动；触控目标 MUST 不小于 44×44 CSS 像素。

#### Scenario: Mobile layout
- **WHEN** 在 375×812 查看页面
- **THEN** 选择区、详情面板、特性与对比纵向堆叠
- **THEN** 页面本身不横向滚动，表格区域可滚动

#### Scenario: Desktop composition
- **WHEN** 在 1440×900 查看页面
- **THEN** 选择区与详情面板形成清晰的主次分栏
- **THEN** 对比区保持一致的比较标准

### Requirement: Accessible dynamic selection
型号选择 MUST 使用真实按钮或 WAI-ARIA tabs 模式，具有可访问名称、选中态与键盘支持；内容变更 MUST 被辅助技术感知，且 MUST NOT 使焦点意外跳转。

#### Scenario: Screen-reader state
- **WHEN** 屏幕阅读器浏览型号控件
- **THEN** 每个控件报告名称与选中状态
- **THEN** 内容更新区域可被感知

#### Scenario: Reduced motion
- **WHEN** 用户启用 `prefers-reduced-motion`
- **THEN** 选择切换不播放非必要动画
- **THEN** 选中态仍清晰可辨

### Requirement: Closing actions
页尾 MUST 提供主次分明的行动链接：联系选型/样品评估为主，进入型号详情或返回系列概览为辅；链接 MUST 指向注册表中的有效路由。

#### Scenario: Closing CTA destinations
- **WHEN** 用户激活页尾主 CTA
- **THEN** 到达 `/contact/` 且页面可正常使用
- **WHEN** 激活型号详情链接
- **THEN** 到达该型号已注册的详情页
