# browser compatibility Specification

## Purpose

明确现代浏览器支持范围、旧浏览器边界与渐进增强策略，确保新特性缺失时内容与关键操作仍然可用，并用可追溯的测试记录取代口头兼容声明。

## Requirements

### Requirement: Modern browser support set
站点 MUST 正式支持当前稳定的 Chrome 桌面端、Chrome Android 端、Edge Chromium、Safari 桌面端（macOS）与 Safari iOS/iPadOS；百度浏览器与 UC 浏览器 MUST 在可获得的实际产品环境中测试后记录版本与结果。

#### Scenario: Chrome and Edge
- **WHEN** 在 Chrome 与 Edge 稳定版打开站点
- **THEN** 导航、页面切换、后退、移动菜单与 404 正常工作
- **THEN** 无阻断性控制台错误

#### Scenario: Safari desktop and iOS
- **WHEN** 在 Safari 桌面端或 Safari iOS/iPadOS 打开站点
- **THEN** 导航、页面切换、后退、移动菜单与 404 正常工作
- **THEN** 触控目标、固定顶栏与安全区域不遮挡核心内容

#### Scenario: Baidu or UC unavailable
- **WHEN** 百度或 UC 的实际环境不可获得
- **THEN** 测试矩阵标记为“未测试”
- **THEN** 不得写成“兼容”或“通过”

### Requirement: IE 11 boundary
Internet Explorer 11 MUST NOT 作为现代完整体验的默认支持目标；在没有明确业务要求时 MUST NOT 为 IE 重写整站或引入整套 Polyfill。

#### Scenario: No IE requirement
- **WHEN** 项目没有明确的 IE 使用方
- **THEN** 不承诺 IE 下的布局、Grid、动画与客户端路由
- **THEN** 测试矩阵将 IE 11 标为“不支持”

#### Scenario: Basic content remains reachable
- **WHEN** 使用不支持的旧浏览器读取页面
- **THEN** 静态文字、主要链接与联系方式仍存在于 HTML 中
- **THEN** 文档说明视觉与交互不保证

#### Scenario: New IE requirement appears
- **WHEN** 业务方提出强制 IE 11 要求
- **THEN** 先做技术栈与功能可行性评估
- **THEN** 另立兼容方案，不在本 change 中承诺

### Requirement: Safari-specific rendering and fallback
Safari MUST 获得可用的现代体验；`backdrop-filter` MUST 同时提供 `-webkit-` 前缀与实色回退；View Transitions 不支持时 MUST 退化为普通页面导航；焦点、`details` 菜单与安全区域 MUST 不遮挡核心操作。

#### Scenario: Safari blur and fallback
- **WHEN** Safari 支持或忽略 `backdrop-filter`
- **THEN** 顶栏分别使用模糊或实色背景
- **THEN** 导航文字保持可读

#### Scenario: Safari without View Transitions
- **WHEN** Safari 不支持跨文档 View Transitions
- **THEN** 导航仍更新 URL 并渲染目标页面
- **THEN** 不出现空白页

#### Scenario: iOS safe area
- **WHEN** 在带刘海或圆角的 iOS/iPadOS 设备上打开站点
- **THEN** 固定顶栏与页面标题不被安全区域裁切

### Requirement: Safari testing uses real products
Safari 桌面端、Safari iOS/iPadOS 的兼容结论 MUST 来自实际 Safari；Playwright WebKit 等引擎代理测试 MUST 单独标注，不得替代 Safari 实测结论。

#### Scenario: WebKit proxy result
- **WHEN** 只在 WebKit 引擎中完成测试
- **THEN** 矩阵记录“WebKit 引擎代理”与结果
- **THEN** Safari 实际状态仍为“未测试”

#### Scenario: Real Safari available
- **WHEN** 在 macOS 或 iOS/iPadOS 的 Safari 中完成测试
- **THEN** 记录设备、系统版本与 Safari 版本
- **THEN** 将对应 Safari 行更新为“通过”或“有条件通过”

### Requirement: Progressive enhancement
新式视觉与交互特性 MUST 作为渐进增强；特性缺失时内容、导航与关键操作 MUST 仍然可用。

#### Scenario: Backdrop filter unsupported
- **WHEN** 浏览器不支持 `backdrop-filter`
- **THEN** 悬浮顶栏仍保持可读背景
- **THEN** 导航与页面切换不受影响

#### Scenario: View Transitions unsupported
- **WHEN** 浏览器不支持 View Transitions 或禁用 JavaScript
- **THEN** 导航退化为普通整页跳转
- **THEN** 目标页面完整渲染

#### Scenario: Animation disabled
- **WHEN** 系统启用减少动态效果
- **THEN** 非必要动画被关闭或显著减弱
- **THEN** 所有关键操作仍可完成

### Requirement: Feature detection over browser sniffing
功能支持 MUST 通过特性检测或能力判断决定，MUST NOT 仅依赖浏览器名称或 User-Agent 分支。

#### Scenario: Capability branching
- **WHEN** 代码需要在两种行为间回退
- **THEN** 依据实际能力（如 API 是否存在）判断
- **THEN** 不以浏览器品牌字符串作为唯一条件

### Requirement: CSS and JavaScript compatibility review
CSS 与 JavaScript MUST 使用目标浏览器广泛支持的语法；构建输出 MUST 经过检查；引入转译或 Polyfill 前 MUST 评估必要性、维护状态与安全性。

#### Scenario: Build output review
- **WHEN** 执行生产构建
- **THEN** 产物不包含目标浏览器无法解析的语法
- **THEN** 不引入无依据的过时依赖

#### Scenario: Polyfill decision
- **WHEN** 考虑引入 Polyfill
- **THEN** 记录它解决的具体兼容问题
- **THEN** 若目标浏览器不需要，则不引入

### Requirement: Key interaction fallbacks
导航、页面切换、表单提交与搜索等关键交互 MUST 有明确错误处理与可理解的回退状态。

#### Scenario: Navigation failure
- **WHEN** 客户端切换失败
- **THEN** 用户仍可通过普通链接到达目标页面
- **THEN** 不出现空白页

#### Scenario: Form or search unavailable
- **WHEN** 表单或搜索尚未实现或提交失败
- **THEN** 页面明确说明状态
- **THEN** 提供联系入口等替代路径

### Requirement: Performance does not block core access
首屏关键图片 MUST 合理压缩与定尺寸；非首屏图片 MUST 延迟加载；第三方脚本 MUST NOT 阻塞导航、产品浏览与联系入口。

#### Scenario: Mobile network
- **WHEN** 在移动网络加载页面
- **THEN** 导航与主要内容优先可用
- **THEN** 图片加载不造成明显布局跳动

#### Scenario: Third-party scripts
- **WHEN** 页面包含第三方脚本
- **THEN** 核心导航与联系入口不依赖其加载完成
- **THEN** 脚本失败不导致页面不可用

### Requirement: Test status is recorded honestly
测试结果 MUST 使用“通过 / 有条件通过 / 不支持 / 未测试”四类状态，并记录浏览器名称、版本、视口与日期；未测试 MUST NOT 描述为兼容。

#### Scenario: Deliver test matrix
- **WHEN** 本 change 验收
- **THEN** 交付视口 × 浏览器测试矩阵
- **THEN** 每条结果包含状态与备注
- **THEN** 修复记录与剩余问题一并列出

#### Scenario: Conditional pass
- **WHEN** 某功能在目标浏览器可用但有视觉或交互差异
- **THEN** 标记为“有条件通过”
- **THEN** 说明差异与影响范围
