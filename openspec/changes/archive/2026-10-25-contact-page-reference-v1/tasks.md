# Tasks

## 1. 内容与资源基础

- [x] 1.1 在 `src/content/contact-page.ts` 建立 Hero、联系方式、留言表单、地图卡片、合作咨询、CTA 与 Footer 配置，并在 `src/lib/content.ts` 增加类型与 `getContactPage()`；验证构建期 4 / 5 / 4 数量校验、必需的 name / phone / email / message 字段集合、未知字段抛错
- [x] 1.2 在 `src/lib/assets.ts` 注册 `contact.hero.preview`（CGI 开发预览）、`contact.office.image`（pending）、`contact.cta.preview`（CGI 开发预览）；验证预览图渲染并标注非最终素材、占位图显示 key 且不破图

## 2. 页面与区块

- [x] 2.1 将 `src/pages/contact.astro` 从占位页改为 `BaseLayout footerMode="flush"` + `Nav` + Contact 页面；验证页面只有一个 `h1`、导航「联系我们」激活、无参考图外模块
- [x] 2.2 实现 `ContactHero`：全宽深色背景、`CONTACT US`、`联系我们`、描述、公司名称与短亮蓝线，右侧微孔材料预览；验证桌面/手机文字可读、不遮挡导航、无 CTA
- [x] 2.3 实现 `ContactInfo` 与 `ContactIcon`：左栏四条联系信息（地址 / 电话 / 邮箱 / 工作时间），右栏办公图；电话使用 D-29 的 13675604767 与联系人杨磊并输出 `tel:`；地址、邮箱、工作时间显示待确认；验证顺序、图标一致性、图片比例
- [x] 2.4 实现 `ContactMessage`：左侧 5 字段表单（两行双字段 + 全宽留言框 + 左侧深色提交按钮），右侧示意地图卡片；验证可访问 label、必填/格式校验、错误关联、无接口时不伪造成功、地图标注「示意地图 · 非真实定位」、查看地图按钮不可跳转
- [x] 2.5 实现 `ContactCooperation`：编号 `03`、标题、英文副标题、引导语与恰好 4 项入口；每项含线性图标、标题、待确认说明与箭头，整项为按钮，点击滚动至表单并聚焦姓名；验证键盘可用、桌面四列
- [x] 2.6 实现 `ContactCta`：深色圆角横幅，左侧标题/说明/描边按钮，右侧材料纹理；验证按钮滚动至表单、尊重减少动态效果、不遮挡 Footer
- [x] 2.7 接入共享 `PageFooter`：页面仅一个深色 Footer，品牌/导航/CN-EN/版权位置正确；验证搜索与最右图标禁用、品牌为深圳生玑科技有限公司 / shengji、版权 2026

## 3. 待确认与响应式

- [x] 3.1 将所有未确认文案、图片、联系方式、地图与链接接入 pending 清单，未确认链接 `href: null`；验证 `npm run pending` 与页面「待确认」标记一致，无 `href="#"`、空链接或参考图示例邮箱/电话
- [x] 3.2 完成响应式：桌面联系信息 40/60、表单+地图并排、合作四项横排；平板收缩双栏、合作两列；手机纵向堆叠、表单单列、留言框全宽、合作两列或单列；验证 320–1920 无横向溢出、所有联系条目/字段/入口不丢失

## 4. 验收与文档

- [x] 4.1 新增 `scripts/verify-contact-page.mjs` 与 `verify:contact`：区块顺序、Hero 文案、四条联系信息、确认电话、5 个表单字段、必填错误、未接入接口状态、地图示意标注、4 个合作入口、CTA、单 Footer、pending 标记、390/768/1440 无溢出、无控制台错误、无 JS 全内容；验证脚本全部通过
- [x] 4.2 更新 `scripts/verify-navigation.mjs` 与 `scripts/audit-responsive.mjs` 以适配联系我们页；运行 `npm run check`、生产构建（含链接校验）、`verify:contact`、`verify:nav`、`verify:about`、`verify:bass`、`verify:solutions` 与 11 视口审计
- [x] 4.3 更新 `README.md`、`docs/图片素材需求与尺寸清单.md`、`docs/项目现状与交付说明.md`、`docs/开发决策与问题记录.md`，记录六区域结构、表单状态、共享 Footer、pending 清单与素材缺口；保存桌面/手机截图并核对文档与实现一致

## Workflow follow-up

- 验收通过后归档本 change，并同步主规格。
- 表单后端、真实地图、正式办公照片与图标库、合作咨询跳转流程另立 change。
