# -*- coding: utf-8 -*-
"""由 materials.json 生成《待补充素材清单》Excel + Markdown。

用法：npm run materials
"""

import io
import json
from collections import Counter, OrderedDict

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter

DATA = json.load(io.open('materials.json', encoding='utf-8'))
XLSX = '待补充素材清单.xlsx'
MD = 'docs/待补充素材清单.md'

PAGE_ORDER = [
    '基础验证', 'Bass产品', '全站 Footer', '解决方案', '关于我们',
    '联系我们', '新闻与洞察', '技术与研发', '能力与验证',
]
PAGE_LABEL = {
    '基础验证': '基础验证（非业务）',
    'Bass产品': 'Bass 产品页 /products/',
    '全站 Footer': '全站页脚',
    '解决方案': '解决方案页 /solutions/',
    '关于我们': '关于我们页 /about/',
    '联系我们': '联系我们页 /contact/',
    '新闻与洞察': '新闻与洞察页 /insights/',
    '技术与研发': '技术与研发页 /technology/',
    '能力与验证': '能力与验证页 /capabilities/',
}

P0_CONTENT = {
    'contact.address', 'contact.email', 'contact.businessHours',
    'site.footer.logo', 'contact.form.submitEndpoint',
    'about.team.1.name', 'about.team.1.role',
    'about.team.2.name', 'about.team.2.role',
    'about.team.3.name', 'about.team.3.role',
    'about.team.4.name', 'about.team.4.role',
}
P2_KEYWORDS = (
    'hero.backgroundPosition', 'hero.overlay', 'search', 'languageSwitch',
    'social.', 'map.notice', 'decorativeMarks', '.link', 'moreLink',
    'form.privacy', 'asset.', 'categories.behavior', 'category.',
)
P0_PREVIEW = {'home.hero.background', 'home.hero.slide.2', 'home.hero.slide.3'}
P1_PREVIEW = {
    'insights.hero.preview', 'contact.hero.preview', 'solutions.hero.preview',
    'insights.featured.preview', 'about.history.preview',
    'products.acoustic.card', 'solutions.acoustic.card',
}

SPEC_HINT = {
    'about.team.1.image': '竖幅人像 1200×1600，正面半身，统一背景',
    'about.team.2.image': '竖幅人像 1200×1600，同上',
    'about.team.3.image': '竖幅人像 1200×1600，同上',
    'about.team.4.image': '竖幅人像 1200×1600，同上',
    'about.equipment.8.image': '白底或透明底抠图，4:3，宽 ≥1600px',
    'products.display.card': '1200×900，显示材料特写',
    'products.ic.card': '1200×900，集成电路材料特写',
    'solutions.display.card': '1600×1000，显示行业应用场景',
    'solutions.ic.card': '1600×1000，半导体行业应用场景',
    'solutions.advantages.feature': '1600×1200，薄片材料纹理（不得用球形材料）',
    'products.bassV2.tBass.app.3.image': '1600×1000，音频设备应用场景',
    'site.footer.background': '2560×1440，深蓝黑材料纹理',
    'insights.topic.2.image': '1600×900，浅蓝灰抽象/层叠材料曲面',
    'insights.topic.3.image': '1600×900，深色研发/声学设备场景',
    'news.placeholder.1': '1600×1000，预留新闻配图',
    'news.placeholder.2': '1600×1000，预留新闻配图',
}

REPLACE_HINT = {
    'home.hero.background': '首页首屏主视觉（材料大片或实拍），1600×640 以上横幅',
    'home.hero.slide.2': '首屏轮播第 2 张，同尺寸横幅',
    'home.hero.slide.3': '首屏轮播第 3 张，同尺寸横幅',
    'products.acoustic.card': '声学材料产品实拍，1200×900',
    'solutions.acoustic.card': '声学应用场景实拍，1600×1000',
    'solutions.principle.card': '多孔结构原理实拍/显微图',
    'solutions.advantages.card': '材料优势配图（薄片纹理）',
    'solutions.hero.preview': '解决方案页首屏大图，1600×900 以上',
    'solutions.principle.1.preview': '原理 Step 1：球形结构放大图',
    'solutions.engineering.preview': '工程支持背景（深色材料纹理）',
    'about.history.preview': '发展历程配图（基地/生产线实拍）',
    'contact.hero.preview': '联系我们首屏（微孔球体或材料特写）',
    'contact.cta.preview': '联系我们 CTA 纹理（深色材料）',
    'insights.hero.preview': '新闻页首屏大图',
    'insights.featured.preview': '精选资讯大图，4:3',
    'insights.topic.1.preview': '专题「材料技术」封面，16:9 深色',
    'insights.cta.preview': '新闻页 CTA 纹理（深色材料）',
}

SECTION_BY_KEY = [
    ('about.team.', '核心团队'),
    ('about.equipment.', '设备投入'),
    ('about.support.', '政府与企业支持'),
    ('about.history.', '发展历程'),
    ('about.profile.', '公司介绍'),
    ('about.hero.', 'Hero'),
    ('contact.cooperation.', '合作咨询'),
    ('contact.cta.', 'CTA'),
    ('contact.form.', '在线留言'),
    ('contact.map.', '联系方式 · 地图'),
    ('contact.address', '联系方式'),
    ('contact.email', '联系方式'),
    ('contact.businessHours', '联系方式'),
    ('contact.hero.', 'Hero'),
    ('contact.office.', '联系方式 · 办公图'),
    ('insights.category', '分类筛选'),
    ('insights.categories', '分类筛选'),
    ('insights.latest.', '最新资讯'),
    ('insights.topics.', '专题洞察'),
    ('insights.featured.', '精选资讯'),
    ('insights.hero.', 'Hero'),
    ('solutions.icon.advantage', '材料优势 · 图标'),
    ('solutions.icon.engineering', '工程支持 · 图标'),
    ('solutions.application', '应用场景'),
    ('solutions.principle', '产品原理'),
    ('solutions.advantages', '材料优势'),
    ('solutions.engineering', '工程支持'),
    ('solutions.hero.', 'Hero'),
    ('solutions.series.', '产品系列'),
    ('products.bassV2.hero.', '系列页 Hero'),
    ('site.footer.', '页脚'),
    ('technology.stage.', '研发流程'),
    ('capabilities.', '能力与验证'),
]


def content_priority(key):
    if key in P0_CONTENT:
        return 'P0'
    if key == 'demo.pending':
        return 'P3'
    if any(word in key for word in P2_KEYWORDS):
        return 'P2'
    return 'P1'


def asset_priority(key):
    if key in ('site.footer.background', 'news.placeholder.1', 'news.placeholder.2'):
        return 'P2'
    return 'P1'


def preview_priority(key):
    if key in P0_PREVIEW:
        return 'P0'
    if key in P1_PREVIEW:
        return 'P1'
    return 'P2'


def action_for(note, kind):
    if kind == 'image':
        return '提供图片文件'
    if '裁切' in note or '遮罩' in note:
        return '确认取值（裁切比例 / 遮罩强度）'
    if '链接' in note or '跳转' in note or '行为' in note or '目标' in note:
        return '确认目标地址/行为'
    if '图标' in note:
        return '提供图标（SVG 优先）或确认用文字替代'
    if '接口' in note or '提交' in note:
        return '提供提交接口地址或确认不做表单'
    return '提供最终文案'


def section_for(item):
    if item.get('section') and item['section'] != '—':
        return item['section']
    for prefix, label in SECTION_BY_KEY:
        if item['key'].startswith(prefix):
            return label
    return '—'


HEAD_FILL = PatternFill('solid', fgColor='1F3A5F')
HEAD_FONT = Font(color='FFFFFF', bold=True, size=11)
THIN = Side(style='thin', color='D0D7DE')
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)
PRIO_FILL = {
    'P0': PatternFill('solid', fgColor='FDE2E1'),
    'P1': PatternFill('solid', fgColor='FFF1CC'),
    'P2': PatternFill('solid', fgColor='EEF2F6'),
    'P3': PatternFill('solid', fgColor='F5F5F5'),
}


def style_sheet(ws, widths, freeze='A2'):
    for idx, width in enumerate(widths, start=1):
        ws.column_dimensions[get_column_letter(idx)].width = width
    for cell in ws[1]:
        cell.fill = HEAD_FILL
        cell.font = HEAD_FONT
        cell.alignment = Alignment(vertical='center', horizontal='left', wrap_text=True)
    ws.row_dimensions[1].height = 26
    for row in ws.iter_rows(min_row=2):
        for cell in row:
            cell.border = BORDER
            cell.alignment = Alignment(vertical='top', wrap_text=True)
    ws.freeze_panes = freeze
    ws.auto_filter.ref = ws.dimensions


wb = Workbook()

# ── 汇总 ───────────────────────────────────────────────────
ws = wb.active
ws.title = '汇总'
total = (
    len(DATA['content']) + len(DATA['assets'])
    + len(DATA['previewAssets']) + len(DATA['rework'])
)
for row in [
    ['待补充素材清单', ''],
    ['生成日期', '2026-11-16'],
    ['数据来源', 'npm run materials（src/content/*.ts + src/lib/assets.ts + 人工维护的设备图现状）'],
    ['', ''],
    ['类别', '数量'],
    ['文案 / 链接待补', len(DATA['content'])],
    ['图片缺失', len(DATA['assets'])],
    ['图片需替换（当前为 CGI 示意图）', len(DATA['previewAssets'])],
    ['设备图需重制（背景与比例不统一）', len(DATA['rework'])],
    ['合计', total],
    ['', ''],
    ['优先级', '含义'],
    ['P0', '上线阻塞：联系方式、Logo、团队姓名/职位、表单接口'],
    ['P1', '内容完整度：主要文案、场景/设备/专题图'],
    ['P2', '体验增强：裁切微调、图标、搜索、语言切换、跳转目标'],
    ['P3', '非业务项（占位机制自检）'],
    ['', ''],
    ['按页面统计', '文案 / 缺失图 / 需替换 / 需重制'],
]:
    ws.append(row)

counter_content = Counter(item['page'] for item in DATA['content'])
counter_assets = Counter()
PREFIX_PAGE = [
    ('products.', 'Bass产品'), ('solutions.', '解决方案'),
    ('about.', '关于我们'), ('insights.', '新闻与洞察'), ('site.', '全站 Footer'),
]
for item in DATA['assets']:
    for prefix, page in PREFIX_PAGE:
        if item['key'].startswith(prefix):
            counter_assets[page] += 1
            break

preview_by_page = OrderedDict()
PREVIEW_PAGE = [
    ('home.', '首页'), ('products.', 'Bass产品'), ('solutions.', '解决方案'),
    ('about.', '关于我们'), ('contact.', '联系我们'), ('insights.', '新闻与洞察'),
]
for item in DATA['previewAssets']:
    for prefix, page in PREVIEW_PAGE:
        if item['key'].startswith(prefix):
            preview_by_page[page] = preview_by_page.get(page, 0) + 1
            break

rework_count = len(DATA['rework'])
for page in PAGE_ORDER:
    if page == '基础验证':
        continue
    ws.append([
        PAGE_LABEL.get(page, page),
        counter_content.get(page, 0),
        counter_assets.get(page, 0),
        0,
        rework_count if page == '关于我们' else 0,
    ])
ws.append(['首页', 0, 0, preview_by_page.get('首页', 0), 0])
for page, count in preview_by_page.items():
    if page == '首页':
        continue
    ws.append([PAGE_LABEL.get(page, page), 0, 0, count, 0])

for col, width in zip('ABCDE', [34, 12, 12, 16, 12]):
    ws.column_dimensions[col].width = width
ws['A1'].font = Font(bold=True, size=16)

# ── 文案待补 ───────────────────────────────────────────────
ws = wb.create_sheet('文案待补')
ws.append(['编号', '优先级', '页面', '区块', '内容键', '需要提供什么', '交付形式', '负责人', '截止日期'])
idx = 0
for item in sorted(
    DATA['content'],
    key=lambda x: (
        PAGE_ORDER.index(x['page']) if x['page'] in PAGE_ORDER else 99,
        content_priority(x['key']),
    ),
):
    idx += 1
    prio = content_priority(item['key'])
    ws.append([
        f'W{idx:03d}', prio, PAGE_LABEL.get(item['page'], item['page']),
        section_for(item), item['key'], item['note'],
        action_for(item['note'], item['kind']), '', '',
    ])
    ws.cell(row=ws.max_row, column=2).fill = PRIO_FILL[prio]
style_sheet(ws, [8, 8, 24, 22, 40, 52, 18, 12, 12])

# ── 图片缺失 ───────────────────────────────────────────────
ws = wb.create_sheet('图片缺失')
ws.append(['编号', '优先级', '资产键', '用途 / 替代说明', '建议规格', '文件名建议', '负责人', '截止日期'])
idx = 0
for item in sorted(DATA['assets'], key=lambda x: asset_priority(x['key'])):
    idx += 1
    key = item['key']
    prio = asset_priority(key)
    ws.append([
        f'I{idx:03d}', prio, key, item['note'] or item['alt'],
        SPEC_HINT.get(key, '宽度 ≥1600px，PNG/JPG'),
        key.replace('.', '-') + '.jpg', '', '',
    ])
    ws.cell(row=ws.max_row, column=2).fill = PRIO_FILL[prio]
style_sheet(ws, [8, 8, 36, 44, 40, 34, 12, 12])

# ── 设备图重制（新增） ─────────────────────────────────────
ws = wb.create_sheet('设备图重制')
ws.append(['编号', '资产键', '现状', '当前问题', '需要重制为', '文件名建议'])
idx = 0
for item in DATA['rework']:
    idx += 1
    ws.append([
        f'E{idx:02d}', item['key'], f"{item['size']}，{item['bg']}",
        item['issue'], item['requirement'],
        '-'.join(item['key'].split('.')[-3:-1]) + '-cutout.png',
    ])
style_sheet(ws, [8, 30, 26, 34, 74, 26])
for row in ws.iter_rows(min_row=2, min_col=5, max_col=5):
    for cell in row:
        cell.fill = PatternFill('solid', fgColor='F3F8FC')

# ── 图片待替换 ─────────────────────────────────────────────
ws = wb.create_sheet('图片待替换')
ws.append(['编号', '优先级', '资产键', '现状', '需要替换为', '负责人', '截止日期'])
idx = 0
for item in sorted(DATA['previewAssets'], key=lambda x: preview_priority(x['key'])):
    idx += 1
    key = item['key']
    prio = preview_priority(key)
    ws.append([
        f'R{idx:03d}', prio, key, 'CGI 示意图',
        REPLACE_HINT.get(key, '同主题正式摄影 / 渲染图'), '', '',
    ])
    ws.cell(row=ws.max_row, column=2).fill = PRIO_FILL[prio]
style_sheet(ws, [8, 8, 38, 40, 42, 12, 12])

# ── 交付说明 ───────────────────────────────────────────────
ws = wb.create_sheet('交付说明')
NOTES = [
    ('怎么交付文案', '在「需要提供什么」右侧写最终措辞，或按编号/内容键逐条回复；每条只给一段最终文案，不要写「待定」占位。'),
    ('怎么交付图片', 'PNG / JPG 原件，宽度 ≥1600px，不要带水印或截图边框；人像竖幅 3:4，场景与设备 4:3 或 16:10。'),
    ('设备图必须抠图', '设备投入这一组（E01–E08）必须交白底或透明底抠图：PNG 透明底优先，可直接融进页面白卡；同一组保持统一视角与光照，去掉原背景、投影硬边与地面杂物。保留原拍摄背景会导致黑白块混排。'),
    ('命名规则', '按「文件名建议」列命名，或直接说明对应编号（W001 / I001 / E01 / R001）。'),
    ('谁来落地', '文案改 src/content/*.ts 的 status 与 value；图片放进 public/assets/ 后运行 npm run images 重新生成 WebP。两件事都不需要改组件。'),
    ('红线', '不得用 AI 生成图冒充基地、团队与设备；不得用球形材料图替代薄片材料；人物与设备不推断姓名、型号、用途；参考图的示例电话与邮箱不得直接采用。'),
    ('优先级含义', 'P0 上线阻塞（联系方式、Logo、团队姓名职位、表单接口）；P1 内容完整度；P2 体验增强；P3 非业务。'),
    ('验收命令', '补齐后运行 npm run build && npm run materials，欠账条数下降且构建无坏链即通过。'),
]
ws.append(['事项', '说明'])
for row in NOTES:
    ws.append(list(row))
style_sheet(ws, [18, 110])

wb.save(XLSX)

# ── Markdown ───────────────────────────────────────────────
lines = [
    '# 待补充素材清单',
    '',
    '> 由 `npm run materials` 生成于 2026-11-16。可编辑版本见项目根目录 `待补充素材清单.xlsx`。',
    '',
    '## 总览',
    '',
    '| 类别 | 数量 |',
    '|---|---:|',
    f"| 文案 / 链接待补 | {len(DATA['content'])} |",
    f"| 图片缺失 | {len(DATA['assets'])} |",
    f"| 图片需替换（当前为 CGI 示意图） | {len(DATA['previewAssets'])} |",
    f"| 设备图需重制（背景与比例不统一） | {len(DATA['rework'])} |",
    f"| **合计** | **{total}** |",
    '',
    '优先级：**P0** 上线阻塞 / **P1** 内容完整度 / **P2** 体验增强 / **P3** 非业务。',
    '',
    '## 一、设备图需重制（8 张，影响最大）',
    '',
    '现有 7 张设备照背景不统一（深色系 4 张、浅色系 3 张），宽高比从 2.6:1 超宽到 3:4 竖幅都有，'
    '最小一张只有 430px 宽，混排后形成“黑白斑马纹”。另有 1 张缺失。',
    '',
    '**统一要求**：' + DATA['rework'][0]['requirement'] + '。',
    '',
    '| 编号 | 资产键 | 现状 | 当前问题 |',
    '|---|---|---|---|',
]
for idx, item in enumerate(DATA['rework'], start=1):
    lines.append(
        f"| E{idx:02d} | `{item['key']}` | {item['size']}，{item['bg']} | {item['issue']} |"
    )

lines += ['', '## 二、图片缺失（16 张）', '',
          '| 编号 | 优先级 | 资产键 | 用途 | 建议规格 |', '|---|---|---|---|---|']
idx = 0
for item in sorted(DATA['assets'], key=lambda x: asset_priority(x['key'])):
    idx += 1
    key = item['key']
    lines.append(
        f"| I{idx:03d} | {asset_priority(key)} | `{key}` | {item['note'] or item['alt']} | "
        f"{SPEC_HINT.get(key, '宽度 ≥1600px')} |"
    )

lines += ['', '## 三、图片需替换（当前为 CGI 示意图，17 处）', '',
          '| 编号 | 优先级 | 资产键 | 现状 | 需要替换为 |', '|---|---|---|---|---|']
idx = 0
for item in sorted(DATA['previewAssets'], key=lambda x: preview_priority(x['key'])):
    idx += 1
    lines.append(
        f"| R{idx:03d} | {preview_priority(item['key'])} | `{item['key']}` | CGI 示意图 | "
        f"{REPLACE_HINT.get(item['key'], '同主题正式摄影 / 渲染图')} |"
    )

lines += ['', '## 四、文案 / 链接待补（97 条）', '']
current_page = None
idx = 0
for item in sorted(
    DATA['content'],
    key=lambda x: (
        PAGE_ORDER.index(x['page']) if x['page'] in PAGE_ORDER else 99,
        content_priority(x['key']),
    ),
):
    if item['page'] != current_page:
        current_page = item['page']
        lines += ['', f"### {PAGE_LABEL.get(current_page, current_page)}", '',
                  '| 编号 | 优先级 | 区块 | 内容键 | 需要提供什么 |', '|---|---|---|---|---|']
    idx += 1
    lines.append(
        f"| W{idx:03d} | {content_priority(item['key'])} | {section_for(item)} | "
        f"`{item['key']}` | {item['note']} |"
    )

lines += [
    '', '## 五、交付方式', '',
    '- 文案：按编号或内容键回复最终措辞，每条一段，不留「待定」占位。',
    '- 图片：PNG/JPG 原件，宽 ≥1600px，无水印；人像竖幅 3:4，场景/设备 4:3 或 16:10。',
    '- **设备图（E01–E08）必须白底或透明底抠图**，PNG 透明底优先；统一视角与光照，去掉原背景与地面杂物。',
    '- 命名：按「文件名建议」或直接标注编号（W001 / I001 / E01 / R001）。',
    '- 红线：不用 AI 图冒充基地/团队/设备；不用球形材料图替代薄片材料；不推断人物与设备信息；不采用参考图的示例电话与邮箱。',
    '- 验收：`npm run build && npm run materials`，欠账下降且无坏链即通过。',
    '',
]

io.open(MD, 'w', encoding='utf-8', newline='\n').write('\n'.join(lines))
print('wrote', XLSX, 'and', MD)
