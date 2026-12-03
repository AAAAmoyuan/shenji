# Spec Delta

## MODIFIED Requirements

### Requirement: Six pages share one GlobalFooter
首页、`/products/`、`/solutions/`、`/insights/`、`/about/`、`/contact/` 以及所有产品详情页（`/products/acoustic-microspheres/c1/`、`/c2/`、`/v1/`、`/t1/`）MUST 使用同一份 `GlobalFooter` 实现；每个页面 MUST 只渲染一份 Footer；MUST NOT 为这些页面复制多份 Footer 代码。其余页面按修改边界保持现有默认 Footer。

#### Scenario: Six pages use the same footer
- **WHEN** 分别访问六个内容页面
- **THEN** 每页只有一份 `.series-footer` / `GlobalFooter`
- **THEN** 品牌、导航、工具、分隔线、版权、政策链接与辅助图标结构一致

#### Scenario: Product detail pages use the same footer
- **WHEN** 分别访问四个产品详情页（C1、C2、V1、T1）
- **THEN** 每页只有一份 `.series-footer` / `GlobalFooter`
- **THEN** 结构与六个内容页一致，不新增 Footer 变体

#### Scenario: No duplicate footer
- **WHEN** 检查上述页面的 DOM
- **THEN** `footer` 元素数量为 1
- **THEN** 不存在默认 Footer 与 GlobalFooter 同时渲染

#### Scenario: Out-of-scope pages remain unchanged
- **WHEN** 访问 `/technology/`、`/capabilities/`、法律页、`/en/` 或 404
- **THEN** 仍使用原有默认 Footer
- **THEN** 本 change 不修改其页面主体

### Requirement: Footer navigation
第一行中间 MUST 横向显示恰好 5 项导航，顺序为 `BASS产品`、`解决方案`、`新闻与洞察`、`关于我们`、`联系我们`；MUST NOT 添加首页项（品牌 Logo 回首页）；各项 MUST 使用低对比度分隔线，当前项 MUST 有文字状态与短蓝色下划线，MUST NOT 使用大面积色块或按钮背景；链接 MUST 复用现有真实路由；栏目页（`/products/`）在其子页面（产品详情页）上 MUST 保持「BASS产品」高亮。

#### Scenario: Five items in order
- **WHEN** 查看 Footer 导航
- **THEN** 恰好 5 项，顺序为 BASS产品、解决方案、新闻与洞察、关于我们、联系我们
- **THEN** 不出现首页、技术与研发、能力与验证

#### Scenario: Current page highlight
- **WHEN** 访问 `/products/` 或任一产品详情页（C1、C2、V1、T1）
- **THEN** 「BASS产品」显示激活文字与短蓝线
- **WHEN** 访问 `/solutions/`、`/insights/`、`/about/`、`/contact/`
- **THEN** 分别高亮对应项
- **WHEN** 访问首页
- **THEN** 不强制高亮任何 Footer 导航项

#### Scenario: Real routes
- **WHEN** 使用键盘激活任一 Footer 导航项
- **THEN** 进入对应真实页面
- **THEN** 不产生重复路由或空链接
