# contact-page Specification

## Purpose
把 `/contact/` 建成企业联系页：按参考图顺序呈现 Hero、联系方式、在线留言与地图卡片、合作咨询、深色 CTA 与共享 Footer，并把所有不确定内容保留为可配置的待确认项。

## Requirements

### Requirement: Contact page structure and order
`/contact/` MUST 按以下顺序渲染：深色 Hero、`01 联系方式`、`02 在线留言`、`03 合作咨询`、深色 CTA 横幅、深色 Footer；MUST 保留现有顶部导航，MUST NOT 添加参考图之外的模块。

#### Scenario: Full page order
- **WHEN** 访问 `/contact/`
- **THEN** 上述区块按定义顺序出现
- **THEN** 顶部导航保持现状且「联系我们」显示激活态

#### Scenario: One page heading
- **WHEN** 检查渲染后的页面
- **THEN** 恰好存在一个 `h1`，位于 Hero
- **THEN** 各区块标题从 `h2` 开始

#### Scenario: No extra modules
- **WHEN** 检查页面主要区域
- **THEN** 不存在新闻列表、客户案例、FAQ、社交媒体墙、订阅框或额外弹窗

### Requirement: Contact hero
Hero MUST 位于导航下方并横向铺满，深色背景、左侧文字、右侧微孔球体材料主视觉；依次显示英文眉题 `CONTACT US`、中文标题 `联系我们`、描述 `以材料创新，拓展声学边界` 与公司名称；底部 MUST 有短亮蓝装饰线；MUST NOT 添加按钮。

#### Scenario: Hero text order and position
- **WHEN** 查看 Hero
- **THEN** 文本依次为 CONTACT US、联系我们、以材料创新，拓展声学边界、深圳生玑科技有限公司
- **THEN** 文本靠左、主视觉靠右且不与公共导航重叠

#### Scenario: Hero background preview
- **WHEN** 正式微孔材料主视觉尚未交付
- **THEN** 使用 CGI 材料图作为开发预览并明确标注「开发预览 · 非最终素材」
- **THEN** 图片加载失败时保留深色底色，文案仍可读

### Requirement: Contact information and office image
`01 联系方式` MUST 采用左信息、右办公图的双栏布局；左侧 MUST 恰好包含 4 条纵向联系信息，顺序为 `公司地址`、`联系电话`、`邮箱`、`工作时间`；每条 MUST 为左侧线性图标、右侧字段名与字段值；右侧 MUST 为矩形轻微圆角办公前台图片，使用 `object-fit: cover`。

#### Scenario: Four ordered contact rows
- **WHEN** 查看联系方式区
- **THEN** 四条信息按公司地址、联系电话、邮箱、工作时间的顺序纵向排列
- **THEN** 图标在左、字段文字在右，图标尺寸与颜色一致

#### Scenario: Confirmed phone
- **WHEN** 渲染联系电话
- **THEN** 显示 D-29 已确认的 `13675604767`，并可使用 `tel:` 链接
- **THEN** 联系人「杨磊」作为该条第次要信息展示
- **THEN** 不显示参考图中的 `+86 0755 1234 5678`

#### Scenario: Pending address, email and hours
- **WHEN** 完整地址、企业邮箱与工作时间尚未确认
- **THEN** 对应字段值显示待确认占位并保留配置 key
- **THEN** 不显示参考图中的 `info@sejitek.com`，也不猜测门牌、邮箱或办公时间

#### Scenario: Office image placeholder
- **WHEN** 办公前台照片尚未提供
- **THEN** 右侧使用同比例、同圆角占位，不拉伸变形
- **THEN** 不使用无关办公场景或 AI 图片替代

### Requirement: Message form and map card
`02 在线留言` MUST 采用左表单、右地图卡片的双栏布局；表单 MUST 包含姓名、联系电话、公司名称、邮箱地址、留言内容 5 个字段，前两行各 2 个字段并排，留言内容横跨全宽，提交按钮位于表单下方左侧；地图卡片 MUST 显示地图视觉、位置 pin、地址标题与「查看地图」描边按钮。

#### Scenario: Form field layout
- **WHEN** 查看在线留言区
- **THEN** 第一行为姓名与联系电话，第二行为公司名称与邮箱地址，第三行为全宽留言框
- **THEN** 提交按钮为深色矩形并位于表单左下方

#### Scenario: Required-field validation
- **WHEN** 提交时姓名、联系电话、邮箱或留言内容为空，或邮箱/电话格式无效
- **THEN** 在对应字段附近显示可读错误提示，并通过 `aria-describedby` 与 `aria-invalid` 关联
- **THEN** 焦点移动到第一个无效字段，页面不刷新

#### Scenario: Accessible field names
- **WHEN** 使用屏幕阅读器或检查 DOM
- **THEN** 每个输入控件都有可访问的 label，不能只依赖 placeholder

#### Scenario: Unconfirmed submit endpoint
- **WHEN** 表单内容有效但后端接口尚未确认
- **THEN** 拦截默认提交并显示明确状态「提交接口待确认，本次留言未发送」，提供电话联系方式
- **THEN** 不显示「已发送成功」，不发送到猜测的接口，不把内容写入 URL
- **THEN** 处理器保留可替换的 endpoint 配置入口

#### Scenario: Map uses Amap static image when API key + coords ready
- **WHEN** `apiKey`、`lat`、`lng` 三项均为 `ready`
- **THEN** 地图卡片渲染高德静态地图 `<img>` 缩略图（`restapi.amap.com/v3/staticmap`）而非 CSS schematic
- **THEN** 图片上方叠 HTML 定位 pin（复用 ContactIcon），不用服务端 markers 参数（高德 Key 权限限制 `markers` 参数返回 20003）
- **THEN** 标签显示「高德地图 · 实时定位」而非「示意地图」

#### Scenario: Map falls back to OSM free source when coords ready but no Amap key
- **WHEN** 仅 `lat` + `lng` 为 `ready`，`apiKey` 为 `pending`
- **THEN** 地图卡片渲染 OpenStreetMap 静态地图（`staticmap.openstreetmap.de`）
- **THEN** 标签显示「OpenStreetMap 免费地图 · 接入高德 Key 后切高德风格」
- **NOTE** OSM 德国服务器在国内被墙；国内用户可能仍看到 CSS schematic

#### Scenario: Map is CSS schematic when coordinates pending
- **WHEN** `lat` 或 `lng` 为 `pending`
- **THEN** 地图卡片渲染 CSS 绘制的道路 + pin schematic
- **THEN** 标签显示「高德地图 · 实时定位」（保留标签，等坐标就绪自动切换）

#### Scenario: Navigation button builds Amap universal URL
- **WHEN** `lat` + `lng` 为 `ready`
- **THEN** 「查看地图」按钮为可点击 `<a>`，`href` 由 `buildAmapMarkerUrl(lat, lng, name)` 生成
- **THEN** URL 格式为 `https://uri.amap.com/marker?position=lng,lat&name=POI`
- **THEN** 手机端 `uri.amap.com` 自动唤起高德地图 App；桌面端打开高德网页地图
- **THEN** 路由不依赖 API Key（与静态缩略图不同）

#### Scenario: Navigation button disabled when coords pending
- **WHEN** `lat` 或 `lng` 为 `pending`
- **THEN** 按钮为 `<span aria-disabled="true">`，cursor not-allowed
- **THEN** hover tooltip 提示「坐标确认后可跳转」

### Requirement: Cooperation entries
`03 合作咨询` MUST 含编号、标题、英文副标题与一行引导语；下方 MUST 恰好包含 4 项等宽入口，顺序为 `产品咨询`、`商务合作`、`技术支持`、`其他咨询`；每项 MUST 含线性/几何图标、加粗标题、短说明与箭头，整项可点击。

#### Scenario: Four entries in order
- **WHEN** 查看合作咨询区
- **THEN** 四项按产品咨询、商务合作、技术支持、其他咨询排列
- **THEN** 桌面端同一行等宽分布，图标大小、间距与颜色一致

#### Scenario: Entry activation
- **WHEN** 使用鼠标、键盘或触摸点击任一入口
- **THEN** 页面平滑滚动至在线留言表单并将焦点移到姓名输入框
- **THEN** 滚动尊重 `prefers-reduced-motion`
- **THEN** 不跳转到未确认的页面或伪造链接

#### Scenario: Unknown descriptions and icons
- **WHEN** 参考图小字或正式图标库尚未确认
- **THEN** 说明与图标保留配置入口，页面不编造业务承诺
- **THEN** 未确认说明显示待确认占位而非空白

### Requirement: Contact CTA banner
CTA MUST 位于合作咨询之后、Footer 之前，为宽幅圆角深色卡片；左侧 MUST 显示标题、辅助说明与带箭头的描边按钮，右侧 MUST 为深色声学材料纹理；MUST NOT 遮挡 Footer。

#### Scenario: CTA layout
- **WHEN** 查看 CTA
- **THEN** 文案左对齐、纹理在右，横幅不是全屏 Hero
- **THEN** 标题为「让声学更好地服务于未来」，按钮为「立即联系」

#### Scenario: CTA activation
- **WHEN** 点击「立即联系」
- **THEN** 页面平滑滚动至在线留言表单并将焦点移到姓名输入框
- **THEN** 最终目标仍保留配置入口，未确认前不跳转外部地址

### Requirement: Shared footer and authoritative brand
`/contact/` MUST 复用现有深色页面级 Footer，页面 MUST 只有一个 Footer；品牌与版权 MUST 使用项目权威信息「深圳生玑科技有限公司 / shengji / © 2026」，MUST NOT 采用参考图中的「生机科技 / SEJITEK / © 2024」。

#### Scenario: Single shared footer
- **WHEN** 查看页面底部
- **THEN** 仅存在一个深色 Footer，导航、搜索、CN / EN 与版权位置与其它页面级 Footer 一致
- **THEN** 不新增二维码、社交图标或订阅表单

#### Scenario: Pending utility controls
- **WHEN** 搜索、语言切换或最右图标尚未确认
- **THEN** 保留控件外观并禁用交互
- **THEN** 不赋予猜测的搜索或账户行为

### Requirement: Pending-item configuration
每个未确认的图片、文案、联系方式、地图或链接 MUST 有配置入口、`pending` 状态与说明；未确认链接 `href` MUST 为 null；`npm run pending` MUST 能列出联系我们页条目。

#### Scenario: Pending inventory
- **WHEN** 运行 `npm run pending`
- **THEN** 输出联系我们页仍为 pending 的文案、图片、联系方式与链接条目
- **THEN** 条目按「联系我们」页面分组显示

#### Scenario: No fabricated contact data
- **WHEN** 检查页面源码与内容层
- **THEN** 除 D-29 已确认的联系人与电话外，不出现参考图中的示例电话、`sejitek` 邮箱或未确认地址门牌
- **THEN** 未确认项不显示破图图标或空白文本

### Requirement: Responsive content parity
桌面端 MUST 保持联系方式左右双栏、表单与地图并排、合作咨询四项横排；平板 MAY 收缩双栏并将合作咨询改为两列；手机 MUST 纵向堆叠，表单单列、留言框全宽，合作咨询两列或单列；页面 MUST NOT 横向溢出。

#### Scenario: Tablet layout
- **WHEN** 在 768px 宽度查看页面
- **THEN** 内容顺序不变，合作咨询可两列，联系信息与表单字段可读

#### Scenario: Mobile layout
- **WHEN** 在 390px 宽度查看页面
- **THEN** 四条联系信息、5 个表单字段、地图卡片与 4 个合作入口全部存在
- **THEN** 页面无横向滚动，按钮与输入控件可正常操作

### Requirement: Accessibility and motion
页面 MUST 支持键盘访问与清晰焦点；Hero 与 CTA 文字对比 MUST 满足可读性；图片 MUST 有替代文本或作为装饰处理；动画 MUST 尊重 `prefers-reduced-motion`。

#### Scenario: Keyboard use
- **WHEN** 仅使用键盘浏览页面
- **THEN** 导航、表单字段、提交按钮、合作咨询入口与 CTA 按钮均可聚焦且有可见焦点
- **THEN** 合作咨询入口可用 Enter / Space 触发

#### Scenario: Reduced motion
- **WHEN** 系统启用减少动态效果
- **THEN** 平滑滚动降级为立即定位，页面布局不发生位移动画
