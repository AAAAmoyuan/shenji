import type { ContentEntry } from '@/lib/content-types';

export interface ChartPoint {
  x: number; // 原始频率 Hz 或量纲值（如 dB、mm）
  y: number;
}

export interface ChartSeries {
  label: string;
  color: string;
  dashed: boolean;
  points: ChartPoint[];
}

export interface ChartAnnotation {
  frequency: number; // 原始频率 Hz
  label: string;
  textAnchor: 'start' | 'end' | 'middle';
  yOffset?: number; // 在原始 y 轴方向的偏移量
}

export interface AcousticChartConfig {
  title: string;
  description: string;
  yUnit: string;       // '声压级 (dB)' | '振幅 (mm)'
  yRange: [number, number];
  yTicks: number[];
  xRange: [number, number];
  xTicksHz: number[];
  series: ChartSeries[]; // 恰好两条：优化方案 / 基准方案
  annotations: ChartAnnotation[];
}

export interface AcousticPerformanceConfig {
  eyebrow: string;
  title: string;
  intro: string;
  footerNote: string;
  charts: AcousticChartConfig[];
}

// ──────────────────────────────────────────────────────────────────────
// 参考图数据分析：手工估算折线点（密集采样，对数刻度下视觉自然）
// 频率轴用对数刻度：log10(20)=1.3, log10(20000)=4.3，跨度 3.0
// ──────────────────────────────────────────────────────────────────────

const OPTIMIZED_COLOR = '#2c83bd';
const BASELINE_COLOR = '#c0cdd6';

// 频响变化 — ΔSPL @ 400Hz
// 优化方案在 400Hz 附近 +6dB 波峰，高频持续增益
// 基准方案相对平坦，整体在 0dB 附近小幅波动
const frequencyResponseChart: AcousticChartConfig = {
  title: '频响变化',
  description: '观察目标频段的灵敏度变化，最大 5dB。',
  yUnit: '声压级 (dB)',
  yRange: [-20, 10],
  yTicks: [-20, -10, 0, 10],
  xRange: [20, 20000],
  xTicksHz: [20, 100, 1000, 10000, 20000],
  series: [
    {
      label: '优化方案',
      color: OPTIMIZED_COLOR,
      dashed: false,
      points: [
        { x: 20,    y: -14 },
        { x: 50,    y: -8  },
        { x: 100,   y: -4  },
        { x: 200,   y: +1  },
        { x: 300,   y: +5  },
        { x: 400,   y: +6  },   // ← ΔSPL 标注点
        { x: 600,   y: +4  },
        { x: 1000,  y: +2  },
        { x: 2000,  y: 0   },
        { x: 4000,  y: -2  },
        { x: 8000,  y: -5  },
        { x: 16000, y: -9  },
        { x: 20000, y: -11 },
      ],
    },
    {
      label: '基准方案',
      color: BASELINE_COLOR,
      dashed: true,
      points: [
        { x: 20,    y: -16 },
        { x: 50,    y: -12 },
        { x: 100,   y: -8  },
        { x: 200,   y: -5  },
        { x: 300,   y: -3  },
        { x: 400,   y: -2  },
        { x: 600,   y: -3  },
        { x: 1000,  y: -4  },
        { x: 2000,  y: -5  },
        { x: 4000,  y: -6  },
        { x: 8000,  y: -8  },
        { x: 16000, y: -11 },
        { x: 20000, y: -13 },
      ],
    },
  ],
  annotations: [
    { frequency: 400, label: 'ΔSPL @ 400Hz', textAnchor: 'middle', yOffset: 16 },
  ],
};

// 振幅响应 — 最大振幅
// 两条曲线都是快速上升→达到峰值→缓慢下降的形态
const amplitudeResponseChart: AcousticChartConfig = {
  title: '振幅响应',
  description: '观察同等功耗下的振幅变动。',
  yUnit: '振幅 (mm)',
  yRange: [0, 5.0],
  yTicks: [0, 1, 2, 3, 4, 5.0],
  xRange: [20, 20000],
  xTicksHz: [20, 100, 1000, 10000, 20000],
  series: [
    {
      label: '优化方案',
      color: OPTIMIZED_COLOR,
      dashed: false,
      points: [
        { x: 20,    y: 0.3 },
        { x: 50,    y: 1.8 },
        { x: 100,   y: 3.2 },
        { x: 200,   y: 4.5 },   // ← 峰值
        { x: 300,   y: 4.3 },
        { x: 500,   y: 3.8 },
        { x: 1000,  y: 3.0 },
        { x: 2000,  y: 2.2 },
        { x: 4000,  y: 1.5 },
        { x: 8000,  y: 0.9 },
        { x: 16000, y: 0.4 },
        { x: 20000, y: 0.2 },
      ],
    },
    {
      label: '基准方案',
      color: BASELINE_COLOR,
      dashed: true,
      points: [
        { x: 20,    y: 0.2 },
        { x: 50,    y: 1.2 },
        { x: 100,   y: 2.4 },
        { x: 200,   y: 3.5 },   // ← 峰值
        { x: 300,   y: 3.3 },
        { x: 500,   y: 2.8 },
        { x: 1000,  y: 2.1 },
        { x: 2000,  y: 1.5 },
        { x: 4000,  y: 1.0 },
        { x: 8000,  y: 0.6 },
        { x: 16000, y: 0.3 },
        { x: 20000, y: 0.15 },
      ],
    },
  ],
  annotations: [
    { frequency: 200, label: '最大振幅', textAnchor: 'middle', yOffset: 14 },
  ],
};

// 低频增益 — BASS 系列对比
// 低频优化方案比基准方案提升显著（+10dB 量级），高频趋同
const bassGainChart: AcousticChartConfig = {
  title: '低频增益',
  description: '后腔等效扩容，增强低频增益，扩容系列可达 2 倍。',
  yUnit: '声压级 (dB)',
  yRange: [-30, 20],
  yTicks: [-30, -20, -10, 0, 10, 20],
  xRange: [20, 20000],
  xTicksHz: [20, 100, 1000, 10000, 20000],
  series: [
    {
      label: '优化方案',
      color: OPTIMIZED_COLOR,
      dashed: false,
      points: [
        { x: 20,    y: 18 },
        { x: 30,    y: 19 },    // ← 波峰
        { x: 50,    y: 16 },
        { x: 100,   y: 11 },
        { x: 200,   y: 6  },
        { x: 400,   y: 2  },
        { x: 1000,  y: -2 },
        { x: 2000,  y: -6 },
        { x: 4000,  y: -10 },
        { x: 8000,  y: -15 },
        { x: 16000, y: -22 },
        { x: 20000, y: -26 },
      ],
    },
    {
      label: '基准方案',
      color: BASELINE_COLOR,
      dashed: true,
      points: [
        { x: 20,    y: 6  },
        { x: 30,    y: 7  },
        { x: 50,    y: 4  },
        { x: 100,   y: -1 },
        { x: 200,   y: -5 },
        { x: 400,   y: -8 },
        { x: 1000,  y: -10 },
        { x: 2000,  y: -14 },
        { x: 4000,  y: -18 },
        { x: 8000,  y: -22 },
        { x: 16000, y: -27 },
        { x: 20000, y: -30 },
      ],
    },
  ],
  annotations: [
    { frequency: 30, label: 'BASS 系列对比', textAnchor: 'middle', yOffset: 18 },
  ],
};

export const acousticPerformanceConfig: AcousticPerformanceConfig = {
  eyebrow: 'ACOUSTIC PERFORMANCE',
  title: '声学表现',
  intro: '通过多孔结构实现空气分子的动态吸附与脱附，调节后腔压力，优化声学表现。',
  footerNote: '示意图，实际表现以测试数据为准。',
  charts: [frequencyResponseChart, amplitudeResponseChart, bassGainChart],
};

// ──────────────────────────────────────────────────────────────────────
// 辅助：对数刻度频率格式化
// ──────────────────────────────────────────────────────────────────────

export function formatFrequency(hz: number): string {
  if (hz >= 1000) return `${hz / 1000}k`;
  return String(hz);
}

export function formatNumber(n: number): string {
  if (Math.abs(n - Math.round(n)) < 0.01) return String(Math.round(n));
  return n.toFixed(n < 1 ? 1 : 1);
}
