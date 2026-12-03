# Spec Delta

## MODIFIED Requirements

### Requirement: Placeholder pages are structurally uniform
尚未实现内容的栏目页 MUST 显示栏目标题、一句话目的与占位版块，所有缺失内容 MUST 使用统一占位组件；已实现正式页面的栏目（`/`、`/products/`、`/solutions/`）MUST 渲染其正式页面，MUST NOT 再套用占位骨架。

#### Scenario: Visit a placeholder column
- **WHEN** 访问 `/technology` 等尚未填充的栏目
- **THEN** 页面显示标题与目的说明
- **THEN** 缺失内容以显眼占位呈现，不出现空白版块或破图

#### Scenario: Visit an implemented column
- **WHEN** 访问 `/products/` 或 `/solutions/`
- **THEN** 页面渲染其正式内容结构
- **THEN** 不出现占位页骨架或重复的栏目占位版块
