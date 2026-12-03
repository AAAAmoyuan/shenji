# Proposal: site-foundation

## Why

项目仍处于纯文档阶段，没有任何 Astro 工程、设计令牌或可替换性基础设施。若不先建立 C1，C2 的路由与内容层、C3 的首页会各自造轮子，D-22「做法 B」的统一占位机制也无法一次性落地。

## What Changes

- 初始化 **Astro 静态站**（TypeScript strict），配置静态输出、路径别名与域名环境变量（D-11 / D-14）。
- 建立**设计令牌**：色彩、字级、间距、栅格、断点、动效时长；品牌 token 为 `shengji`（D-01）。
- 建立**布局骨架**：HTML 文档壳、SEO head、Header / Footer 插槽（导航项由 C2 填充；LOGO 只留位，D-25）。
- 实现**基础组件**：Container、Section、Button / Link、响应式 Table。
- 实现**统一占位组件**：图片 / 文本 / 数字 / 列表 / 文档 / LOGO 六种形态，样式显眼且不分环境（D-23）。
- 实现**语义资源注册表**：资源 key → 文件路径映射，换图只改注册表（D-24）。
- 建立**内容状态约定**：每条可替换值含 `key / value / status / note`（C2 扩展为完整内容层）。
- 提供 **pending 清单导出脚本**：从 `status: pending` 生成欠账清单。
- 占位形态的具体色值、边框、标签样式按 T3 的默认方案先落地（可整体替换）。

**不在本 change 范围**：8 条路由与页面（C2）、首页内容（C3）、CMS 接入、表单后端、英文内容、LOGO 设计。

## Capabilities

### New Capabilities

- `site-foundation`: Astro 工程、构建配置、静态输出、环境变量、文档壳与 SEO 基础。
- `design-system`: 设计令牌、排版 / 栅格 / 断点，以及 Container、Section、Button、Table 等基础组件。
- `placeholder-system`: 内容状态约定、语义资源注册表、统一占位组件与 pending 清单导出。

### Modified Capabilities

无（项目尚无已归档 spec）。

## Impact

- 新增：`package.json`、`astro.config.mjs`、`tsconfig.json`、`src/layouts/`、`src/components/`、`src/styles/`、`src/lib/`、`scripts/`、`src/assets/`。
- 无后端、无数据库；构建产物为静态 HTML / CSS / 极小 JS。
- 后续 C2、C3 直接依赖本 change 的令牌、组件与注册表。
