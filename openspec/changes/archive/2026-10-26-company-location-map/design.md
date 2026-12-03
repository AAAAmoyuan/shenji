## Design: Company Location Map

### Component hierarchy
```
about.astro
└── CompanyProfile (existing)
└── CompanyLocation.astro (NEW)
    ├── AboutHero-ish header (number + title + english)
    ├── Map card: SVG schematic + pin + "示意地图" label
    ├── Address line
    └── "查看地图" button → generated URL
└── CoreTeam (existing)
```

### Type: AboutLocationConfig
```ts
interface AboutLocationConfig {
  number: ContentEntry;
  title: ContentEntry;
  english: ContentEntry;
  schematicLabel: ContentEntry;
  address: ContentEntry;
  lat: ContentEntry;        // 纬度
  lng: ContentEntry;        // 经度
  name: ContentEntry;       // POI 名称（打开地图时显示）
  button: SeriesPageLink;   // 查看地图
}
```

### URL generation
```ts
function buildAmapMarkerUrl(lat: number, lng: number, name: string): string {
  return `https://uri.amap.com/marker?position=${lng},${lat}&name=${encodeURIComponent(name)}`;
}
```

### Pending rule
- `lat` or `lng` pending → button disabled, `href: null`, `behavior: 'disabled'`
- `lat` AND `lng` ready → button ready with generated URL

### 参考图视觉
- 浅灰底卡片（跟 about 页面整体一致）
- 地图区域用 SVG 画道路网格 + pin 图标
- "示意地图 · 非真实定位" 小标签浮在地图区左上角
- 地址在下方浅灰 pill 标签
- "查看地图 →" 按钮在底部
