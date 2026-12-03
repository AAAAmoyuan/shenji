# Proposal: about-page-reference-v1

## Why

`/about/` 目前仍由占位骨架渲染。用户已提供《PolyMole 关于我们页面参考图还原规范》，要求按截图自上而下重建「关于我们」页面，并把无法确认的文案、图片、链接和图标全部保留为可配置的待确认项，不得虚构人物、单位、设备或业务事实。

## What Changes

- `/about/` 由占位页改为正式「关于我们」页面，严格按以下顺序渲染：
  1. 深色 Hero：`ABOUT US` / `关于我们` / `以材料创新，拓展声学边界` / 公司名称
  2. `01 发展历程`：左侧介绍与 6 个年份节点（2017、2018、2019、2020、2025、2026），右侧材料图与图注
  3. `02 公司介绍`：左侧介绍与「了解更多」，右侧办公前台图片
  4. `03 核心团队`：恰好 4 张人物卡片，图片、姓名、职位、简介、箭头
  5. `04 政府与企业支持` 与 `05 设备投入` 桌面端并排：左侧三列表格（3 行），右侧 4×2 设备图网格
  6. 深色 Footer：复用现有页面级 Footer，不新建第二套导航
- 顶部导航保留现有 `Nav`，本 change 不重做导航；不添加参考图之外的区块、统计、Logo 墙、证书墙或表单。
- **全部未知项配置化**：文案、团队身份、支持单位、设备图片、按钮/卡片链接、Hero 与图片裁切参数均进入内容层，`pending` 时显示显眼占位；未确认链接 `href: null`，不跳转、不伪装为可用链接。
- 公司名称与 Footer 品牌使用项目权威信息「深圳生玑科技有限公司 / shengji」；参考图可辨识的「深圳生机科技有限公司」不作为正式名称。
- 响应式：桌面双栏 + 四列团队 + 底部双栏 + 设备 4×2；平板团队两列、底部上下排列；手机纵向堆叠、设备网格两列，不删除任何年份、卡片、表格行或设备图。
- 新增 `verify:about` 验收脚本，并同步导航验收、响应式审计、README、素材清单与项目现状文档。

**明确排除**：正式人物照片、办公前台照、设备照、企业建筑 Hero 背景、真实团队身份、支持单位与设备说明、按钮目标路由、搜索/语言切换交互、顶部导航改造。

## Capabilities

### New Capabilities

- `about-page`: 关于我们页的区块顺序、各区块布局与内容数量、待确认配置、占位策略、Footer 复用、响应式与无障碍行为。

### Modified Capabilities

<!-- 无：站点路由与占位机制的系统级要求不变，本 change 只把 /about/ 从占位页替换为正式页面。 -->

## Impact

- 新增：`src/content/about-page.ts`、`src/components/about/*`、`scripts/verify-about-page.mjs`、`openspec/changes/about-page-reference-v1/**`。
- 修改：`src/pages/about.astro`、`src/lib/content.ts`（类型与 `getAboutPage()`）、`src/lib/assets.ts`（15 个 `about.*` 资源 key）、`src/content/manifest.ts`（并入 About pending 条目）、`package.json`（`verify:about`）。
- 复用：`Nav`、`BaseLayout`（`footerMode="flush"`）、`PageFooter` + `site-footer.ts`、`ConfigImage`、`ConfigLink`、`PendingTag`、`Placeholder`、`AssetImage`。
- 验证：`npm run check`、生产构建与链接校验、`verify:about`、`verify:nav`、`verify:bass`、`verify:solutions`、11 视口响应式审计、桌面/手机截图。
- 文档：`README.md`、`docs/图片素材需求与尺寸清单.md`、`docs/项目现状与交付说明.md`、`docs/开发决策与问题记录.md`。
