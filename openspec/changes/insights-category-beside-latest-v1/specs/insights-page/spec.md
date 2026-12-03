# Spec Delta

## MODIFIED Requirements

### Requirement: Page section order
`/insights/` MUST 按以下顺序渲染：深色 Hero、面包屑、**全宽精选资讯卡**、**分类列表 + 最新资讯（并排）**、专题洞察标题行与 3 张专题卡、深色 CTA、深色 Footer；MUST 保留现有顶部导航，MUST NOT 添加参考图之外的模块。

#### Scenario: Section order
- **WHEN** 访问 `/insights/`
- **THEN** 自上而下依次是 Hero、面包屑、精选卡、分类+最新资讯、专题洞察、CTA、Footer
- **THEN** 精选卡独占一行，不与分类栏并排

### Requirement: Category column and latest news share one row
内容分类 MUST 位于「最新资讯」区块内、资讯卡列表的左侧，并与「最新资讯」标题处于同一水平线（顶部偏差 MUST ≤ 8px）。分类 MUST 恰好 4 项：`全部资讯`、`企业动态`、`技术洞察`、`应用实践`，每项右侧有向右箭头；`全部资讯` MUST 默认选中；MUST NOT 添加计数、图标或二级菜单。

#### Scenario: Category sits beside latest news
- **WHEN** 在桌面视口查看「最新资讯」区域
- **THEN** 左侧显示 4 项分类列表，右侧显示标题行与资讯卡
- **THEN** 分类标题与「最新资讯」标题顶端对齐
- **THEN** 分类栏整体位于标题左侧，不覆盖卡片

#### Scenario: Filtering still drives the cards
- **WHEN** 点击任一分类
- **THEN** 选中态立即更新，「最新资讯」只显示该分类的卡片
- **THEN** 分类按钮的 `aria-pressed` 与 live region 文案同步更新

#### Scenario: Stacked below desktop
- **WHEN** 视口窄于 1024px
- **THEN** 分类栏堆叠在「最新资讯」上方，仍为单列
- **THEN** 页面无横向溢出

### Requirement: Latest news grid
`最新资讯` 区域 MUST 含中文标题、英文副标签 `LATEST NEWS`、右侧 `查看更多资讯` 与箭头；下方 MUST 恰好 4 张资讯卡，顺序固定；桌面因左侧有分类栏 MUST 使用**两列**（2×2），平板两列、手机单列；每张卡 MUST 含统一高度图片、分类标签、标题、摘要、日期、右下角「阅读详情」与箭头。

#### Scenario: Desktop two-column cards
- **WHEN** 在 1440px 视口查看最新资讯
- **THEN** 卡片排成 2 列 2 行
- **THEN** 卡片宽度足以正常阅读标题与摘要，不出现文字挤压

#### Scenario: Four cards always present
- **WHEN** 任一视口查看最新资讯
- **THEN** 4 张卡片全部存在（筛选时按分类隐藏）
