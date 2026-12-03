# Tasks

## 1. 测试基线与矩阵

- [x] 1.1 扩展 `scripts/verify-navigation.mjs` 或新增响应式审计脚本，覆盖 11 个规定视口 × 一级页面/详情页/404；验证输出横向溢出、顶栏遮挡、导航模式与触控目标结果
- [x] 1.2 建立 `docs/responsive-test-matrix.md`，记录 Chrome / Edge 实际版本，百度 / UC 标记“未测试”，IE 11 标记“不支持”；验证每条结果都有状态与备注

## 2. 断点与悬浮顶栏

- [x] 2.1 将断点令牌调整为 30em / 48em / 64em / 90em，并新增紧凑导航（64–80em）与完整导航（>=80em）断点；验证跨断点时布局按定义切换
- [x] 2.2 修复 1024×768 顶栏换行：紧凑桌面导航（隐藏 EN 占位、缩小导航内边距、CTA 改为「联系」）；验证 Chrome 与 Edge 下顶栏单行且高度不超过约 80px
- [x] 2.3 用 `--header-height` 统一首屏留白与滚动偏移；验证 11 个视口下首个内容标题都位于顶栏下方

## 3. 触控目标与组件适配

- [x] 3.1 将 Logo、导航项、菜单按钮、页脚导航、电话与法律链接的触控高度提升到至少 44px；验证审计脚本在手机视口报告 0 个低于 44px 的可见交互目标
- [x] 3.2 验证移动菜单在 320 / 375 / 390 / 430 / 844×390 / 768 下不超出视口；跳转关闭、Escape 关闭、焦点归还全部通过
- [x] 3.3 为 Table 建立窄屏测试样例，验证表格内部滚动、页面无横向溢出、表头语义正确
- [x] 3.4 实现或定义 `ResponsiveImage` 组件契约（宽高或 aspect-ratio、alt、loading、object-fit）；用测试图验证不拉伸、不裁掉主体、无布局跳动
- [x] 3.5 验证关键内容一致性：手机、平板、桌面上产品、技术、联系入口均可达，信息结构不矛盾

## 4. 跨浏览器与渐进增强

- [x] 4.1 在 Chrome 跑完整 11 视口矩阵并记录结果与版本；验证除已标注“有条件通过”外无阻断问题
- [x] 4.2 在 Edge 跑完整矩阵并记录结果与版本；验证 1024×768 顶栏同样单行无遮挡
- [x] 4.3 记录百度 / UC 的实际可获得性；不可获得时保持“未测试”，不写成兼容；记录 IE 11 不支持边界与静态内容可达性
- [x] 4.4 验证渐进增强：禁用 JavaScript 时导航可用；减少动态效果下动画关闭；`backdrop-filter` 缺失时顶栏仍有可读背景
- [x] 4.5 性能检查：记录构建产物与 ClientRouter 体积，确认无第三方阻塞脚本；图片实现后验证首屏 eager、非首屏 lazy、无 CLS

## 5. 缺口与文档

- [x] 5.1 在测试矩阵与 README 中标注搜索、语言切换、表单“未实现”，确认页面没有伪造可用的搜索 / 语言 / 表单 UI
- [x] 5.2 更新 README 的响应式策略、浏览器支持范围、IE 边界、测试命令与矩阵位置；按文档执行一次命令验证可运行

## 6. 验收

- [x] 6.1 跑完整视口 × 浏览器矩阵，修复所有影响主要内容、导航、表单与核心功能的阻断问题
- [x] 6.2 交付测试矩阵、问题清单与修复记录；确认 1024 遮挡、横向溢出、低于 44px 的触控目标均已关闭或明确标注

## 7. Apple Safari

- [x] 7.1 更新 `browser-compatibility` 规范、proposal、design，加入 Safari 桌面（macOS）与 Safari iOS/iPadOS；验证需求、场景与矩阵行齐全
- [x] 7.2 扩展 `scripts/audit-responsive.mjs` 支持 WebKit，安装 WebKit 并跑 11 视口审计；记录 WebKit 版本与结果
- [x] 7.3 扩展 `scripts/verify-navigation.mjs` 支持 WebKit，验证导航、移动菜单、无 JS、reduced motion 与 404
- [x] 7.4 检查 Safari 相关 CSS：`-webkit-backdrop-filter`、View Transitions 回退、`:focus-visible`、`details/summary`、安全区域；修复发现的问题
- [x] 7.5 更新 `docs/responsive-test-matrix.md`：实际 Safari 未测时标“未测试（WebKit 引擎代理 N/N）”，不得写成 Safari 实测通过
- [x] 7.6 最终验收：Chrome / Edge / WebKit 结果可复现，Safari 实际状态与剩余边界记录清楚

## Workflow follow-up

- 本 change 验收通过后再归档。
- 搜索、表单、英文翻译与首页组件分别通过独立 change 实现，不在本 change 内伪造。
