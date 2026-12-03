# Design

## Context

见 `proposal.md` 的 Why。`/contact/` 当前由 `PlaceholderPage` 渲染；项目已有 Astro 静态输出、ClientRouter、`contentStore` 内容访问层、语义资源注册表、统一占位组件、图片配置组件，以及 BASS V2、解决方案页与关于我们页沉淀的深色页面级 Footer 和配置化区块模式。参考规范要求六个主体区域严格排序，未知项全部配置化。

## Goals / Non-Goals

**Goals:**

- 六个区域的顺序、左右位置、比例与背景层级贴合参考图。
- 联系信息、表单、地图、合作咨询与 CTA 的未知数据全部有配置入口并进入 pending 清单。
- 表单具备可访问的标签、校验、错误关联与可替换提交入口，且不伪造成功。
- 复用现有导航、设计令牌、页面级 Footer 与占位组件，不另起视觉系统。
- 桌面、平板、手机不丢内容、不横向溢出。

**Non-Goals:**

- 不实现表单后端、验证码、反垃圾、隐私同意流程或邮件通知。
- 不接入真实地图供应商，不猜测坐标。
- 不实现搜索、语言切换或顶部导航改造。
- 不采用参考图中的 `SEJITEK`、`info@sejitek.com`、示例电话或 `© 2024`。

## Decisions

### 1. 内容配置与访问层

新增 `src/content/contact-page.ts`，类型加入 `src/lib/content.ts`，通过 `contentStore.getContactPage()` 读取；`contactEntries` 并入 `allEntries`，使 `npm run pending` 覆盖文案、联系方式与链接。

- Hero 眉题/标题/描述/公司名称、区块编号/标题/英文副标签、表单字段名与占位符、CTA 标题/说明/按钮文案使用 `ready`。
- 地址、邮箱、工作时间、办公图、合作咨询说明、合作入口预填行为、地图供应商/坐标/按钮目标、表单接口使用 `pending`。
- 联系电话使用 D-29 已确认的 `13675604767`，联系人「杨磊」作为电话条目的次要值；其余联系方式不采用参考图示例值。
- 构建期校验：联系信息 = 4、表单字段 = 5、合作咨询 = 4，数量不符直接抛错；必需字段集合必须为 name / phone / email / message。

### 2. 组件拆分

- `ContactHero`：全宽深色 Hero；左侧眉题、`h1`、描述、公司名称与短亮蓝线；右侧复用 CGI 微孔球体图作开发预览，未就绪时中性深色渐变。
- `ContactHeading`：编号、中文标题、英文副标签的统一结构，输出 `h2`。
- `ContactInfo`：左栏四条联系信息 + 右栏办公前台图；图标由 `ContactIcon` 按语义 key 输出统一线性 SVG；电话使用 `tel:`，邮箱确认后使用 `mailto:`。
- `ContactMessage`：左侧表单 + 右侧地图卡片；字段由配置数组渲染，留言框 `textarea`；地图视觉使用 CSS 示意路面与 pin，并显式标注「示意地图 · 非真实定位」。
- `ContactCooperation`：四项入口；每项为 `<button>`，点击滚动至表单并聚焦姓名输入框，不跳转未确认路由。
- `ContactCta`：浅色内容背景上的深色圆角横幅；背景复用 CGI 材料图并加右侧纹理与左深右浅遮罩；按钮为 `button`，滚动至表单。
- `ContactIcon`：pin / phone / mail / clock 与产品 / 商务 / 技术 / 其他四类线性 SVG，统一 `stroke="currentColor"`、尺寸与线宽。

### 3. 表单行为

- 字段：姓名（必填）、联系电话（必填）、公司名称（可选）、邮箱地址（必填）、留言内容（必填）。
- 使用 `novalidate` + 自定义校验；每字段有可见 `<label>`（视觉隐藏）与 placeholder，错误消息使用 `role="alert"`、`aria-describedby`、`aria-invalid`。
- 必填校验、邮箱格式与电话字符集校验；失败时聚焦第一个无效字段。
- 提交处理：读取 `data-endpoint`；endpoint 为 pending/空时不发起网络请求，显示「提交接口待确认，本次留言未发送，请拨打 13675604767」，并保留 `replaceable submit handler` 注释接口；若日后配置 endpoint，则统一走 `fetch` 并在提交期间禁用按钮防重复。
- 无 JS 时显示 `<noscript>` 提示，表单不伪装为已发送；表单使用 `method="post"` 避免字段进入 URL。

### 4. 布局与视觉

- Hero 深色，主体浅色：`01` 白底、`02` 浅蓝灰底、`03` 白底、CTA 深色卡片，Footer 深色。
- `01` 桌面约 40 / 60 双栏，办公图约 3:2 圆角；`02` 表单约 60%、地图卡片约 35%，中间留白；`03` 四列等宽；CTA 宽幅圆角卡片。
- 地图视觉为浅蓝底 + 低对比路网 + 深蓝 pin + 白色地址区，明确标注示意性质。
- 不加重阴影、渐变按钮、浮动按钮或参考图外装饰；箭头只出现在提交按钮、合作入口与 CTA。

### 5. 占位与待确认策略

- 新增资源 key：`contact.hero.preview`（CGI 预览，ready，标注非最终）、`contact.office.image`（pending）、`contact.cta.preview`（CGI 预览，ready，标注非最终）。
- 地址、邮箱、工作时间、地图地址与地址标注显示 `Placeholder`；不输出 `info@sejitek.com` 或参考图示例电话。
- 合作咨询说明 pending，未确认说明显示紧凑占位；正式文案只改内容层。
- 「查看地图」按钮为 `aria-disabled` 的描边控件 + `PendingTag`，不设置 `href="#"`。
- 所有 pending 项按「联系我们」页面分组进入 `npm run pending`。

### 6. Footer 与品牌口径

- `/contact/` 使用 `BaseLayout footerMode="flush"` + `PageFooter` + 共享 `siteFooterConfig`，与 `/products/`、`/solutions/`、`/about/` 一致；仅一个 Footer。
- 品牌、英文名与版权使用「深圳生玑科技有限公司 / shengji / © 2026」。
- 搜索、CN / EN、最右图标沿用共享 Footer 的禁用控件。

### 7. 响应式

复用 30 / 48 / 64 / 90em 断点。桌面保持 40/60 联系信息双栏、表单+地图并排、合作四项横排；平板保留双栏并收缩，合作咨询两列；手机全部纵向堆叠，表单字段单列、留言框全宽，合作咨询两列，任何断点都不隐藏联系条目、表单字段或合作入口。

### 8. 验收

新增 `scripts/verify-contact-page.mjs` 与 `verify:contact`：区块顺序、Hero 文案、四条联系信息顺序、确认电话、三个 pending 字段、5 个表单字段、必填校验错误、无接口时不伪造成功、地图示意标注、4 个合作入口、CTA、单 Footer、pending 标记、390/768/1440 无横向溢出、无控制台错误、无 JS 全内容。同步更新 `verify-navigation.mjs` 的 `/contact/` 断言与响应式审计的页面/首屏选择器/Footer 链接数。

## Risks / Trade-offs

- **三条联系信息待确认导致占位较多** → 保留参考图四行结构与统一占位，不用示例值填充；业务确认后只改内容层。
- **表单后端未接入** → 明确提示未发送并提供电话，绝不伪造成功；接入时替换 submit handler 即可。
- **地图为示意而非真实服务** → 显著标注「示意地图 · 非真实定位」，按钮禁用并标 pending。
- **合作咨询说明待确认** → 标题与入口可用，说明显示紧凑占位，避免发布未经确认的业务承诺。
- **共享 Footer 变更影响其它页面** → 本 change 只复用不改组件；回归运行 `verify:about` / `verify:solutions` / `verify:bass` / `verify:nav`。

## Migration Plan

1. 建立 Contact 内容配置、类型、资源 key 与 store getter。
2. 实现各区块组件并替换 `/contact/` 占位页。
3. 接入表单校验、示意地图、合作咨询滚动与共享 Footer。
4. 新增 `verify:contact`，更新导航/审计脚本，跑构建、回归与截图。
5. 回滚：恢复 `src/pages/contact.astro` 的 `PlaceholderPage` 实现并移除 Contact 配置；资源 key 与组件可保留。

## Open Questions

- 完整公司地址、企业邮箱、工作时间与正式办公前台照片的交付时间。
- 表单后端接口、字段校验规则、隐私同意与反垃圾策略；成功/失败状态文案。
- 地图供应商、准确坐标、嵌入方式与「查看地图」目标。
- 合作咨询四项的最终说明、预填字段与跳转流程。
- 正式微孔材料 Hero/CTA 素材与图标库。
