# Proposal: solutions-page-reference-v1

## Why

`/solutions/` 目前仍是占位页。用户已提供《PolyMole 声学材料解决方案页》参考规范，要求按截图自上而下还原七个区域，并规定所有无法确认的资源、文案、链接与图标都必须保留配置入口、标记「待确认」，不得猜测或阻塞开发。

## What Changes

- `/solutions/` 由占位页改为 **声学材料解决方案页**，严格按以下顺序渲染：
  1. 深色 Hero（`SOLUTIONS / 声学材料解决方案`）
  2. 浅色「产品原理」：左侧介绍 + 右侧 3 张原理卡片与 2 个流程箭头
  3. 浅蓝灰「材料优势」：左边缘薄片材料图 + 中间介绍 + 右侧 4 项优势
  4. 浅色「应用场景」：左侧介绍 + 右侧 4 张应用卡片
  5. 浅蓝灰「产品系列」：左侧介绍 + 右侧 3 张产品卡片（C-BASS / V-BASS / T-BASS）
  6. 深色「工程支持与合作」：左侧介绍与描边按钮 + 右侧 5 步流程
  7. 深色 Footer：品牌在左、导航在中、工具入口在右、版权在左下方
- 顶部导航栏保留现有实现，不在本 change 重复实现；不添加参考图中不存在的案例、新闻、统计、表单、弹窗或额外 CTA。
- **全部未知项配置化**：
  - 图片：Hero、3 张原理图、材料优势大图、4 张应用图、3 张产品系列图、工程支持背景、Footer 背景；缺失处保留原比例、尺寸、圆角与裁切位置的占位容器。
  - 文案：保留对应位置，`pending` 项显示「待确认」，不自行编写。
  - 链接：`href: null`，未配置时不跳转、不报错；应用卡片、产品系列卡片与工程支持按钮未确认前不伪装为链接。
  - 图标：4 个优势图标 + 5 个工程步骤图标保留占位尺寸、位置与蓝色/浅蓝底形，不擅自赋予业务语义。
  - CN/EN、搜索与最右图标：保留控件外观，交互禁用并标记待确认。
- 复用现有设计令牌、内容访问层、占位组件、图片配置组件与页面级 Footer；`/products/` 与 `/solutions/` 共用同一套站点 Footer。
- 响应式：桌面保持横向分栏与卡片数量；平板减少间距、四项优势可两列；手机纵向堆叠，原理/工程箭头可转向下，但不得删除任何步骤、卡片或 Footer 入口。

**明确排除**：真实产品摄影、正式图标文件、系列详情/应用卡片/了解更多/联系我们/搜索/语言切换的真实交互、完整版权文案、顶部导航改造。

## Capabilities

### New Capabilities

- `solutions-page`: 解决方案页的七区域顺序、各区块布局与内容数量、待确认配置、占位策略、响应式与无障碍行为。

### Modified Capabilities

- `site-routing`: 占位页要求只适用于尚未实现的栏目；`/`、`/products/`、`/solutions/` 等已实现栏目必须渲染正式页面，不再套用占位骨架。

## Impact

- 新增：`src/content/solutions-page.ts`、`src/components/solutions/*`、`src/components/config/*`（从 BASS V2 提取的通用图片/链接/占位组件）、`src/components/site/PageFooter.astro`。
- 修改：`src/pages/solutions.astro`、`src/lib/content.ts`、`src/lib/assets.ts`、`src/content/pages.ts`（解决方案页面记录与版块）、`src/content/bass-series-page-v2.ts`（复用共享 Footer）、`src/pages/products.astro`（共享 Footer 组件）、`src/content/site-footer.ts`（新增共享 Footer 配置）。
- 删除：`src/components/products-v2/SeriesFooter.astro`（迁移为 `PageFooter`）、旧解决方案占位版块条目。
- 验证：`npm run check`、生产构建与链接校验、新的 `verify:solutions`、`verify:bass`、`verify:nav`、11 视口响应式审计、桌面/手机截图比对。
- 文档：`README.md`、`docs/图片素材需求与尺寸清单.md`、`docs/项目现状与交付说明.md`，并输出全部 pending 项。
