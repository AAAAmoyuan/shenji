# 歌尔官网导航栏分析（改造参考）

参考对象：<https://www.goertek.com/>（2026-11-16 实测，桌面 1440×900 / 移动 390×844）。
用途：本站主导航「文字链接 + 下划线 + 二级子标签」改造的依据，对应决策 D-46。

![歌尔桌面导航](goertek/01-header.png)

## 1. 结构与几何（实测值）

| 项 | 歌尔实测 | 本站落地 |
|---|---|---|
| 页头 | `position: fixed`，高 71.25px，透明压在首屏上；内页/滚动后变白底深字 | 同样固定悬浮，高 76px（`--header-height`），深色半透明 + 模糊 |
| 栏目 | 7 项 + 语言选择器 `EN ▾`，右对齐，无 Logo 之外的 CTA | 6 项 + `EN` 占位 + `联系` 按钮 |
| 栏目字体 | 15px / 400，白字，行高等于页头高 | `--text-sm` / 500，颜色 `text-muted` |
| 间距 | `li` 左右 margin 11.25px，`inline-block` | 每项 padding-inline 12px，视觉间距 24px |
| 下划线 | `em` 高 1.5px、荧光绿 `#00FF01`，`width: 0 → 100%`，`transition: .3s` | `::after` 高 2px、`--color-accent`，`scaleX(0) → 1`，250ms |
| 下拉面板 | `position:absolute; top:100%; left:50%; translateX(-50%)`，`rgba(0,0,0,.5)`，无圆角、无间隙 | 同样贴页头下沿；深色实底 + 1px 边框 + 仅底部圆角 + 阴影 |
| 子项 | 15px 白字，`padding: 5px 10px`，居中，无图标、无分组 | `--text-sm`，`padding: 8px 12px`，左对齐，hover 有底色 |
| 展开方式 | 纯 CSS hover（无 JS、无 ARIA） | hover + `:focus-within` + `data-open`，支持键盘与 Escape |
| 移动端 | 深色条 + 汉堡，展开全屏菜单 | 保留原 `details` 菜单，栏目右侧加 44×44 折叠按钮 |

## 2. 交互细节

- 面板与栏目**严格居中对齐**，直接挂在页头下沿，视觉上属于页头的一部分。
- 子项之间没有分隔线，靠行高与留白分隔；整块面板没有标题。
- 子项跳到独立 URL（如「了解Goertek → 公司简介」为 `/about/intro.html`），不是页内锚点。
- 没有进入动画，hover 即出现（本站改为 150–250ms 的淡入 + 上移 4px）。
- 页头在首页透明、在内页白底，靠背景反差保证可读性。

## 3. 本站的取舍

| 采纳 | 不采纳 |
|---|---|
| 纯文字栏目 + 下划线激活态（去胶囊） | 荧光绿 `#00FF01`（与本站深色令牌冲突） |
| 面板贴页头下沿、居中对齐、无间隙 | 纯 hover 无键盘支持（本站补 `:focus-within` + Escape） |
| 子项无图标、无分隔线的极简列表 | 独立 URL 的下钻（本站子标签走既有路由 + 页内锚点） |
| 移动端独立展开层级 | 全屏抽屉式菜单（沿用现有 details 面板） |

## 4. 截图索引

| 文件 | 内容 |
|---|---|
| `goertek/01-header.png` | 歌尔桌面导航常态 |
| `goertek/04-hover-first-header.png` | hover「了解Goertek」展开子标签 |
| `goertek/06-hover-product-header.png` | hover「产品&核心能力」展开子标签 |
| `goertek/07-mobile.png` | 移动端页头（汉堡） |
| `goertek/30-new-header.png` | 本站改造后的导航常态 |
| `goertek/32-hover-products.png` | 本站 hover「Bass产品」 |
| `goertek/33-hover-solutions.png` | 本站 hover「解决方案」 |
| `goertek/35-hover-contact.png` | 本站最后一个栏目右对齐面板 |
| `goertek/38-mobile-menu-open.png` | 本站移动端展开子标签 |
