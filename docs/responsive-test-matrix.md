# 响应式与跨浏览器测试矩阵

- **日期**：2026-10-25（初次 2026-10-21；2026-10-24 加入关于我们页复测；2026-10-25 加入联系我们页、新闻与洞察页、主导航精简与六页统一 Footer 复测）
- **站点**：shengji 官网（品牌工作名；规范标题中的 PolyMole 未采用）
- **工具**：Playwright + 系统 Chrome / Edge + Playwright WebKit 27.2；视口模拟
- **原始结果**：`docs/responsive-audit-chrome.json`、`docs/responsive-audit-edge.json`、`docs/responsive-audit-webkit.json`
- **审计范围**：11 个规定视口 × 12 个页面 = 132 项/浏览器；Chrome / Edge / WebKit 各 132 项；另含 8 个断点边界检查

状态定义：**通过** / **有条件通过** / **不支持** / **未测试**。

## 1. 浏览器

| 浏览器 | 版本 | 状态 | 备注 |
|---|---|---|---|
| Chrome 桌面 | 155.0.8059.85 | 通过 | 132/132 项；无横向溢出、无顶栏遮挡、0 个低于 44px 的可见交互目标 |
| Edge Chromium 桌面 | 140.0.3485.81 | 通过 | 132/132 项；结果与 Chrome 一致 |
| WebKit 引擎代理 | 27.2 | 通过 | 132/132 项 + 导航 51/51；仅引擎证据，不等同 Safari 实测 |
| Safari 桌面（macOS） | — | 未测试 | 无 macOS 实机；WebKit 代理通过，不能写成 Safari 实测 |
| Safari iOS/iPadOS | — | 未测试 | 无 iOS 实机；WebKit 桌面代理不能验证安全区域与真实触控 |
| Chrome Android | — | 未测试 | 只有桌面 Chrome 视口模拟，没有实机 |
| 百度浏览器 | — | 未测试 | 本机不可获得 |
| UC 浏览器 | — | 未测试 | 本机不可获得 |
| IE 11 | — | 不支持 | 不承诺 Grid、CSS 变量、动画与客户端路由；静态 HTML 仍含文字、链接与联系方式；未引入 Polyfill |

> 未实机测试的浏览器不得写成“兼容”。百度 / UC / 实际 Safari 需要在目标设备上补测后再更新本表。WebKit 代理通过只说明引擎渲染与交互通过，不等于 Safari 实测通过。

## 2. 视口矩阵

| 视口 | Chrome | Edge | 百度 | UC | IE 11 |
|---|---|---|---|---|---|
| 320×568 | 通过 | 通过 | 未测试 | 未测试 | 不支持 |
| 375×812 | 通过 | 通过 | 未测试 | 未测试 | 不支持 |
| 390×844 | 通过 | 通过 | 未测试 | 未测试 | 不支持 |
| 430×932 | 通过 | 通过 | 未测试 | 未测试 | 不支持 |
| 844×390（横屏） | 通过 | 通过 | 未测试 | 未测试 | 不支持 |
| 768×1024 | 通过 | 通过 | 未测试 | 未测试 | 不支持 |
| 1024×768 | 通过（修复后顶栏 76px 单行） | 通过 | 未测试 | 未测试 | 不支持 |
| 1280×720 | 通过 | 通过 | 未测试 | 未测试 | 不支持 |
| 1366×768 | 通过 | 通过 | 未测试 | 未测试 | 不支持 |
| 1440×900 | 通过 | 通过 | 未测试 | 未测试 | 不支持 |
| 1920×1080 | 通过 | 通过 | 未测试 | 未测试 | 不支持 |

断点边界：479/480、767/768、1023/1024、1439/1440 全部通过；导航在 1024px 从移动菜单切换为桌面导航，顶栏保持 76px、无遮挡。

WebKit 27.2 引擎代理：11 个视口 132/132 通过，断点与 Chrome / Edge 一致。

## 3. Safari / WebKit 专项

| 项目 | WebKit 27.2 代理 | Safari 实际 | 备注 |
|---|---|---|---|
| 11 视口审计 | 通过（132/132） | 未测试 | 无 macOS / iOS 实机 |
| 导航 / URL / 后退 / 刷新 | 通过（39/39） | 未测试 | ClientRouter 在 WebKit 正常 |
| 客户端切换顶栏稳定 | 通过 | 未测试 | 独立 `view-transition-name`；WebKit 导航验收 39/39 |
| `backdrop-filter` | 通过 | 未测试 | 计算值 `blur(14px)`，`-webkit-` 前缀规则存在 |
| `document.startViewTransition` | 可用 | 未测试 | WebKit 27.2 提供该 API |
| `details/summary` 移动菜单 | 通过 | 未测试 | 打开、跳转关闭、Escape、焦点归还通过 |
| 无 JavaScript 回退 | 通过 | 未测试 | 普通整页跳转与激活态可用 |
| reduced motion | 通过 | 未测试 | 过渡缩短到 ≤0.001s |
| 44px 触控目标 | 通过 | 未测试 | 审计 0 个低于 44px |
| iOS 安全区域 | 未验证 | 未测试 | 当前未启用 `viewport-fit=cover`；实机需复核刘海/圆角 |
| 键盘 Tab | 有条件 | 未测试 | macOS Safari 默认可能跳过链接，需开启完整键盘访问；程序化焦点到 main 通过 |

> Safari 行只有在 macOS / iOS 实机测试后才可从“未测试”改为“通过”或“有条件通过”。

## 4. 功能检查

| 项目 | Chrome | Edge | 备注 |
|---|---|---|---|
| 导航 / URL 更新 / 前进后退 / 刷新 / 直达 | 通过 | 通过 | `verify:nav` 51/51 |
| 主导航精简为 6 项 | 通过 | 通过 | 桌面与移动菜单均为 6 项；`/technology/`、`/capabilities/` 保留直达但无主导航激活；默认 Footer 仍 8 项 |
| 六页统一 GlobalFooter | 通过 | 通过 | `verify:footer` 114/114；首页 + 五个内容页单 Footer、5 项导航、政策/辅助图标与 390/768/1440 无溢出；其余页面仍用默认 Footer |
| 关于我们页 `/about/` | 通过 | 通过 | `verify:about` 45/45；6 年份、4 团队卡、3 行表格、8 设备图；桌面/平板/手机无溢出 |
| 新闻与洞察页 `/insights/` | 通过 | 通过 | `verify:insights` 58/58；分类筛选、精选卡、4 最新卡、3 专题卡、CTA、Footer 扩展；桌面/平板/手机无溢出 |
| 联系我们页 `/contact/` | 通过 | 通过 | `verify:contact` 58/58；4 条联系信息、5 表单字段、示意地图、4 合作入口、CTA；桌面/平板/手机无溢出 |
| 移动菜单打开 / 跳转关闭 / Escape / 焦点 | 通过 | 通过 | 320–768 面板不超出视口 |
| 无 JavaScript 回退 | 通过 | 通过 | 普通整页跳转与激活态可用 |
| reduced motion | 通过 | 通过 | 过渡缩短到 ≤0.001s |
| 悬浮顶栏无遮挡 | 通过 | 通过 | 首个内容 top 92px，顶栏 bottom 76px |
| Hero 全幅轮播 + 文字浮层 | 通过 | 通过 | 3 张 CGI 自动切换、序号更新、暂停/播放；文字 z-index 2 > 背景 0 |
| Hero 无 JS / reduced motion | 通过 | 通过 | 首张保持可见，暂停按钮隐藏；WebKit 同样通过 |
| About 单张全幅背景 + 文字浮层 | 通过 | 通过 | 背景 z-index 0、内容 z-index 2；无轮播；基地实景待补说明可见 |
| 客户端切换顶栏稳定 | 通过 | 通过 | 独立 `view-transition-name` + 禁用快照动画；视频帧中顶栏持续可见 |
| 44px 触控目标 | 通过 | 通过 | 审计报告 0 个低于 44px 的可见交互目标 |
| 窄屏表格 | 通过 | 通过 | 320px 下表格容器 286/658 内部滚动；页面溢出 0；6 个 `th scope="col"` |
| 响应式图片 | 通过 | 通过 | 400×300 渲染为 288×216，比例 1.333；alt 存在；`loading="lazy"` |
| backdrop-filter 回退 | 通过 | 通过 | 运行时移除 `@supports` 规则后，顶栏背景由 `rgba(11,13,16,0.82)` 回退为实色 `rgb(11,13,16)`，模糊关闭；WebKit 计算值为 `blur(14px)` |
| 第三方脚本 | 通过 | 通过 | 外部请求 0 |
| 布局偏移（CLS） | 通过 | 通过 | 390×844 与 1280×720 均为 0 |
| 搜索 | 未实现 | 未实现 | 不展示可用搜索 UI |
| 语言切换 | 未实现 | 未实现 | 仅禁用 EN 占位；无英文正文 |
| 表单 | 部分实现 | 部分实现 | 联系页前端校验与错误状态已实现；后端接口未接入，不伪造成功 |
| 真实图片 | 部分实现 | 部分实现 | Hero 3 张 CGI 轮播 + 声学卡 + About 背景（CGI）；显示 / 集成电路 / 场景 / 基地实景仍为占位 |

## 5. 构建与性能

| 指标 | 值 |
|---|---|
| 页面数 | 16 |
| `dist/` 总大小 | 约 808 KB |
| ClientRouter JS | 16,365 B（唯一 JS） |
| 首页图片 | 481,110 B（Hero 3 张 + 声学 1 张 WebP） |
| CSS | 33,428 B |
| 外部请求 | 0 |
| CLS（390 / 1280） | 0 / 0 |

## 6. 问题与修复记录

| 问题 | 严重度 | 状态 | 处理 |
|---|---|---|---|
| 1024×768 桌面导航换行，顶栏 159px 压住内容 | 阻断 | 已修复 | 1024–1279 紧凑导航：隐藏 EN、缩小水平内边距、CTA 改为「联系」；顶栏保持 76px |
| Logo 32px、导航 40px、菜单按钮 40px、页脚链接 19–21px | 阻断 | 已修复 | 全部提升到至少 44px 触控区域 |
| 断点仍为 40 / 48 / 64 / 80em | 中 | 已修复 | 调整为 30 / 48 / 64 / 90em，并增加导航紧凑 / 完整断点 |
| `backdrop-filter` 不支持时背景可能过透 | 中 | 已修复 | 基础实色背景 + `@supports` 内才启用半透明与模糊 |
| 表格 / 图片无窄屏测试 | 中 | 已验证 | 临时测试页验证后移除；Table 与 ResponsiveImage 保留 |
| 搜索 / 语言 / 表单缺失 | 中 | 未实现 | 明确标注，不伪造 UI；另立 change |
| 百度 / UC / Chrome Android 未实机测试 | 中 | 未测试 | 需目标设备补测 |
| Safari 桌面 / iOS 未实机测试 | 中 | 未测试 | WebKit 27.2 代理通过；需 macOS / iOS 补测 |
| iOS 安全区域与 Safari Tab 行为 | 低 | 未验证 | 实机复核；当前未启用 `viewport-fit=cover` |
| IE 11 | 低 | 不支持 | 记录边界，不引入 Polyfill |

## 7. 复现命令

```bash
npm run check
SITE_URL="https://shengji.example" npm run build
SITE_URL="https://shengji.example" npx astro preview --port 4326

npm run audit:responsive
BROWSER=edge npm run audit:responsive
BROWSER=webkit npm run audit:responsive
BASE_URL=http://127.0.0.1:4326 npm run verify:nav
BROWSER=webkit BASE_URL=http://127.0.0.1:4326 npm run verify:nav
```

- `audit:responsive` 输出 `docs/responsive-audit-{browser}.json`。
- `verify:nav` 需通过 `BASE_URL` 指向当前预览端口。

## 8. 剩余边界

- 百度 / UC / Chrome Android / Safari 桌面 / Safari iOS 需实机补测。
- WebKit 27.2 代理通过，但不是 Safari 实测；iOS 安全区域与 Safari Tab 行为需实机复核。
- IE 11 不支持现代完整体验；只保证静态 HTML 中仍有文字、链接与联系方式。
- 搜索、语言切换尚未实现；联系页表单仅前端可用，后端未接入，不声明可提交。
- 新闻页文章详情、分类路由与正式图片尚未确认；当前阅读入口禁用并标记待确认。
- `/technology/` 与 `/capabilities/` 已移出主导航但保留为可达页面；直达时主导航没有激活项。
- 首页与五个内容页使用 `GlobalFooter`；其余页面仍使用默认 Footer，站内存在两种 Footer 是当前规范边界。
- 正式图片、首页组件与栏目内容待后续 change。
