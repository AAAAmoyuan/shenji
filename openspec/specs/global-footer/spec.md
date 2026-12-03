# global-footer Specification

## Purpose
TBD - created by archiving change unify-global-footer. Update Purpose after archive.

## Requirements

### Requirement: Six pages share one GlobalFooter
首页、`/products/`、`/solutions/`、`/insights/`、`/about/`、`/contact/` 以及所有产品详情页（`/products/acoustic-microspheres/c1/`、`/c2/`、`/v1/`、`/t1/`）MUST 使用同一份 `GlobalFooter` 实现；每个页面 MUST 只渲染一份 Footer；MUST NOT 为这些页面复制多份 Footer 代码。其余页面（技术与研发、能力与验证、法律页、`/en/`、404）按修改边界保持现有默认 Footer。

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

### Requirement: GlobalFooter layout
Footer MUST 横向铺满视口，内容位于统一最大宽度容器内；MUST 分为上下两行，第一行为品牌区、页面导航区、搜索/语言工具区，第二行为版权、法律政策链接与辅助图标区；上下区域之间 MUST 有细水平分隔线。整体 MUST 使用深蓝黑/深海军蓝背景与低对比度浅灰蓝文字。

#### Scenario: Two rows and divider
- **WHEN** 查看任一六个页面的 Footer
- **THEN** 第一行从左到右为品牌、导航、工具
- **THEN** 第二行从左到右为版权、政策链接、辅助图标
- **THEN** 上下行之间有细水平线分隔

#### Scenario: Container alignment
- **WHEN** 在桌面端比较六个页面
- **THEN** Footer 内容使用相同的最大宽度与左右安全边距
- **THEN** 不出现页面间左右对齐不一致

### Requirement: Brand area
第一行左侧 MUST 显示 Logo、品牌字标与品牌口号；Logo 与字标 MUST 横向组合，口号位于下方；MUST 使用项目正式品牌资源占位与项目权威名称「深圳生玑科技有限公司 / shengji」；Logo 区 MUST 链接回首页 `/`。MUST NOT 使用参考图中的 `PolyMole` 作为项目品牌。

#### Scenario: Brand content and link
- **WHEN** 查看 Footer 品牌区
- **THEN** Logo、字标、shengji 与品牌口号左对齐
- **THEN** 品牌链接 `href="/"` 且可通过键盘访问

#### Scenario: Brand consistency
- **WHEN** 比较六个页面
- **THEN** Logo 尺寸、字标、口号与排版一致
- **THEN** 图片占位保持比例，不拉伸

#### Scenario: Logo pending
- **WHEN** 正式 Logo 资源尚未提供
- **THEN** 保留 Logo 占位与待确认标记
- **THEN** 不用纯文字伪造成正式 Logo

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

#### Scenario: SPA navigation updates highlight correctly
- **WHEN** 通过 Astro View Transitions SPA 从一个页面导航到另一个（例如 `/about/` → `/contact/`）
- **THEN** Footer 必须重新渲染，高亮项切换为新页面对应的导航项
- **THEN** 不保留上一个页面的高亮状态
- **WHEN** 上述 SPA 导航后硬刷新（F5）
- **THEN** 高亮项与 SPA 导航后的结果一致
- **THEN** 实现约束：Footer MUST NOT 使用 `transition:persist`，因为 persist 会冻结 Footer DOM 使其不随 SPA 导航重新渲染；Nav（顶部）则通过客户端 JS `updateActiveState()` 每次导航都更新，不受影响

#### Scenario: Real routes
- **WHEN** 使用键盘激活任一 Footer 导航项
- **THEN** 进入对应真实页面
- **THEN** 不产生重复路由或空链接

### Requirement: Search and language utilities
第一行右侧 MUST 显示搜索入口与 `CN | EN` 语言切换；搜索与语言 MUST 复用全站配置；尚未实现时 MUST 保留配置入口、禁用交互并标记待确认，MUST NOT 伪装为可用功能或创建独立语言机制。

#### Scenario: Utilities layout
- **WHEN** 查看第一行右侧
- **THEN** 搜索图标与 CN | EN 位于同一水平区域
- **THEN** 六个页面图标、间距与交互一致

#### Scenario: Pending search and language
- **WHEN** 搜索或语言切换尚未实现
- **THEN** 控件为禁用状态且有可读名称
- **THEN** 不跳转到虚构搜索页或英文页

### Requirement: Secondary row
第二行 MUST 显示版权、法律政策链接与辅助图标；版权 MUST 使用项目权威信息「© 2026 深圳生玑科技有限公司（shengji）」；法律链接 MUST 恰好为 `隐私政策`、`使用条款`、`网站地图`，分别指向 `/legal/privacy/`、`/legal/terms/`、`/sitemap.xml`；辅助图标配置未确认时 MUST 禁用并显示可读待确认名称，MUST NOT 猜测平台或生成空链接。

#### Scenario: Copyright and legal links
- **WHEN** 查看第二行
- **THEN** 版权在左，政策链接在中右部
- **THEN** 三项政策链接指向真实页面或资源

#### Scenario: Pending auxiliary icons
- **WHEN** 辅助平台名称与 URL 尚未确认
- **THEN** 3 个图标保留占位外观并禁用
- **THEN** 不显示微信、微博、LinkedIn 等未经确认的品牌名

### Requirement: Configuration and pending items
Footer 的品牌、导航、工具、版权、政策链接与辅助图标 MUST 通过统一站点配置提供，MUST NOT 在六个页面重复定义；未确认内容 MUST 有 pending 状态与说明，并进入 `npm run pending`。

#### Scenario: Single configuration
- **WHEN** 修改 Footer 导航文案或政策链接
- **THEN** 六个页面同步变化
- **THEN** 不需要逐页修改

#### Scenario: Pending inventory
- **WHEN** 运行 `npm run pending`
- **THEN** 输出全站 Footer 的 Logo、搜索、语言、辅助图标等 pending 条目
- **THEN** 不出现虚构平台或外部 URL

### Requirement: Responsive footer
桌面端 MUST 保持第一行三段横向、第二行三段横向；平板 MAY 缩小间距并允许第二行分组换行；手机 MUST 纵向排列为品牌、导航、工具、分隔线、版权、政策、辅助图标，MUST NOT 横向溢出，MUST NOT 隐藏版权或政策链接。

#### Scenario: Desktop layout
- **WHEN** 在 1440px 查看
- **THEN** 第一行品牌 / 导航 / 工具横向对齐
- **THEN** 第二行版权 / 政策 / 图标横向对齐

#### Scenario: Mobile layout
- **WHEN** 在 390px 查看
- **THEN** Footer 纵向堆叠，导航可换行
- **THEN** 页面无横向滚动，版权与政策链接完整

### Requirement: Footer accessibility
所有真实链接 MUST 可通过键盘访问且焦点可见；当前导航项 MUST 提供 `aria-current="page"`；搜索、语言与辅助图标 MUST 有可读名称；纯装饰图标 MUST 对辅助技术隐藏；MUST NOT 仅用颜色表达当前状态。

#### Scenario: Keyboard and screen reader
- **WHEN** 仅使用键盘或屏幕阅读器浏览 Footer
- **THEN** 品牌、导航、政策链接均可聚焦且名称清晰
- **THEN** 当前项有 `aria-current` 与下划线，不只依赖颜色
- **THEN** 装饰性图标不被重复朗读
