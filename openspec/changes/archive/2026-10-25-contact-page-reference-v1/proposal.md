# Proposal: contact-page-reference-v1

## Why

`/contact/` 目前仍由占位骨架渲染。用户已提供《PolyMole 官网「联系我们」页面规范（OpenSpec）》，要求按参考图自上而下重建「联系我们」页面，并把无法确认的文案、联系方式、图片、地图、表单接口与链接全部保留为可配置的待确认项，不得虚构业务数据或伪造提交成功。

## What Changes

- `/contact/` 由占位页改为正式「联系我们」页面，严格按以下顺序渲染：
  1. 深色 Hero：`CONTACT US` / `联系我们` / `以材料创新，拓展声学边界` / 公司名称，右侧微孔球体材料主视觉，底部亮蓝短线
  2. `01 联系方式`：左侧四条联系信息（公司地址、联系电话、邮箱、工作时间），右侧办公前台图片
  3. `02 在线留言`：左侧两行双字段 + 全宽留言框 + 提交按钮，右侧地图位置卡片
  4. `03 合作咨询`：四项横向入口（产品咨询、商务合作、技术支持、其他咨询）
  5. 深色圆角 CTA 横幅：左侧文案与描边按钮，右侧材料纹理
  6. 深色页面级 Footer：复用现有共享组件
- 顶部导航保留现有 `Nav`，本 change 不重做导航；不添加参考图之外的新闻、案例、FAQ、社交墙或订阅模块。
- **全部未知项配置化**：地址、邮箱、工作时间、办公图、地图、表单接口、合作咨询说明与跳转行为、CTA 目标等进入内容层；`pending` 时显示显眼占位，未知链接不伪装为可用链接。
- 联系方式遵循项目权威决策：联系电话使用 D-29 已确认的 `13675604767` 与联系人「杨磊」；不采用参考图中的 `+86 0755 1234 5678`、`info@sejitek.com`、`SEJITEK`、`© 2024`。
- 表单实现可访问的前端校验、错误提示与可替换的提交处理器；后端接口未确认前明确提示「本次未发送」，不伪造成功状态。
- 响应式：桌面双栏 / 表单与地图并排 / 四项横排；平板保留双栏并按可读性收缩、合作咨询两列；手机纵向堆叠、表单单列、合作咨询两列或单列，不横向溢出。
- 新增 `verify:contact` 验收脚本，并同步导航验收、响应式审计、README、素材清单与项目现状文档。

**明确排除**：真实表单后端、验证码/反垃圾、隐私同意流程、真实地图供应商与坐标、正式办公照片、正式图标库、搜索/语言切换交互、顶部导航改造。

## Capabilities

### New Capabilities

- `contact-page`: 联系我们页的区块顺序、联系信息、留言表单与地图卡片、合作咨询入口、CTA、共享 Footer、待确认配置、响应式与无障碍行为。

### Modified Capabilities

<!-- 无：站点路由与占位机制的系统级要求不变，本 change 只把 /contact/ 从占位页替换为正式页面。 -->

## Impact

- 新增：`src/content/contact-page.ts`、`src/components/contact/*`、`scripts/verify-contact-page.mjs`、`openspec/changes/contact-page-reference-v1/**`。
- 修改：`src/pages/contact.astro`、`src/lib/content.ts`（类型与 `getContactPage()`）、`src/lib/assets.ts`（`contact.*` 资源 key）、`src/content/pages.ts`（联系我们页区块清单）、`package.json`（`verify:contact`）、`scripts/verify-navigation.mjs`、`scripts/audit-responsive.mjs`。
- 复用：`Nav`、`BaseLayout`（`footerMode="flush"`）、`PageFooter` + `site-footer.ts`、`ConfigImage`、`PendingTag`、`Placeholder`。
- 验证：`npm run check`、生产构建与链接校验、`verify:contact`、`verify:nav`、`verify:about`、`verify:bass`、`verify:solutions`、11 视口响应式审计、桌面/手机截图。
- 文档：`README.md`、`docs/图片素材需求与尺寸清单.md`、`docs/项目现状与交付说明.md`、`docs/开发决策与问题记录.md`。
