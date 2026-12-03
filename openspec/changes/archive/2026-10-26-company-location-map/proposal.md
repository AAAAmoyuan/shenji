# Proposal: Company Location Map

## Why

关于我们页面目前没有公司地址与地图可视化区块。参考设计图要求：
- 一张示意地图卡片（带 pin 标记）
- 公司地址文字
- "查看地图" 按钮 —— 手机端打开本机地图 App，电脑端打开网页地图

## What

- 在 AboutPageConfig 中新增 `location` 字段
- 新增 `CompanyLocation.astro` 组件：SVG 占位地图 + 地址 + 跨平台导航按钮
- 导航链接用高德通用 URL（`uri.amap.com/marker`）—— 手机端自动唤起高德 App，电脑端打开高德网页；geo: scheme 作为备选
- 坐标与地址配置在数据层，pending 时按钮禁用

## Scope

### In
- 新增 AboutLocationConfig 类型
- 新建 CompanyLocation.astro 组件
- about-page.ts 增加 location 数据
- about.astro 插入新 section（在 CompanyProfile 之后）
- 高德通用 URL 生成工具函数

### Out
- 不引入 Leaflet / 高德 JS API（无真实瓦片地图渲染）
- 不改联系页 ContactMapConfig
- 不做多地址/多园区
