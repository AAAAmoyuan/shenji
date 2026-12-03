# Spec Delta

## MODIFIED Requirements

### Requirement: Solutions page structure and order
`/solutions/` MUST 按以下顺序渲染八个区域：Hero、产品原理、**声学表现**、材料优势、应用场景、产品系列、工程支持与合作、Footer；MUST 保留现有顶部导航。声学表现区块由业务方提供的参考图（声学表现折线图）明确要求，是本 change 新增的合法区块。

#### Scenario: Full page order
- **WHEN** 访问 `/solutions/`
- **THEN** 八个区域按定义顺序出现
- **THEN** 声学表现区块紧接产品原理、位于材料优势之前
- **THEN** 顶部导航保持现状且「解决方案」激活态正常

#### Scenario: One page heading
- **WHEN** 检查渲染后的页面
- **THEN** 恰好存在一个 `h1`，位于 Hero
- **THEN** 其余区块标题从 `h2` 开始

#### Scenario: No extra modules
- **WHEN** 检查页面主要区域
- **THEN** 不存在客户案例、新闻、统计、表单、弹窗或额外 CTA 等参考图外模块
- **THEN** 声学表现区块（业务方明确要求）不属于此限制
