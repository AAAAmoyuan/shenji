# Design

## Context

参见 `proposal.md`。当前仓库只有文档与 OpenSpec 配置，没有任何前端工程。约束来自决策记录 D-09 ~ D-15、D-22 ~ D-25 与 T3：小团队私人开发、Astro、静态优先、域名环境变量、占位必须显眼且不分环境。配色与配图尚未最终确定（框架稿 §1），因此令牌与占位必须可整体替换。

## Goals / Non-Goals

**Goals:**
- 建立可直接承载 C2 / C3 的 Astro 静态工程与设计令牌。
- 把「key + status + 资源注册表」做成唯一可复用的机制。
- 保持零客户端框架运行时，构建结果可部署到任意静态服务器。

**Non-Goals:**
- 不实现导航、页面路由、首页内容、文案。
- 不接 CMS、不接表单后端、不做英文内容。
- 不设计 LOGO，仅预留尺寸。

## Decisions

### 1. Astro 静态输出 + TypeScript strict，不引入 UI 框架

使用 Astro 的默认静态输出，`tsconfig` 开启 strict。首期不安装 React / Vue / Svelte 集成：页面是内容展示，交互极少，零客户端运行时更符合国内静态部署与性能目标。

替代方案：Next.js（需要服务端或更多运行时开销）、纯 HTML 模板（缺少组件化与内容层抽象）。

站点导航可加载 Astro 自带的 View Transitions 脚本（C2 引入），它不属于 UI 框架运行时。

### 2. 样式采用原生 CSS + 自定义属性令牌

令牌定义在 `src/styles/tokens.css`（`:root` 自定义属性），组件使用 Astro scoped `<style>` 并只引用 `var(--...)`。不引入 Tailwind / Sass：令牌本身就是要交付的「单一替换点」，原生变量已足够，且减少构建依赖。

替代方案：Tailwind（令牌与工具类耦合，替换配色需扫类名）、Sass 变量（需要额外构建层）。

### 3. 内容访问层：小接口 + 本地实现

定义最小 `ContentStore` 接口（按 key 读取带 `status` 的记录、按页面列出条目），C1 提供基于本地 TypeScript 模块的实现。C2 在此之上扩展内容模型；将来接 CMS 时只替换实现，不动组件。

`status` 只允许 `pending | ready`。`pending` 时渲染占位；`ready` 时渲染 `value`。不使用环境变量控制。

### 4. 资源注册表：显式映射 + 构建期校验

`src/lib/assets.ts` 维护 `语义 key -> { src, alt, width, height }` 的显式映射。组件只接受 key；`getAsset(key)` 在 key 不存在时抛错，使构建失败。占位图片不使用真实文件，而是由占位组件渲染纯色块，避免破图。

替代方案：`import.meta.glob` 自动扫描（路径即 key，重命名文件会破坏引用）；运行时兜底（错误被隐藏，不符合显眼原则）。

### 5. 统一组件：`<Value>` 与 `<Placeholder>`

- `<Value contentKey>`：读取内容记录，按 `status` 决定渲染正文还是占位。
- `<Placeholder kind>`：六种形态（image / text / number / list / document / logo），统一虚线边框、底色与 key 标签。
- 视觉按 T3 的临时默认：中性底色 + 强调色虚线 + 等宽 key 文本；所有值来自令牌，后续可整体替换。

### 6. pending 清单由 Node 脚本导出

内容清单集中在 `src/content/manifest.ts`，脚本 `scripts/pending-report.mjs` 通过 `tsx` 导入清单，按页面分组打印 `key`、类型与说明。Windows / Git Bash 下只输出 ASCII 路径与 UTF-8 文本文件，避免终端编码问题。

替代方案：构建时扫描源码正则（脆弱）；仅在页面中肉眼查找（不可靠）。

### 7. 域名通过构建环境变量注入

使用 `SITE_URL` 作为 Astro `site`。开发模式默认 `http://localhost:4321`；生产构建缺少该变量时直接失败。canonical / OG URL 从 `Astro.site` 派生，不在模板中拼接写死域名。

## Risks / Trade-offs

- **令牌临时值可能与最终视觉偏差较大** → 所有视觉值集中在 `tokens.css`，替换不触组件；C3 前由设计确认。
- **原生 CSS 需要自制部分工具**（栅格、间距） → 只做最小集合，避免发展成自研框架。
- **`tsx` 引入一个开发依赖** → 仅用于脚本，不进入产物；若后续 Astro 提供更好方式可移除。
- **本地内容层与未来 CMS 数据结构可能不完全一致** → 接口保持最小（key + status + value），复杂查询留给 CMS 实现。
- **生产构建强依赖 `SITE_URL`** → 在 README 与 CI 中明确配置，缺失时错误信息包含变量名。

## Open Questions

- T3 占位形态的最终色值、虚线样式与标签文案：可先按本设计的临时方案实现，样式集中在令牌与组件中，后续整体调整不影响规格。
