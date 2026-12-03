# Spec Delta

## MODIFIED Requirements

### Requirement: Specs section uses left-right two-column layout with three summary items and expandable specs table

产品规格区 MUST 为浅蓝白色区块；桌面端 MUST 采用左右双栏布局：左侧渲染区块标题（英文眉题 `PRODUCT SPECIFICATIONS` + 中文标题 `产品规格`）+ 产品简介 + **恰好三个规格摘要项**（每项由浅蓝色圆形图标底 + 标题 + 说明组成，项目之间以细浅蓝竖线分隔）；右侧渲染**规格表格**（参数名称列 + 每个产品型号一列，使用细浅蓝分隔线）。表格默认可折叠：默认显示前 5 行核心参数，其余行通过表格下方的展开按钮展开。参数缺失时 MUST 显示"待确认"，不得显示 undefined、null 或空白。

#### Scenario: Specs section layout
- **WHEN** 访问任一产品详情页并查看规格区
- **THEN** 左侧有标题、简介和 3 个摘要项
- **THEN** 右侧有参数列与各型号列的规格表格
- **THEN** 左侧与右侧顶部对齐

#### Scenario: Summary items are exactly three
- **WHEN** 检查规格摘要项
- **THEN** 恰好三项：材料类型、适用频段、测试标准
- **THEN** 每项有图标、标题、说明

#### Scenario: Specs table default shows 5 rows
- **WHEN** 检查规格表格（JavaScript 可用）
- **THEN** 默认只显示前 5 行
- **THEN** HTML 完整渲染所有行，折叠由 CSS 控制

#### Scenario: Mobile table fits viewport
- **WHEN** 在 390px 视口查看规格表
- **THEN** 参数列与各型号列同屏展示，页面无横向溢出
- **THEN** 不出现被裁切的列

#### Scenario: Missing param shows pending text
- **WHEN** 某参数值未在产品配置中提供
- **THEN** 该行参数值显示"待确认"
- **THEN** 不出现 undefined 或空白

### Requirement: Specs table expand/collapse toggle button

展开控件 MUST 位于表格卡片下方（不是浮在表格角落），形态为至少 44px 高的按钮，含可见文字标签（"展开全部参数" / "收起参数"）与方向图标；MUST 支持键盘 `Enter` / `Space`；MUST 在按钮上提供 `aria-expanded` 与 `aria-controls`，折叠状态 MUST 由 `tbody` 的数据属性驱动，MUST NOT 在 `tbody` 上写 `aria-expanded`。

#### Scenario: Expand action
- **WHEN** 点击展开按钮（默认折叠）
- **THEN** 全部规格行可见
- **THEN** 按钮文字变为"收起参数"，`aria-expanded` 变为 `true`
- **THEN** 方向图标旋转 180°

#### Scenario: Collapse action
- **WHEN** 再次点击按钮（已展开）
- **THEN** 恢复前 5 行可见
- **THEN** 按钮文字回到"展开全部参数"，`aria-expanded` 变为 `false`
- **THEN** 图标复位

#### Scenario: No overlap with table content
- **WHEN** 表格处于折叠态
- **THEN** 单元格内容完整显示，不被控件遮挡或裁切
- **THEN** 表格卡片保持完整矩形，无斜切或缺口

#### Scenario: ≤ 5 rows → control hidden
- **WHEN** 规格表总行数 ≤ 5
- **THEN** 整块展开控件隐藏，不留下空白占位
- **THEN** 所有行直接可见

#### Scenario: Works without JavaScript
- **WHEN** 浏览器禁用 JavaScript
- **THEN** 所有规格行直接可见
- **THEN** 展开控件不渲染为不可用按钮

#### Scenario: SPA navigation resets toggle state
- **WHEN** 通过客户端路由从一个产品页跳到另一个
- **THEN** 新页面的规格表回到默认折叠状态（5 行）
- **THEN** 不保留上一页的展开状态
