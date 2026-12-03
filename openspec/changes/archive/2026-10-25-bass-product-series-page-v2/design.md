# Design

## Context

见 `proposal.md` 的 Why。第一版 BASS 页面（选择器 + 参数表 + 对比）已归档；V2 规范要求按截图重建为 Hero + 三个固定系列行 + 深色图片 Footer，并把所有不确定内容变成配置项。项目当前使用 Astro 静态输出 + ClientRouter、`contentStore` 内容访问层、语义资源注册表与统一占位组件；顶栏由 `BaseLayout`/`SiteLayout` 提供，全站 Footer 也由 `SiteLayout` 注入。

已与用户确认：旧 change 先归档；`/products/` 使用 V2 Footer 替换全站 Footer；品牌与版权采用项目权威信息；Hero 与 C/V-BASS 材料图复用现有 CGI，其余图片占位。

## Goals / Non-Goals

**Goals:**

- 严格按 V2 的五区域顺序与三列行结构还原页面，不混入参考图外模块。
- 三个系列共用一个行组件，数据独立配置，卡片数量与顺序固定。
- 所有待确认图片、文案、链接、图标都有配置入口并进入 pending 清单；未确认链接 `href` 为 `null`。
- 本页 Footer 与全站 Footer 解耦，只影响 `/products/`。
- 桌面、平板、手机均不丢内容、不横向溢出。

**Non-Goals:**

- 不实现顶栏、搜索、语言切换、系列详情路由或应用卡片跳转。
- 不建型号级选择器、参数表、对比表或价格模块。
- 不采购/生成正式摄影素材；不使用截图中的非权威品牌与版权文字。

## Decisions

### 1. 归档旧 change，删除旧页面实现

先归档 `add-polymole-bass-product-series-page`，再以本 change 修改 `bass-product-series` 能力。旧页面组件（`src/components/products/*`）与旧 BASS 目录在 V2 页面完成后删除，避免死代码与两套数据并存；`Table` 的 light tone 保留给后续页面复用。

### 2. 页面级 Footer 通过 BaseLayout 的 flush 模式实现

`BaseLayout` 增加可选 `footerMode?: 'default' | 'flush'`。`flush` 时移除全站 `.site-footer` 的 margin-top、border-top 与 padding，使页面级 Footer 可以铺满；其它页面保持默认。`/products/` 直接使用 `BaseLayout` + `Nav`，把新的 `SeriesFooter` 放进 `footer` slot，不经过 `SiteLayout`。

### 3. 一个可复用的系列行组件 + 独立配置

`ProductSeriesRow` 接收一个系列配置对象，渲染固定三列：

- 左列：系列 code、产品名、特点、两行说明、详情入口。
- 中列：材料图或占位 + 图注。
- 右列：`典型应用场景` 标题 + 箭头 + 4 张卡片。

三个系列的文案、图片 key、背景 tone、卡片数据全部在配置文件中独立声明；组件不写死系列名或卡片数量。卡片数量在构建期校验必须为 4，未知字段直接抛错。

### 4. 配置模型与内容访问层

新增 `src/content/bass-series-page-v2.ts`，保存 Hero、三个系列、Footer 与链接配置；类型加入 `src/lib/content.ts`，通过 `contentStore.getBassSeriesPageV2()` 读取。

- 文本使用现有 `ContentEntry` 语义：`ready` 对应规范中的 `confirmed`，`pending` 对应 `pending`；pending 文本不携带公开 value。
- 图片使用语义资源 key（`assetKey`）而不是裸路径，符合 placeholder-system；配置中的 `status` 表示正式素材是否确认，`assetKey` 指向已注册的开发预览或占位。
- 链接使用 `{ href: string | null, status, behavior }`；未确认时 `href: null` 且 `behavior: 'disabled'`，渲染为不可点击的文本 + 「待确认」标记。
- 配置模块导出一组 `ContentEntry`（pending 文案、链接、待确认说明）并并入 `contentStore` 的 pending 清单，使 `npm run pending` 覆盖 V2 新增欠账。

### 5. 图片与占位策略

新增资源 key：

- `products.bassV2.hero.preview`：复用 `hero-porous.webp`，`ready`，备注“CGI 开发预览，非最终素材”。
- `products.bassV2.cBass.material.preview`：复用 `acoustic-porous.webp`。
- `products.bassV2.vBass.material.preview`：复用 `hero-porous-2.webp`。
- `products.bassV2.tBass.material`、`products.bassV2.application.*`（12 个）、`products.bassV2.footer.background`：`pending`，由 `Placeholder` 渲染。

配置中的 asset 项仍标记 `pending`（正式素材未确认），页面在图片旁显示“开发预览”说明；T-BASS 使用薄片占位，绝不使用球形材料图冒充。

### 6. Hero

全宽深色横幅，位于固定顶栏下方；左侧文本区，背景 cover 且 `object-position` 偏右；使用左侧渐变 scrim 保证文字可读。文本顺序固定为英文眉题、`h1`、两行描述；短蓝线为纯装饰，无交互。无 CTA。

### 7. 三系列行与背景

C-BASS 与 T-BASS 使用 `--color-light-bg`；V-BASS 新增令牌 `--color-series-v-bg`（浅蓝灰）。桌面三列比例约 1 : 0.85 : 2.15；平板将应用卡片改 2×2；手机系列内纵向堆叠，卡片两列，极小屏一列。所有图片容器固定比例，避免 CLS。

### 8. Footer

全宽深色区域；背景图未确认，使用占位层 + 深色渐变兜底，保持文字可读。左侧：Logo 占位 + 深圳生玑科技有限公司 + shengji；中部：6 项导航（首页、BASS产品、解决方案、新闻动态、关于我们、联系我们）复用现有路由；右侧：搜索图标、CN、分隔符、EN、最右图标全部为待确认控件（禁用/装饰，不绑定行为）；左下角：© 2026 深圳生玑科技有限公司。无额外模块。

### 9. 删除与验证

删除旧 BASS 组件、旧目录与 `?model=` 脚本；重写 `scripts/verify-bass-page.mjs` 为 V2 验收（五区域顺序、四卡数量与顺序、待确认标记、Footer、响应式、无 JS、无控制台错误）；同步更新 `verify-navigation.mjs` 中依赖旧 Hero 类名的检查。

## Risks / Trade-offs

- **V2 没有独立截图文件直接比对** → 以规范文字与验收清单为准；实现后用桌面/手机截图人工核对布局与节奏。
- **大量 pending 占位影响视觉完成度** → Hero 与 C/V 材料图使用 CGI 撑住首屏；占位保持显眼且标注 key，避免被误认为正式素材。
- **本页 Footer 与全站 Footer 并存于代码** → 仅 `/products/` 使用 flush 模式，其它页面回归测试 `verify:nav`。
- **系列“查看详情”与应用卡片不可点击** → 明确显示「待确认」，不制造假路由；后续确认后在配置中填 href 即可启用。
- **删除旧实现可能影响其它页面** → 旧组件只被 `/products/` 引用；删除后跑全站构建与导航验收。

## Migration Plan

1. 归档旧 change，建立 V2 配置与类型，先用占位渲染。
2. 增加资源 key 与 BaseLayout flush 模式。
3. 实现 Hero、SeriesRow、Footer，接入三个系列配置。
4. 删除旧组件/脚本，重写验收脚本。
5. `npm run check`、构建、`verify:bass`、`verify:nav`、11 视口审计与截图比对。
6. 回滚：恢复旧 change 归档前的页面文件与组件（归档目录保留完整记录）。

## Open Questions

- 正式 Hero / 材料 / 12 张应用 / Footer 背景素材何时交付（只需替换资源 key 或配置中的 preview key）。
- 三个系列的详情路由与应用卡片目标（当前 `href: null`，显示待确认）。
- 搜索、CN/EN 与最右图标的真实交互（当前禁用/装饰）。
- T-BASS 办公设备说明末尾文字（当前保持待确认）。
