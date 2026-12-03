# Spec Delta

## MODIFIED Requirements

### Requirement: Footer mirrors navigation and reserves legal data
页脚 MUST 按页面类型提供统一实现：首页与 `/products/`、`/solutions/`、`/insights/`、`/about/`、`/contact/` 以及所有产品详情页（`/products/acoustic-microspheres/c-series/`、`/v1/`、`/t1/`）MUST 使用 `GlobalFooter`；其余页面继续使用默认 Footer。

#### Scenario: Product detail pages use GlobalFooter
- **WHEN** 访问任一产品详情页（C系列、V1、T1）
- **THEN** 页面只有一份 `GlobalFooter`
- **THEN** Footer 导航为 5 项，「BASS产品」显示当前栏目高亮

#### Scenario: Other pages keep default footer
- **WHEN** 访问技术与研发、能力与验证、法律页、`/en/` 或 404
- **THEN** 页面继续使用默认 Footer
