# Spec Delta

## MODIFIED Requirements

### Requirement: Six pages share one GlobalFooter
首页、`/products/`、`/solutions/`、`/insights/`、`/about/`、`/contact/` 以及所有产品详情页（`/products/acoustic-microspheres/c-series/`、`/v1/`、`/t1/`）MUST 使用同一份 `GlobalFooter` 实现。

#### Scenario: Product detail pages use the same footer
- **WHEN** 分别访问 C 系列、V1、T1 产品详情页
- **THEN** 每页只有一份 `.series-footer` / `GlobalFooter`
- **THEN** 结构与六个内容页一致

### Requirement: Footer navigation
栏目页（`/products/`）在其子页面（产品详情页）上 MUST 保持「BASS产品」高亮。

#### Scenario: Current page highlight
- **WHEN** 访问 `/products/` 或任一产品详情页（C系列、V1、T1）
- **THEN** 「BASS产品」显示激活文字与短蓝线
