# Proposal: home

## Why

C2 已提供 8 条独立 URL、客户端切换、页面模型与占位机制，但 `/` 仍是空壳。业务方已通过 `参考图/首页参考图组件拆解与OpenSpec实施说明.md` 给出首页组件清单与结构，现在可以按该清单实现首页，而不再停留在空容器。

## What Changes

- 保留 `HomeShell` + 有序组件配置 + 注册表：首页由组件组合，不在一个巨型页面里写死所有标记。
- 实现 **6 个核心区**，顺序为：
  1. **HeroSection**：眉题、两行主标题、描述、双 CTA、材料主视觉、产品标注与序号。
  2. **MetricsStrip**：6 个有出处指标 + 收尾入口，桌面横向、手机两列。
  3. **ProductCategoryShowcase**：栏目介绍 + 3 张产品分类卡（整卡可点）。
  4. **SolutionShowcase**：栏目介绍 + 3 张编号场景卡（显示 / 半导体 / 声学）。
  5. **RAndDProcess**：六阶段横向流程，桌面横向、手机纵向。
  6. **CompanyOverview**：公司简介 + 基地图片位 + 3 项能力摘要。
- 建立首页内容记录与语义资源 key；Hero 与声学分类使用现有 CGI 材料图，显示 / 集成电路 / 场景 / 基地图缺失处使用显眼占位。
- 指标只使用草稿可追溯的 6 项，**不采用参考图里的 "3+" 基地数**（T11 未决）。
- 响应式、触控目标、减少动态效果沿用 `responsive-compatibility`。
- 组件配置有且仅有一个标题组件（Hero）负责 `h1`。

**明确排除**：第 7–8 区（发展历程、案例、新闻、联系 CTA）不在本次首页第一版；页脚使用全站现有 Footer。搜索、表单、英文正文仍不实现。

**内容边界**：参考图拆解中的示例文案按设计稿使用并在内容记录中标注来源；企业事实、数字与能力声明只使用草稿 / 搭建框架已有出处，缺失处保持占位。基地实景必须用真实照片，禁止 AI 建筑图。

## Capabilities

### New Capabilities

- `home-page`: 首页组件组合、六个核心区的结构 / 内容 / 响应式 / 可见性规则，以及组件注册与唯一 `h1` 契约。

### Modified Capabilities

无（复用 `placeholder-system`、`design-system`、`content-model`、`site-routing` 与 `responsive-layout` 的既有行为）。

## Impact

- 新增：`src/components/home/*`（Hero、Metrics、Products、Solutions、Process、About、SectionIntro、ProcessIcon、registry、HomeShell）、`src/content/home.ts`、`src/content/home-config.ts`、`src/components/AssetImage.astro`。
- 修改：`src/pages/index.astro`、`src/content/pages.ts`、`src/lib/assets.ts`、`src/styles/tokens.css`、`Button.astro`。
- 新增素材：`public/assets/materials/hero-porous.webp`、`acoustic-porous.webp`（由现有 CGI 压缩）。
- 验证：`npm run check`、生产构建、11 视口审计、导航验收、首页截图检查。
