# placeholder system Specification

## Purpose

把「先占位、将来替换」做成全站唯一机制：用键与状态描述可替换内容，用语义注册表管理资源，并随时导出尚未补齐的清单。

## Requirements

### Requirement: Replaceable values carry key and status
每个可替换的内容值 MUST 表示为包含 `key`、`value`、`status`、`note` 的记录，`status` 取值 MUST 为 `pending` 或 `ready`。

#### Scenario: Pending value renders placeholder
- **WHEN** 某内容记录的 `status` 为 `pending`
- **THEN** 页面渲染占位形态，而不是空值或 `value` 中的草稿文本

#### Scenario: Ready value renders content
- **WHEN** 某内容记录的 `status` 为 `ready`
- **THEN** 页面渲染其 `value`

### Requirement: Assets are referenced by semantic key
图片与文档 MUST 通过语义 key 引用，key 到具体路径的映射 MUST 集中在资源注册表中；组件 MUST NOT 直接引用带文件名的资源路径。

#### Scenario: Replace an image
- **WHEN** 新的正式图片就位
- **THEN** 只修改注册表中的一个映射
- **THEN** 所有引用该 key 的位置同步更新

#### Scenario: Missing registry entry fails build
- **WHEN** 代码引用了注册表中不存在的资源 key
- **THEN** 构建失败并报告该 key

### Requirement: Placeholders are conspicuous and uniform
占位 MUST 在所有环境中同样显眼，至少展示内容 key 或「待补充」标签，且 MUST 覆盖图片、文本、数字、列表、文档与 LOGO 六种形态。

#### Scenario: Image placeholder
- **WHEN** 图片资源处于 `pending`
- **THEN** 渲染与版块基调一致的纯色块，并显示 key 与「待补充」
- **THEN** 不出现破图图标

#### Scenario: Text and number placeholders
- **WHEN** 文本或数字处于 `pending`
- **THEN** 渲染带明显底色的占位块，并显示 key 或「待补充」

#### Scenario: LOGO placeholder
- **WHEN** LOGO 尚未提供
- **THEN** 渲染固定尺寸的空框并标注尺寸
- **THEN** 不显示任何临时品牌名

### Requirement: Placeholder behavior does not depend on environment
占位呈现 MUST NOT 依据开发 / 生产环境切换；生产构建中的 `pending` 内容同样显眼。

#### Scenario: Production build keeps placeholders
- **WHEN** 以生产模式构建且存在 `status: pending` 的内容
- **THEN** 输出中仍呈现完整占位样式与标签

### Requirement: Pending inventory can be exported
系统 MUST 提供一条命令，列出所有 `status: pending` 的内容 key、资源 key 及其所在页面或模块。

#### Scenario: Export pending list
- **WHEN** 开发者运行待补清单命令
- **THEN** 终端输出按页面分组的 pending 条目
- **THEN** 当不存在 pending 条目时明确报告为空

### Requirement: Replacement does not touch components
补齐内容 MUST 只通过修改内容记录或资源注册表完成，不得要求修改渲染组件。

#### Scenario: Fill a pending text
- **WHEN** 业务方提供某条缺失文案
- **THEN** 更新该内容记录的 `value` 并将 `status` 置为 `ready`
- **THEN** 页面自动从占位切换为正文
