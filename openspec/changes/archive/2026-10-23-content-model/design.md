# Design

## Context

参见 `proposal.md`。C1 已提供 Astro 工程、令牌、占位组件、资源注册表与最小 `ContentStore`。本 change 要在其上建立独立 URL、客户端路由、持久导航与页面级模型，且不能把首页专属结构固化，也不能让 7 个空栏目各自实现占位页。

## Goals / Non-Goals

**Goals:**
- 8 个栏目各有独立 URL，点击导航 URL 更新，切换过程不整页刷新。
- 导航、页脚、站点地图、内部链接校验都从同一路由注册表派生。
- 页面模型覆盖 8 个栏目与未来的详情页，C3 / C4–C10 只填内容、不改结构。
- 无 JS 时仍能完整浏览。

**Non-Goals:**
- 不引入 React / Vue / Svelte 等 UI 框架。
- 不实现真实页面内容、产品参数、详情页正文或翻译。
- 不把筛选 / 标签状态做成独立页面。

## Decisions

### 1. 显式路由文件 + 注册表派生导航

8 个一级路由各用一个 `src/pages/**` 文件；详情页使用带参数的动态路由。路由注册表 `src/lib/routes.ts` 是导航、页脚、站点地图、内部链接校验与未来互链的唯一来源。

替代方案：顶层 catch-all（路由与内容集中，但占位页差异和静态分析更差）。

### 2. URL 策略：目录输出 + 尾斜杠

`build.format: 'directory'`，`trailingSlash: 'ignore'`：带 / 不带尾斜杠都能访问，不会因缺少斜杠返回 404。canonical 在布局层统一规范为带尾斜杠的单一 URL；静态服务器可选择再补 301 重定向。目录输出让每个路由在 `dist/` 中有真实文件，直接访问不依赖 SPA 回退。

### 3. 页面内容模型：页面 → 版块 → 条目

```ts
type Entry = { key: string; value: string; status: 'pending' | 'ready'; note?: string; en?: EntryTranslation }
type Section = { id: string; title: Entry; kind: 'text' | 'stats' | 'cards' | 'list' | 'media'; entries: Entry[] }
type PageContent = { id: PageId; path: string; title: Entry; purpose: Entry; sections: Section[] }
```

版块 `kind` 只描述呈现类型，不绑定具体组件；空版块也必须至少含一个 `pending` 条目。

### 4. ContentStore 扩展为异步接口

`getPage(id)`、`listPages()`、`listPending()` 均返回 Promise。本地实现从 `src/content/pages/*` 汇总；将来 CMS 实现保持同一签名。读取未注册页面时抛错，构建失败。

### 5. 占位页由一个组件生成

`<PlaceholderPage>` 渲染标题、目的与版块占位；7 个栏目页各约 5 行。首页在本 change 使用同一组件，标记 `homeSkeleton: true`，C3 只替换页面文件。

### 6. 客户端路由：Astro ClientRouter + 持久顶栏

在 `BaseLayout` 引入 Astro 的 `<ClientRouter />`，不安装 UI 框架。所有导航项都是真实 `<a href>`，客户端路由作为渐进增强：

- 顶栏与页脚使用 `transition:persist`，切换时不重新挂载；
- 顶栏使用 `position: fixed` 悬浮在最高层，脱离文档流，不占页面高度；半透明背景 + backdrop blur，滚动时保持可见；
- 顶栏设置独立的 `view-transition-name: site-header`，并对其 group / old / new 快照关闭动画，避免被根页面的交叉淡化带走而闪烁；
- 主内容区使用 `transition:name="main"` + 短时淡入 / 位移；
- `astro:after-swap` 时更新激活态、焦点与滚动；
- 不支持的浏览器或禁用 JS 时，链接按普通整页导航工作。

替代方案：单 URL 面板切换（丢失独立 URL 与 SEO）；React 路由（引入框架运行时）。

### 7. 站点地图用端点生成

`src/pages/sitemap.xml.ts` 从注册表过滤 `indexable: true` 且已实现的静态路径，输出绝对 URL。动态详情页只列已生成的 slug。`/en/` 与 404 不进入。

### 8. 语言路由策略

中文为默认语言，URL 无前缀；英文统一 `/en/*`。内容模型的 `en` 字段携带独立状态；只有 `en.status === 'ready'` 的页面才输出 `hreflang` 与语言切换链接。`/en/` 仅作 `noindex` 占位，不生成机器翻译。

### 9. 互链元数据先建模、后使用

注册表每条记录预留 `relations`，本 change 只校验引用完整性，不渲染链接；C4–C11 实现 R1–R6 时读取。

### 10. 详情路由显式白名单

路由模式：

```
/products/[family]/[grade]/
/solutions/[slug]/
/insights/[slug]/
```

`getStaticPaths` 只从注册的 slug 生成页面，未知 slug 不生成文件，自然落到 404。产品型号 C1 / C2 / V1 / T1 可先生成占位；解决方案案例与新闻在内容明确后再加入白名单。绝不为未知 slug 生成“万能占位页”，避免无限 URL 与 SEO 污染。

### 11. 滚动与焦点

新导航完成后：焦点移到主内容标题（`tabindex="-1"`），窗口回到顶部。前进 / 后退依赖 ClientRouter 的滚动恢复；若浏览器不支持，则用 `history.state` 记录并恢复。过渡遵循 `prefers-reduced-motion`。

### 12. 局部交互不建路由

筛选、标签、展开等使用查询参数、锚点或页内状态。只有在需要分享时才把状态写入查询参数；不为每个状态生成静态页面。

### 13. 逐页 SEO

每个页面记录提供 `title`、`description`，canonical 由 `Astro.site` + 路径生成绝对 URL。详情页使用各自的标题与描述；不存在多个页面共用同一 canonical。

### 14. 内部链接在构建后校验

增加 `scripts/check-links.mjs`：构建完成后扫描 `dist/**/*.html`，提取站内 `href`，按目录输出规则映射到文件路径；缺失即退出码非 0。外链、`mailto:`、`tel:` 与纯锚点跳过。

替代方案：只在源码层检查（可能漏掉运行时生成的链接）。

### 15. 静态托管与 404

`dist/` 中每个路由都有真实文件，静态服务器无需 SPA 回退。未匹配路径由服务器的 404 处理；提供自定义 `404.html`。部署文档给出 Nginx / 静态平台的目录与 404 配置。

## Risks / Trade-offs

- **ClientRouter 增加少量客户端 JS** → 仅导航脚本，不含框架运行时；无 JS 时完整退化。
- **视图过渡在低端设备可能卡顿** → 过渡保持短时、轻量，并遵循 `prefers-reduced-motion`。
- **焦点与滚动行为跨浏览器差异** → 在 Chrome / Safari / Firefox 实测；用 `history.state` 兜底。
- **详情页白名单需要随内容维护** → 加入栏目内容时同步注册 slug；未注册即 404，避免空详情。
- **翻译未就绪时过早输出 hreflang 会误导搜索引擎** → 仅在 `en.status === 'ready'` 时输出。
- **内部链接校验依赖构建产物** → 作为构建后置步骤，失败即阻断发布。

## Open Questions

无。详情页正文、翻译与各栏目真实内容都属于后续 change，不影响本设计。
