# Design

## Context

见 `proposal.md` 的 Why。当前站点是 Astro 静态输出 + ClientRouter，页面内容通过 `src/lib/content.ts` 的 `contentStore` 读取，缺失内容由 `placeholder-system` 统一占位；视觉由 `tokens.css` 与首页六个区段建立的语言控制（深色 Hero → 浅色编辑区 → 深色方案带）。`/products/` 目前只渲染 `PlaceholderPage`。

搭建框架表 3–7 提供了 C1 / C2 / V1 / T1 的 10 项参数；D-36 规定了公开集与发布措辞；D-28 规定型号体系；T9 建议统一写作 `C'BASS / V'BASS / T'BASS`。参考图 `材料与产品页.png` 给出产品的卡片式编排与深/浅节奏，`openspec-polymole-bass-product-series.md` 给出九段式阅读顺序。

约束：不引入 UI 框架；不虚构产品事实；`/products/` 是静态路由，型号选择不能用新增路由表达；ClientRouter 接管历史与页面切换。

## Goals / Non-Goals

**Goals:**

- 用一份目录数据渲染全部型号，选择状态在详情面板、参数表与对比表之间保持一致。
- 保持与首页一致的视觉节奏与组件语言，页面不像另一套设计系统。
- 型号可用 `?model=` 直达；无 JavaScript 时仍能获取全部型号关键信息。
- 参数严格按 D-36 公开集与措辞输出，缺失值有明确状态。

**Non-Goals:**

- 不实现价格、库存、购物车、账号、CRM、分析与 CMS。
- 不改动首页与其它栏目页；不改产品详情页正文（仍为占位）。
- 不为显示材料、集成电路材料建页。
- 不生成或采购产品摄影；不裁切参考图作为素材。

## Decisions

### 1. BASS 目录通过内容访问层提供

新增 `src/content/bass-products.ts` 保存系列、型号、文案与参数，类型定义加入 `src/lib/content.ts`；`ContentStore` 增加 `getBassCatalog()`，页面只通过该访问层读取。

- 每个可替换值继续使用 `key / value / status / note`，`ready` 与 `pending` 语义不变；目录条目并入 `allEntries`，因此 `npm run pending` 自动列出未确认参数。
- 目录不是 `PageContent.sections` 的一部分：`page.sections` 保持九个区块的叙述性记录，目录负责可枚举的产品数据。这样新增型号只需要追加一条记录，不复制区块。
- 备选方案：把每个型号写成页面版块条目。被否，因为选择区需要按系列分组并按 id 关联，条目扁平化后要靠命名约定反推结构。
- 备选方案：组件直接 import 数据文件。被否，违反 `content-model` 的访问层抽象。

### 2. 选择区采用 WAI-ARIA tabs + 单一详情面板

系列名（C'BASS / V'BASS / T'BASS）作为分组标题；每个型号是 `role="tab"` 的真实 `<button>`，共用一个 `role="tabpanel"` 详情面板。使用 roving tabindex、左右/上下方向键与 Home/End 切换，`aria-selected` 与可见样式同时表达选中态；面板用 `aria-labelledby` 指向当前 tab，并配 `aria-live="polite"` 的状态文本。

- 所有型号的名称、系列、定位与关键参数摘要在选择区卡片与静态对比表中始终可见，因此无 JS 时不依赖选择交互即可获得信息。
- 备选方案：整卡链接。被否，卡片内再嵌按钮会产生嵌套交互；且选择不离开页面。
- 备选方案：`<select>`。被否，参考图与首页语言都是卡片/分段控件，且 tabs 能承载即时的视觉切换。

### 3. 型号状态进 URL，但不新增路由

用户选择时用 `history.pushState(null, '', '?model=<id>')` 更新地址；页面监听 `popstate`，从 `location.search` 恢复选中态。初始加载读取 `?model=`，未知值回退默认型号 C1 并保持页面可用。

- 使用无 state 的 `pushState`，让 ClientRouter 的 `onPopState` 忽略这些历史项（它明确忽略 `state === null`），由页面脚本自行同步，避免每次选择触发一次整页过渡。
- 选择只改变页内状态与 URL，不产生静态页面，符合 `site-routing` 的「局部交互不新建页面」。
- 风险控制：在接收验收脚本里实际测试「选择→后退→前进」，若与 ClientRouter 冲突，退化为「初始读取 + 选择时 replaceState」，并在实现记录中说明。

### 4. 参数发布按 D-36 公开集

详情节点的参数表显示 10 项，其中 8 项公开集为 `ready`（数值来自框架表 4–7）；水分含量与硅铝质量比显示「可提供」；任何缺失项渲染 `pending` 占位而不是空单元格。表格下方固定显示「典型值，非保证值，以批次检测报告为准」。

- 表格使用语义 `<table>` + 可聚焦的滚动容器（复用 `Table` 组件并增加 `tone="light"`），不把表格做成图片。
- 对比表使用同一组件：行是参数/场景维度，列是四个型号；选中型号列有非仅靠颜色的标记（`aria-current` + 左侧强调线）。

### 5. 视觉节奏镜像首页

- Hero：全幅 `products.bass.hero` 背景 + 与首页相同的 scrim、mono 眉题、两行大标题、描述与双 CTA；不引入轮播，减少新交互面。
- 浅色编辑区：系列介绍、选择区/详情、参数表、对比表，复用 `SectionIntro`、`Container`、光线令牌与卡片语言。
- 深色方案带：特性/价值区与页尾 CTA，复用 `--color-solution-bg` 渐变、编号与箭头语言。
- 所有颜色、字号、间距、断点只引用令牌；新增样式使用 `--bp-md/lg/xl` 与 `--section-space`。

### 6. 资源策略

新增资源 key：`products.bass.hero`、`products.bass.intro`、`products.bass.usecase` 复用现有 CGI 材料图（`ready`，标注「CGI 材料示意，正式素材可替换」）；`products.bass.c1.image` 至 `t1.image` 为 `pending`，由 `AssetImage` 渲染统一占位。详情面板图片容器固定 `4:3`，占位与图片共用同一比例，避免 CLS。

### 7. 命名与导航

`/products/` 的展示名统一为「Bass产品」：`routes.ts` 的 label、`pageContents` 的 title/description、页面 title 都由该处派生；页脚与导航镜像自动同步。产品系列书写采用 T9 建议的 `C'BASS / V'BASS / T'BASS`；型号为 `C1 / C2 / V1 / T1`。

### 8. 验收脚本

新增 `scripts/verify-bass-page.mjs`（playwright-core，沿用 `verify-navigation.mjs` 的 Chrome 路径与风格）覆盖：默认型号、指针选择、键盘选择、`?model=` 直达、未知参数回退、后退/前进、唯一 `h1`、无横向溢出（390 / 1440）、无控制台错误。加入 `package.json` 的 `verify:bass`。

## Risks / Trade-offs

- **ClientRouter 与手动 pushState 冲突** → 使用无 state 历史项；接收脚本实测前进/后退；失败时退化为 replaceState 并在 README 记录限制。
- **型号产品图全为占位，视觉完成度受限** → Hero 与介绍使用已有 CGI 撑住画面；占位保持显眼，避免被误认为正式产品图；素材清单登记缺口。
- **参数公开口径被业务推翻** → 文案与状态集中在目录数据，翻状态或改词只动一处；脚注固定可替换。
- **参考图是截图，不能作为像素级规范** → 只继承层级、间距与节奏；不复用截图内的文字与图表。
- **对比表在手机上过宽** → 表格区域内部滚动并带 `role="region"` 与可见标签；页面本身不横向滚动，验收脚本断言 `scrollWidth`。
- **详情页仍是占位** → 型号 CTA 明确写「查看型号详情」，用户不会被暗示落地页已有完整参数；后续 change 补详情。

## Migration Plan

1. 先改导航标签与页面内容记录，确认 `/products/` 旧占位仍可构建。
2. 加入目录数据与访问层，页面改为新组件；占位资源与 pending 参数按状态渲染。
3. 跑 `npm run check`、`npm run pending`、生产构建与链接校验。
4. 跑 `verify:nav`、`verify:bass` 与 11 视口响应式审计；截图检查桌面与手机。
5. 回滚：还原 `routes.ts` 标签与 `products.astro` 即可恢复占位页；新目录数据与组件不影响其它路由。

## Open Questions

- 正式的型号产品图与场景图何时交付（不影响结构，替换资源 key 即可）。
- T9 的系列写法是否最终采用 `C'BASS / V'BASS / T'BASS`（当前按该建议实施，若改口径只改内容层）。
- 是否需要埋点事件（当前未接分析，不影响页面行为）。
