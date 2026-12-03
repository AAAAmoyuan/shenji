# design system Specification

## Purpose

以设计令牌和少量无内容的基础组件统一全站的视觉与布局语言，使配色、字级、间距和组件样式可以在不改页面结构的前提下整体替换。

## Requirements

### Requirement: Tokens are the single styling source
全站视觉值 MUST 通过语义化设计令牌提供，页面与组件 MUST NOT 直接写死颜色、字号、间距与断点数值。

#### Scenario: Component uses tokens
- **WHEN** 检查任一基础组件的样式
- **THEN** 其颜色、字号、间距均引用令牌变量
- **THEN** 不存在硬编码的十六进制颜色值

#### Scenario: Token value changes propagate
- **WHEN** 修改某个语义令牌的值
- **THEN** 所有引用该令牌的组件同步变化，无需逐处修改

### Requirement: Provisional design tokens are replaceable
在配色与字体尚未最终确定时，令牌 MUST 提供可运行的临时值，并集中在一个可替换的定义处；替换令牌 MUST NOT 要求改动组件。

#### Scenario: Replace palette wholesale
- **WHEN** 设计方给出最终配色
- **THEN** 只需替换令牌定义中的色值
- **THEN** 所有页面与组件自动使用新配色

### Requirement: Typographic and spacing scales
系统 MUST 提供有限的字级、行高、间距与断点阶梯，供页面组合使用。

#### Scenario: Responsive layout uses breakpoints
- **WHEN** 视口从一个断点跨到另一个断点
- **THEN** 使用断点令牌的布局按定义切换，不依赖页面自定义媒体查询阈值

### Requirement: Container and Section primitives
系统 MUST 提供 Container 与 Section 两个无内容布局组件，负责最大宽度、水平留白与纵向节奏。

#### Scenario: Section composes a page block
- **WHEN** 页面使用 Section 包裹一个版块
- **THEN** 版块获得统一的纵向间距与可选的标题区域
- **THEN** 版块内容不写入 Section 组件本身

### Requirement: Button and Link states
Button 与 Link MUST 覆盖默认、悬停、键盘聚焦与禁用状态，并保持可读的对比度。

#### Scenario: Keyboard focus is visible
- **WHEN** 用户用键盘 Tab 聚焦到按钮或链接
- **THEN** 出现清晰可见的聚焦轮廓，且不因 `outline: none` 消失

#### Scenario: Disabled action is not clickable
- **WHEN** 按钮处于禁用状态
- **THEN** 它不可被激活，并向辅助技术暴露禁用语义

### Requirement: Responsive Table
Table 组件 MUST 使用语义化表格结构，并在窄视口提供可用的浏览方式，不得裁剪内容或造成页面横向溢出。

#### Scenario: Wide table on mobile
- **WHEN** 表格列宽超过移动端视口
- **THEN** 表格区域内部可横向滚动
- **THEN** 页面本身不产生横向滚动

#### Scenario: Table has header semantics
- **WHEN** 表格渲染
- **THEN** 列标题使用表头单元格语义，并可关联到数据单元格
