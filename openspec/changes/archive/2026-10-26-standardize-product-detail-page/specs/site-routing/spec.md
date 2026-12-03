# Spec Delta

## MODIFIED Requirements

### Requirement: Footer mirrors navigation and reserves legal data
页脚 MUST 按页面类型提供统一实现：首页与 `/products/`、`/solutions/`、`/insights/`、`/about/`、`/contact/` 以及所有产品详情页（`/products/[family]/[grade]/`，即 C1/C2/V1/T1）MUST 使用 `GlobalFooter`（5 项页面导航 + 搜索 / 语言 + 版权 + 政策链接 + 辅助图标）；其余页面（技术与研发、能力与验证、法律页、`/en/`、404）MUST 继续使用默认 Footer（8 项路由入口与法律/联系信息占位）。两类 Footer MUST NOT 在同一页面重复渲染。

#### Scenario: Six content pages use GlobalFooter
- **WHEN** 访问首页、BASS产品、解决方案、新闻与洞察、关于我们或联系我们
- **THEN** 页面只有一份 `GlobalFooter`
- **THEN** Footer 导航为 5 项：BASS产品、解决方案、新闻与洞察、关于我们、联系我们

#### Scenario: Product detail pages use GlobalFooter
- **WHEN** 访问任一产品详情页（C1、C2、V1、T1）
- **THEN** 页面只有一份 `GlobalFooter`
- **THEN** Footer 导航为 5 项，「BASS产品」显示当前栏目高亮

#### Scenario: Other pages keep default footer
- **WHEN** 访问技术与研发、能力与验证、法律页、`/en/` 或 404
- **THEN** 页面继续使用默认 Footer
- **THEN** 默认 Footer 保留 8 项路由入口与法人主体、备案号、联系方式占位

#### Scenario: No duplicate footer
- **WHEN** 检查任一页面 DOM
- **THEN** `footer` 元素数量为 1
- **THEN** 不出现默认 Footer 与 `GlobalFooter` 同时渲染

#### Scenario: Footer content
- **WHEN** 任一默认 Footer 页面渲染
- **THEN** 页脚包含 8 项路由入口
- **THEN** 法人主体、备案号、联系方式按要求显示已知值或占位

#### Scenario: Page-level footer remains six items
- **WHEN** 检查迁移后的六个内容页 Footer
- **THEN** 旧 6 项页面级 Footer 已由 5 项 GlobalFooter 取代
- **THEN** 不再同时渲染旧页面级 Footer 与 GlobalFooter
