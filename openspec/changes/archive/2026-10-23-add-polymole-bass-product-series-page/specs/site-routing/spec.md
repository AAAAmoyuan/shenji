# Spec Delta

## MODIFIED Requirements

### Requirement: Navigation updates the URL
点击任一主导航项 MUST 将地址栏更新为目标页面 URL，并渲染对应页面内容。

#### Scenario: Click a nav item
- **WHEN** 用户点击「Bass产品」
- **THEN** URL 变为 `/products/`
- **THEN** 主内容区显示 BASS 产品系列页面

#### Scenario: Products label consistency
- **WHEN** 任一页面渲染主导航、页脚导航或页面标题
- **THEN** `/products/` 的展示名称一致为「Bass产品」
- **THEN** 不出现「产品与材料」作为该栏目名称
