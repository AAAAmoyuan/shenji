# content model Specification

## Purpose

定义全站统一的页面级内容模型：页面、版块与条目共享同一状态约定，中文内容与预留英文字段分离，并让内容访问层可在将来整体替换为 CMS 而不影响页面组件。

## Requirements

### Requirement: Page-level content model
每个一级页面 MUST 由页面记录描述，至少包含 `id`、`path`、`title`、`purpose` 与有序的 `sections`；每个版块 MUST 由有序的内容条目组成。

#### Scenario: Page record is complete
- **WHEN** 读取任一已注册页面
- **THEN** 返回其 id、路径、标题、目的与版块列表
- **THEN** 版块顺序与页面定义一致

#### Scenario: Unknown page is rejected
- **WHEN** 请求一个未注册的页面 id
- **THEN** 内容访问层返回明确错误，而不是空页面或伪造数据

### Requirement: Entries keep the C1 status contract
页面内容条目 MUST 继续使用 `key / value / status / note`，状态 MUST 为 `pending` 或 `ready`；`pending` 条目 MUST 渲染占位。

#### Scenario: Pending entry in a page section
- **WHEN** 某页面版块包含 `status: pending` 的条目
- **THEN** 该条目渲染占位形态
- **THEN** 页面其余 `ready` 条目正常渲染

#### Scenario: Page completeness is derivable
- **WHEN** 查询任一页面的完成情况
- **THEN** 能列出该页面全部 `pending` 条目，无需读取渲染结果

### Requirement: No invented public content
标记为 `pending` 的条目 MUST NOT 输出未经来源确认的企业事实；占位文案不得伪装成正式内容。

#### Scenario: Missing fact stays pending
- **WHEN** 某个企业事实在草稿与搭建框架中都没有来源
- **THEN** 该条目保持 `pending`，页面显示 key 或「待补充」

### Requirement: English fields are reserved, not rendered
每条可翻译条目 MUST 预留英文字段及其独立状态；本能力 MUST NOT 输出英文正文或生成英文内容页。

#### Scenario: Chinese page ignores English slot
- **WHEN** 中文页面渲染
- **THEN** 不读取英文字段，也不显示英文占位
- **THEN** 英文字段保持可被后续 change 填充

### Requirement: Content access is abstracted
页面 MUST 只通过内容访问层读取内容，MUST NOT 直接引用具体内容模块或写死文案。

#### Scenario: Replace data source
- **WHEN** 将来把本地内容实现替换为 CMS 实现
- **THEN** 页面与组件无需修改
- **THEN** 页面级模型与状态语义保持不变

### Requirement: Route registry is the single source
路由、页面名称、所属页面 id 与未来互链关系 MUST 记录在单一注册表中；导航、站点地图与页面生成 MUST 从该注册表派生。

#### Scenario: Add a route once
- **WHEN** 在注册表中新增一条路由
- **THEN** 导航与站点地图同步出现该路由
- **THEN** 不需要在多个文件重复维护

#### Scenario: Cross-link metadata is available
- **WHEN** 后续产品、解决方案、技术页面需要按 R1–R6 建立内部链接
- **THEN** 可直接从注册表读取目标关系，而无需改动模型结构
