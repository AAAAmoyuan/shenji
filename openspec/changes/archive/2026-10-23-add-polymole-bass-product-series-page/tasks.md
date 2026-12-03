# Tasks

## 1. 导航与内容基础

- [x] 1.1 将 `/products/` 在 `src/lib/routes.ts` 的标签与 `src/content/pages.ts` 的页面标题 / 描述 / 版块条目统一改为「Bass产品」，验证 `npm run check` 通过、导航与页脚均显示新标签、激活态仍对应 `/products/`
- [x] 1.2 在 `src/content/bass-products.ts` 建立 BASS 系列与四型号目录（文案、参数、`status`、来源 note、详情路径），并在 `src/lib/content.ts` 增加 `getBassCatalog()` 与类型；验证重复 key 守卫通过、`npm run pending` 能列出目录中的 pending 参数

## 2. 资源与页面骨架

- [x] 2.1 在 `src/lib/assets.ts` 注册 `products.bass.hero` / `intro` / `usecase`（复用 CGI，`ready`）与四个型号图 key（`pending`）；验证 `AssetImage` 分别输出图片与带 key 的占位，图片容器固定 4:3
- [x] 2.2 用页面组件替换 `src/pages/products.astro` 的占位实现，完成系列 Hero（背景 + scrim + 双 CTA）与系列介绍；验证唯一 `h1`、主 CTA 滚动到选择区、桌面与手机截图无遮挡或溢出

## 3. 选择区与详情面板

- [x] 3.1 实现系列分组 + 四型号 WAI-ARIA tabs、选中态、roving tabindex、方向键 / Home / End，以及单一详情面板（图片、名称、定位、关键参数、详情 CTA）；验证选择后面板内容与 `aria-selected` 同步、焦点保持可见
- [x] 3.2 实现 `?model=` 初始读取、未知值回退 C1、选择时 pushState 与 `popstate` 恢复；验证直达 `/products/?model=v1` 选中 V1、选择 C1→T1 后后退/前进恢复正确，且无 JS 时全部型号摘要与对比表仍可读

## 4. 内容区段

- [x] 4.1 实现特性/价值区与应用场景区（深色方案带、编号、CGI 场景图或占位），验证三/四张卡片在桌面与手机重排、reduced motion 下无动画、内容不依赖悬停
- [x] 4.2 实现选中型号参数表与四型号对比表：D-36 公开集、水分/硅铝比「可提供」、缺失值「待确认」、固定脚注；验证表格语义、选中列非颜色标记、手机内滚动且页面无横向溢出
- [x] 4.3 实现页尾 CTA（联系选型为主、型号详情为辅），验证主 CTA 到 `/contact/`、次 CTA 到当前型号详情页、主次视觉层级清晰

## 5. 验收与文档

- [x] 5.1 新增 `scripts/verify-bass-page.mjs` 与 `verify:bass` 脚本，覆盖默认/指针/键盘选择、URL 直达与未知回退、后退/前进、唯一 `h1`、390 与 1440 无横向溢出、无控制台错误；验证脚本在预览服务上全部通过
- [x] 5.2 运行 `npm run check`、生产构建（含内部链接校验）、`verify:nav` 与 11 视口响应式审计；验证全部通过并留存桌面/手机截图
- [x] 5.3 更新 `README.md` 与 `docs/图片素材需求与尺寸清单.md`，记录 Bass产品页面、`?model=` 状态、D-36 参数口径与新增素材缺口；验证 `npm run pending` 输出与文档一致

## Workflow follow-up

- 验收通过后使用 `/openspec-archive-change` 归档本 change，并同步主规格。
- 正式产品图、场景图与详情页内容另立 change。
