/**
 * 导出《待补充素材清单》的原始数据。
 *
 * 用法：npm run materials
 * 输出：materials.json（临时文件，随后由 build-materials-report.py 生成 xlsx + md）
 *
 * 三类来源：
 *   1. content  —— status: pending 的文案与链接
 *   2. assets   —— status: pending 的缺失图片
 *   3. preview  —— 已接入但仍是 CGI 示意图的图片
 *   4. rework   —— 已接入但不符合规范、需要重拍/重制的图片（人工维护）
 */
import { writeFileSync } from 'node:fs';
import { contentStore } from '../src/lib/content';
import { getAsset, listPendingAssets, type AssetEntry } from '../src/lib/assets';
import { imageVariants } from '../src/lib/image-variants';

/** 注册表里的全部 key（用于识别 CGI 预览与设备图现状）。 */
const ALL_ASSET_KEYS: string[] = [
  'home.hero.background',
  'home.hero.slide.2',
  'home.hero.slide.3',
  'products.display.card',
  'products.ic.card',
  'products.acoustic.card',
  'products.c-bass.card',
  'products.v-bass.card',
  'products.t-bass.card',
  'solutions.display.card',
  'solutions.ic.card',
  'solutions.acoustic.card',
  'solutions.principle.card',
  'solutions.advantages.card',
  'home.about.background',
  'home.about.facility',
  'news.placeholder.1',
  'news.placeholder.2',
  'products.bassV2.hero.preview',
  'products.bassV2.cBass.material.preview',
  'products.bassV2.vBass.material.preview',
  'products.bassV2.tBass.material',
  'site.footer.background',
  'solutions.hero.preview',
  'solutions.principle.1.preview',
  'solutions.principle.2.image',
  'solutions.principle.3.image',
  'solutions.advantages.feature',
  'solutions.application.1.image',
  'solutions.application.2.image',
  'solutions.application.3.image',
  'solutions.application.4.image',
  'solutions.series.cBass.preview',
  'solutions.series.vBass.preview',
  'solutions.series.tBass.image',
  'solutions.engineering.preview',
  'about.hero.background',
  'about.history.preview',
  'about.profile.image',
  'about.team.1.image',
  'about.team.2.image',
  'about.team.3.image',
  'about.team.4.image',
  'about.equipment.1.image',
  'about.equipment.2.image',
  'about.equipment.3.image',
  'about.equipment.4.image',
  'about.equipment.5.image',
  'about.equipment.6.image',
  'about.equipment.7.image',
  'about.equipment.8.image',
  'contact.hero.preview',
  'contact.office.image',
  'contact.cta.preview',
  'insights.hero.preview',
  'insights.featured.preview',
  'insights.latest.1.image',
  'insights.latest.2.image',
  'insights.latest.3.image',
  'insights.latest.4.image',
  'insights.topic.1.preview',
  'insights.topic.2.image',
  'insights.topic.3.image',
  'insights.cta.preview',
];

/**
 * 设备投入图现状：尺寸与背景实测于 public/assets/equipment。
 * 统一要求 = 白底或透明底抠图 + 4:3 构图 + 主体居中 + 宽 ≥1600px。
 */
const EQUIPMENT_REWORK = [
  { key: 'about.equipment.1.image', size: '1279×1706（3:4 竖幅）', bg: '黑底', issue: '深色背景，与白底图混排时形成黑块' },
  { key: 'about.equipment.2.image', size: '616×940（竖幅）', bg: '白底', issue: '分辨率偏低，放大后偏软' },
  { key: 'about.equipment.3.image', size: '2572×998（2.6:1 超宽）', bg: '深色底', issue: '比例与其他图差异最大，裁切后只剩中间一条' },
  { key: 'about.equipment.4.image', size: '732×464（3:2 横幅）', bg: '浅底', issue: '分辨率偏低，比例不一致' },
  { key: 'about.equipment.5.image', size: '1279×1706（3:4 竖幅）', bg: '黑底', issue: '深色背景' },
  { key: 'about.equipment.6.image', size: '430×311（1.4:1）', bg: '白底', issue: '分辨率过低，是全组最模糊的一张' },
  { key: 'about.equipment.7.image', size: '1279×1706（3:4 竖幅）', bg: '黑底', issue: '深色背景' },
  { key: 'about.equipment.8.image', size: '缺失', bg: '—', issue: '尚未提供，页面显示占位' },
];

const EQUIPMENT_REQUIREMENT =
  '白底或透明底抠图（PNG 透明底优先，可直接融进白卡）；4:3 构图，设备主体居中并占画面约 80%，四周留安全边距；宽 ≥1600px（竖向设备 1600×2000）；去掉原拍摄背景、投影硬边与地面杂物；同一组设备保持统一视角与光照';

function allAssets(): AssetEntry[] {
  const out: AssetEntry[] = [];
  for (const key of ALL_ASSET_KEYS) {
    try {
      out.push(getAsset(key));
    } catch {
      /* key 已移除则跳过 */
    }
  }
  return out;
}

const pages = await contentStore.listPages();
const pending = await contentStore.listPending();

const sectionOf = new Map<string, { title: string; kind: string }>();
for (const page of pages) {
  for (const section of page.sections) {
    for (const entry of section.entries) {
      sectionOf.set(entry.key, {
        title: section.title.value || section.id,
        kind: entry.kind ?? 'text',
      });
    }
  }
}

const content = pending.map((entry) => {
  const section = sectionOf.get(entry.key);
  return {
    page: entry.page,
    section: section?.title ?? '—',
    key: entry.key,
    kind: section?.kind ?? 'text',
    note: entry.note ?? '',
  };
});

const assets = listPendingAssets().map((asset) => ({
  key: asset.key,
  alt: asset.alt,
  note: asset.note ?? '',
}));

const previewAssets = allAssets()
  .filter((entry) => entry.src?.includes('/assets/materials/'))
  .map((entry) => ({
    key: entry.key,
    src: entry.src ?? '',
    variants: imageVariants[entry.src ?? '']?.length ?? 0,
  }));

const rework = EQUIPMENT_REWORK.map((item) => {
  const asset = allAssets().find((entry) => entry.key === item.key);
  return {
    ...item,
    alt: asset?.alt ?? '',
    requirement: EQUIPMENT_REQUIREMENT,
  };
});

writeFileSync(
  'materials.json',
  JSON.stringify({ content, assets, previewAssets, rework }, null, 2),
  'utf8',
);

console.log(
  `文案 ${content.length} 条 / 缺失图片 ${assets.length} 张 / CGI 待替换 ${previewAssets.length} 处 / 设备图待重制 ${rework.length} 张`,
);
