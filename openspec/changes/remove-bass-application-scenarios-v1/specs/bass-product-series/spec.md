# Spec Delta

## MODIFIED Requirements

### Requirement: Product series row structure
三个系列 MUST 复用同一行组件，并按**左文字 / 右材料图**的两列结构渲染；每行 MUST 包含系列代码、产品名称、特点描述、两行说明、查看详情入口、材料图与图注。系列行 MUST NOT 渲染「典型应用场景」标题、箭头或应用卡片；桌面端 MUST NOT 改为轮播。

#### Scenario: Three rows share structure
- **WHEN** 查看 C-BASS、V-BASS、T-BASS 三行
- **THEN** 每行都包含系列代码、产品名称、特点描述、两行说明、查看详情入口、材料图与图注
- **THEN** 每行都不包含应用场景标题或应用卡片

#### Scenario: Two-column desktop layout
- **WHEN** 在 1440px 视口查看任一系列行
- **THEN** 文案在左、材料图在右，两者并排且不重叠
- **THEN** 材料图保持 3:4 竖幅比例，不被裁切

#### Scenario: Stacked mobile layout
- **WHEN** 在 390px 视口查看任一系列行
- **THEN** 材料图位于文案下方并占满可用宽度
- **THEN** 页面无横向溢出

#### Scenario: No application block
- **WHEN** 统计页面上 `.series-card` 元素
- **THEN** 数量为 0
- **THEN** 页面文本中不出现「典型应用场景」

### Requirement: Series content and order
三个系列的代码顺序 MUST 为 C-BASS、V-BASS、T-BASS；每行 MUST 使用对应的系列文案与材料图（C-BASS / V-BASS 球形材料图，T-BASS 薄片材料图），查看详情入口 MUST 分别指向 `/products/acoustic-microspheres/c-series/`、`/v1/`、`/t1/`。

#### Scenario: Series order
- **WHEN** 依次读取三行的系列代码
- **THEN** 顺序为 C-BASS、V-BASS、T-BASS

#### Scenario: Detail links
- **WHEN** 读取三行的「查看详情」链接目标
- **THEN** 依次为 c-series、v1、t1 的详情路由

#### Scenario: Material images
- **WHEN** 查看任一系列行的材料图
- **THEN** 渲染真实产品摄影（非空占位）
- **THEN** 图注依次为「C-BASS 球形碳球」「V-BASS 球形碳球」「T-BASS 薄片材料」
