# Tasks

## 1. 数据与路由

- [x] 1.1 在 `src/lib/routes.ts` 增加 `NavChild` 类型与 `RouteDefinition.children`，为 Bass产品 / 解决方案 / 关于我们 / 新闻与洞察 / 联系我们 配置子标签；首页与两个保留路由不带子标签
- [x] 1.2 在 `assertRegistry()` 中校验子标签 href 必须为站内绝对路径
- [x] 1.3 为 12 个目标 section 补齐锚点 id（solutions × 3、about × 4、insights × 3、contact × 2）

## 2. 导航组件

- [x] 2.1 桌面导航改为纯文字 + 下划线激活态，移除胶囊底色；hover / `:focus-within` / `data-open` 三种状态共用同一套展开样式
- [x] 2.2 增加贴着页头下沿的二级面板（深色实底、仅底部圆角、阴影），最后一个栏目右对齐
- [x] 2.3 页头内层固定为 `--header-height`，使下划线与页头底边对齐、面板无缝衔接
- [x] 2.4 移动端每个栏目增加 44×44 展开按钮（`aria-expanded` / `aria-controls`）与缩进子列表；点击任意链接后关闭菜单
- [x] 2.5 Escape 收起桌面面板并归还焦点；`astro:page-load` / `astro:after-swap` 复位展开状态并补回 `data-js` 标记
- [x] 2.6 禁用 JavaScript 时移动端子列表常显、折叠按钮隐藏（`html:not([data-js])`），不出现死控件

## 3. 验收与文档

- [x] 3.1 扩展 `scripts/verify-navigation.mjs`：5 项有子标签、首页无、hover 展开、6 项子标签、键盘进入、跨页锚点对齐页头、移动端折叠与跳转后关闭；结果 61/61
- [x] 3.2 运行 `npm run check`（0 error）、生产构建（链接校验通过）、`verify:footer`（114/114）、`verify:home-unified`、11 视口审计（断点失败 0）
- [x] 3.3 更新 `README.md` 导航章节、`docs/开发决策与问题记录.md`（D-46）、`docs/项目现状与交付说明.md`

## Workflow follow-up

- 验收通过后归档本 change 并同步 `openspec/specs/site-routing`。
- 子标签清单（尤其是「关于我们」「联系我们」的区段顺序）待业务方确认后可能调整，届时另立 change。
