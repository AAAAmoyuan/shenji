# home page Specification

## Purpose

定义首页六个核心区的结构、内容来源、交互与响应式行为，并通过组件注册与唯一 `h1` 约束保证首页可组合、可替换、可验证。

## Requirements

### Requirement: Homepage composition and order
首页 MUST 由组件注册表与有序配置组合，核心区顺序为：Hero、企业实力数据带、产品与材料、解决方案、技术与研发、关于我们；页脚由全站布局提供。

#### Scenario: Render core sections
- **WHEN** 访问 `/`
- **THEN** 六个核心区按定义顺序出现
- **THEN** 全站页脚正常显示

#### Scenario: Unknown component id
- **WHEN** 配置引用注册表中不存在的组件 id
- **THEN** 构建失败并报告该 id

### Requirement: Single page heading
首页 MUST 有且仅有一个 `h1`，由被声明为标题组件的 Hero 提供；其他区 MUST 使用 `h2` 或更低层级。

#### Scenario: Heading count
- **WHEN** 构建后的首页 HTML 被检查
- **THEN** 恰好存在一个 `h1`
- **THEN** 其余区标题从 `h2` 开始

### Requirement: Hero section
Hero MUST 使用全幅背景轮播作为装饰层，并在其上以更高层级渲染眉题、两行主标题、描述与双 CTA；主 CTA 指向 `/products/`，次 CTA 指向 `/solutions/`；MUST NOT 使用右侧图片分栏。

#### Scenario: Text above background
- **WHEN** 在桌面或手机查看 Hero
- **THEN** 背景图铺满首屏
- **THEN** 眉题、标题、描述和 CTA 位于背景之上且清晰可读

#### Scenario: Hero CTAs
- **WHEN** 用户点击两个 CTA
- **THEN** 分别到达 `/products/` 与 `/solutions/`

#### Scenario: No screenshot background
- **WHEN** 检查 Hero 实现
- **THEN** 标题、文案、按钮、产品标注均为真实 HTML
- **THEN** 整张首页截图不被用作背景

### Requirement: Hero background carousel
Hero MUST 轮播至少 3 张材料背景图并自动切换；MUST 提供暂停 / 播放控制；MUST 在减少动态效果或 JavaScript 不可用时保持首张背景与全部文字可用。

#### Scenario: Auto rotation
- **WHEN** Hero 在默认动态设置下显示
- **THEN** 背景按固定间隔切换
- **THEN** 显示当前序号

#### Scenario: Pause and play
- **WHEN** 用户激活暂停控制
- **THEN** 背景停止切换，按钮状态与标签更新
- **WHEN** 用户再次激活
- **THEN** 恢复轮播

#### Scenario: Reduced motion and no JavaScript
- **WHEN** 系统启用减少动态效果或 JavaScript 被禁用
- **THEN** 首张背景保持可见
- **THEN** 文字、CTA 与页面导航仍可用

### Requirement: Metrics strip
数据带 MUST 展示恰好 6 个指标，每个指标 MUST 有可追溯出处；MUST NOT 使用参考图中未决的基地数量或未核验数字。

#### Scenario: Sourced metrics
- **WHEN** 数据带渲染
- **THEN** 显示 2017、3亿+ 研发投入、2亿+ 设备投入、700+ 批次、10亿+ 销售、5年稳定供货
- **THEN** 研发投入与设备投入分别标注

#### Scenario: Mobile metrics
- **WHEN** 在手机视口查看数据带
- **THEN** 指标以两列网格排列
- **THEN** 收尾入口可见且可点击

### Requirement: Product category showcase
产品区 MUST 包含栏目介绍与 3 张产品分类卡：新型显示材料、集成电路材料、声学功能微球；每张卡片 MUST 整卡可点击并有清晰焦点态。

#### Scenario: Product cards
- **WHEN** 产品区渲染
- **THEN** 三张卡片标题与英文名可见
- **THEN** 缺失图片显示占位，而不是虚构材料图

#### Scenario: Card interaction
- **WHEN** 用户用鼠标或键盘激活卡片
- **THEN** 进入 `/products/`
- **THEN** 悬停时图片轻微放大、箭头位移，标题不抖动

### Requirement: Solution showcase
解决方案区 MUST 包含栏目介绍与 3 张编号场景卡（显示、半导体、声学），编号仅作视觉秩序，不代表排名；卡片链接到 `/solutions/`。

#### Scenario: Solution cards
- **WHEN** 解决方案区渲染
- **THEN** 01 / 02 / 03 与三个场景标题可见
- **THEN** 点击卡片进入解决方案栏目

#### Scenario: Dark band
- **WHEN** 方案区显示
- **THEN** 使用深色分区与产品区形成对比
- **THEN** 手机端改为单列，不强行压缩三列

### Requirement: R&D process
研发区 MUST 展示六个阶段：材料设计、配方开发、实验验证、分析测试、中试平台、量产；桌面横向、手机纵向，并提供 `/technology/` 入口。

#### Scenario: Six stages
- **WHEN** 研发区渲染
- **THEN** 六个阶段标题、英文名与说明均出现
- **THEN** 阶段之间由连接线或节点关系表达流程

#### Scenario: Mobile process
- **WHEN** 在手机视口查看研发区
- **THEN** 流程改为纵向时间线
- **THEN** 不出现横向溢出

### Requirement: Company overview
公司概览 MUST 使用单张全幅背景图（非轮播）作为装饰层，并在其上以更高层级渲染公司简介、CTA 与 3 项能力摘要；背景可用 CGI 材料图临时示意，但 MUST 明确标注基地实景待补充；MUST NOT 使用 AI 建筑图。

#### Scenario: Background with overlay
- **WHEN** 公司区渲染
- **THEN** 背景图铺满该区，简介、CTA 与能力摘要位于背景之上
- **THEN** 背景不是轮播，也不占用独立侧栏

#### Scenario: Background provenance
- **WHEN** 尚无真实基地照片
- **THEN** 页面明确标注“背景为材料视觉示意；基地实景待补充”
- **THEN** 不使用 AI 生成建筑冒充真实设施

#### Scenario: Layout shift
- **WHEN** 视口从桌面变为手机
- **THEN** 简介与能力摘要改为纵向
- **THEN** 背景保持 cover，文字不被裁切

### Requirement: Content truthfulness
首页 MUST NOT 编造企业事实、客户、参数或能力；参考图设计文案 MUST 在内容记录中标注来源；缺失内容 MUST 渲染显眼占位。

#### Scenario: Pending content
- **WHEN** 某项内容尚未确认
- **THEN** 该条目保持 `pending` 或明确占位
- **THEN** 不出现虚构数字、客户名或 AI 建筑图

### Requirement: Responsive and accessible
首页 MUST 复用响应式与无障碍基线：所有视口无横向溢出、固定顶栏不遮挡内容、触控目标 ≥44px、图片有 alt、减少动态效果下动画关闭。

#### Scenario: Viewport matrix
- **WHEN** 在 320px 至 1920px 的规定视口打开首页
- **THEN** 无横向滚动
- **THEN** 顶栏不遮挡 Hero 标题或按钮

#### Scenario: Reduced motion
- **WHEN** 系统启用减少动态效果
- **THEN** 卡片缩放与箭头位移关闭或显著减弱
- **THEN** 所有链接仍可用

### Requirement: Routing integration
首页 MUST 作为普通路由参与客户端导航：直达、刷新、前进 / 后退与 tab 切换正常，首页 tab 激活态正确。

#### Scenario: Direct load and refresh
- **WHEN** 直接打开或刷新 `/`
- **THEN** 首页六个核心区正常渲染
- **THEN** 首页 tab 为激活状态
