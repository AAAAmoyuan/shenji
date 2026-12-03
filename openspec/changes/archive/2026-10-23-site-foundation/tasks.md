# Tasks

## 1. 工程初始化

- [x] 1.1 初始化 `package.json`、Astro 与 TypeScript strict 配置，加入 build / dev / check 脚本；验证 `npm install` 与 `npm run check` 均成功
- [x] 1.2 配置 `SITE_URL` 环境变量并接入 Astro `site`；验证生产构建缺少变量时失败且错误信息包含 `SITE_URL`
- [x] 1.3 建立最小页面用于验证构建；验证 `npm run build` 生成 `dist/index.html` 且退出码为 0

## 2. 设计令牌与基础组件

- [x] 2.1 在 `src/styles/tokens.css` 定义语义化颜色、字级、行高、间距、断点与聚焦令牌；验证组件样式中检索不到硬编码十六进制颜色
- [x] 2.2 实现 BaseLayout 与 SEO head（lang、title、description、canonical、OG）；验证构建产物包含全部元数据，且缺少描述时开发构建给出警告
- [x] 2.3 实现页头 / 页脚槽位与固定尺寸 LOGO 占位；验证页面输出存在槽位且没有写死的导航链接或版权主体
- [x] 2.4 实现 Container、Section、Button、Link；验证四者在默认 / 悬停 / 键盘聚焦 / 禁用状态下均可渲染，聚焦轮廓可见
- [x] 2.5 实现响应式 Table；验证表格在窄视口内部横向滚动、页面无横向溢出，且表头语义正确

## 3. 内容与占位机制

- [x] 3.1 定义 `key / value / status / note` 类型与 `ContentStore` 接口，提供本地实现与 `manifest.ts`；验证 `pending` 与 `ready` 两种记录分别走占位与正文分支
- [x] 3.2 实现资源注册表与 `getAsset(key)`；验证替换映射后所有引用同步变化，引用不存在的 key 时构建失败并报告 key
- [x] 3.3 实现 Placeholder 的六种形态（image / text / number / list / document / logo）；验证每种形态均显示 key 或「待补充」，且不存在破图
- [x] 3.4 实现 `<Value>` 包装组件；验证把某条记录由 `pending` 改为 `ready` 后页面自动切换，无需改组件
- [x] 3.5 实现 pending 清单脚本并按页面分组输出；验证有 pending 时列出 key，无 pending 时明确报告为空
- [x] 3.6 验证生产构建中的占位与开发构建一致，不因环境切换样式

## 4. 集成与文档

- [x] 4.1 全站构建验证：生产构建产物不含框架运行时，占位样式完整，`dist/` 可被静态服务器直接托管
- [x] 4.2 在 README 记录安装、开发、构建、pending 清单与环境变量用法；按文档逐条执行验证命令均可运行

## Workflow follow-up

- 在 C1 验收通过后归档本 change。
- C2、C3 基于本 change 的令牌、组件与注册表实施。
