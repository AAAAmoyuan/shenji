# Spec: product-detail-page

## ADDED Requirements

### Requirement: Specs table defaults to 5 visible rows

产品详情页规格对比表 MUST 默认只显示前 5 行（核心参数：产品特性 / ΔF0 / 堆密度 / 含水率 / Si-Al 比），第 6–10 行（尺寸、模组材质、隔离网、应用场景等）MUST 通过 CSS `display:none` 隐藏，HTML MUST 完整渲染所有行以保持可访问性与搜索引擎可爬取。

#### Scenario: Default collapsed state
- **WHEN** 访问任一产品详情页且规格表 ≥ 6 行
- **THEN** 视觉上只显示前 5 行
- **AND** 右下角有 toggle 按钮可见

#### Scenario: All rows rendered in HTML
- **WHEN** 检查 DOM
- **THEN** tbody 内所有 `specLabels` 对应的 tr 均存在
- **AND** 折叠由 CSS 控制而非缺省渲染

### Requirement: Expand/collapse toggle button

表格卡片右下角 MUST 有 toggle 按钮，含 3 横线 SVG icon + 文字标签（"展开全部" / "收起全部"）。按钮 MUST 支持键盘点击（Enter / Space），MUST 有 `aria-expanded` 状态与 `aria-label`。

#### Scenario: Expand action
- **WHEN** 点击 toggle 按钮（默认 collapsed）
- **THEN** tbody `aria-expanded` 变为 `true`
- **THEN** 所有 10 行可见
- **THEN** 按钮文字变为"收起全部"
- **THEN** SVG icon 旋转 180°

#### Scenario: Collapse action
- **WHEN** 再次点击 toggle（已 expanded）
- **THEN** tbody `aria-expanded` 变回 `false`
- **THEN** 恢复 5 行可见
- **THEN** 按钮文字回到"展开全部"
- **THEN** SVG icon 复位

#### Scenario: ≤ 5 rows → button hidden
- **WHEN** 规格表总行数 ≤ 5
- **THEN** 按钮自动隐藏（`display:none`）
- **AND** tbody 默认 `aria-expanded="true"` 确保所有行可见

### Requirement: SPA navigation resets toggle state

Astro View Transitions SPA 导航时，新页面的 toggle MUST 初始化到默认 collapsed 状态（5 行），不保留上一页的 expanded 状态。

#### Scenario: SPA nav between product pages
- **WHEN** 从 C-BASS（已展开 10 行）SPA 跳转到 V-BASS
- **THEN** V-BASS 规格表默认显示 5 行
- **THEN** 按钮为 collapsed 态
