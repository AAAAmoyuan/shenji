# Spec Delta

## MODIFIED Requirements

### Requirement: Specs section uses left-right two-column layout with three summary items and six-row table

规格表 MUST 为**多产品对比表**，行数固定 10 行（产品特性、ΔF0、比表面积、水分含量、堆密度、硅铝质量比、尺寸定制、模组材质、隔离网、产品应用场景），列数根据产品数量动态：C 系列合并页 MUST 为 3 列（参数名 / C2 / C1），V1 和 T1 独立页 MUST 为 2 列（参数名 / 参数值）。左侧三规格摘要项保持不变。参数缺失（如 T1 的模组材质）MUST 显示"—"而非"待确认"，因为"—"表示该型号不适用该项，不是数据待补。

#### Scenario: C-series specs table has three columns
- **WHEN** 访问 `/products/acoustic-microspheres/c-series/`
- **THEN** 规格表为 10 行 × 3 列（参数名 / C2 / C1）
- **THEN** 表头显示 "C-BASS C2" 和 "C-BASS C1"

#### Scenario: V1 and T1 specs table has two columns
- **WHEN** 访问 `/products/acoustic-microspheres/v1/` 或 `/t1/`
- **THEN** 规格表为 10 行 × 2 列（参数名 / 参数值）
- **THEN** 表头显示对应系列名称（"V-BASS V1"、"T-BASS T1"）

#### Scenario: Specs table is exactly ten rows
- **WHEN** 检查任一规格表
- **THEN** 恰好 10 行：产品特性、ΔF0、比表面积、水分含量、堆密度、硅铝质量比、尺寸定制、模组材质、隔离网、产品应用场景

#### Scenario: Applicable-but-missing param shows dash
- **WHEN** 某型号某参数不适用（如 T1 的模组材质、隔离网）
- **THEN** 该单元格显示"—"
- **THEN** 不显示"待确认"或空白

### Requirement: Related products section shows exactly four cards including current product

相关产品卡 MUST 基于新的路由集合（c-series / v1 / t1）重新配置：三张卡片分别为 C-BASS 系列（C1+C2 合并入口）、V-BASS V1、T-BASS T1，共三张而非四张。

#### Scenario: Three related product cards
- **WHEN** 查看任一产品详情页的相关产品系列区
- **THEN** 恰好三张卡片：C-BASS 系列、V-BASS V1、T-BASS T1
- **THEN** C-BASS 系列卡的描述和标题体现 C1+C2 合并

#### Scenario: Cards link to updated detail pages
- **WHEN** 点击 C-BASS 相关卡
- **THEN** 跳转到 `/products/acoustic-microspheres/c-series/`
- **WHEN** 点击 V-BASS 或 T-BASS 相关卡
- **THEN** 跳转对应 `/v1/` 或 `/t1/`

### Requirement: Product detail configuration model

`ProductDetailConfig` MUST 支持多产品合并页：配置增加 `products: ProductDetailSubConfig[]`，每个子配置包含 `slug`、`model`、`eyebrow`、规格值、应用场景等差异化字段。规格值 MUST 使用真实数据（来自业务方正式规格表）；`deltaF0`、`specificSurfaceArea`、`moistureContent`、`tapDensity`、`siAlRatio`、`dimension`、`moduleMaterial`、`isolationMesh`、`application` 为规格表的 10 行字段，`productCharacteristic`（产品特性）为第一行。

#### Scenario: C-series config has two sub-products
- **WHEN** 读取 c-series 产品配置
- **THEN** `products` 数组有两项：C2 和 C1
- **THEN** 每项规格值来自真实表格数据

#### Scenario: V1 and T1 configs have one sub-product each
- **WHEN** 读取 v1 或 t1 产品配置
- **THEN** `products` 数组各有一项
- **THEN** 规格表渲染为 10 行 × 2 列

#### Scenario: Real spec data replaces pending
- **WHEN** 检查产品详情页的规格值
- **THEN** C1/C2/V1/T1 的所有适用参数都显示真实数值
- **THEN** 不再出现"待确认"的规格行

#### Scenario: Unavailable param shows dash
- **WHEN** 某型号某参数在规格表中标记为 "—"（如 T1 的模组材质、隔离网）
- **THEN** 配置值为 `null` 或空字符串，组件渲染为 "—"
- **THEN** 不触发 pending 机制
