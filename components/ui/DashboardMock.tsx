'use client';

import { useEffect, useState } from 'react';

/* ─── Types ─────────────────────────────────────────────────── */
export interface KpiCard {
  label: string;
  value: string;
  change?: string;
  positive?: boolean;
  color?: string;
}

export interface ChartBar {
  height: number; // 0-100
  label?: string;
  highlight?: boolean;
}

export interface DataRow {
  label: string;
  value: string;
  status?: 'green' | 'amber' | 'red' | 'blue';
}

export interface DashboardMockProps {
  title: string;
  subtitle?: string;
  accentColor?: string;
  kpis: KpiCard[];
  chartBars?: ChartBar[];
  rows?: DataRow[];
  animate?: boolean;
}

const STATUS_COLORS = {
  green: '#0F6E56',
  amber: '#EF9F27',
  red: '#D85A30',
  blue: '#378ADD',
};

/* ─── Component ─────────────────────────────────────────────── */
export function DashboardMock({
  title,
  subtitle = 'Live · Updated just now',
  accentColor = '#0F6E56',
  kpis,
  chartBars = [],
  rows = [],
  animate = true,
}: DashboardMockProps) {
  const [mounted, setMounted] = useState(false);
  const [activeDot, setActiveDot] = useState(0);

  // Stagger mount animation
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 200);
    return () => clearTimeout(t);
  }, []);

  // Cycle the live indicator
  useEffect(() => {
    if (!animate) return;
    const id = setInterval(() => setActiveDot((d) => (d + 1) % kpis.length), 2800);
    return () => clearInterval(id);
  }, [animate, kpis.length]);

  return (
    <div
      className="rounded-2xl overflow-hidden shadow-2xl"
      style={{
        background: 'linear-gradient(160deg, #091627 0%, #0D2B52 60%, #0a2d1f 100%)',
        border: `1px solid ${accentColor}30`,
        opacity: mounted ? 1 : 0,
        transform: mounted ? 'none' : 'translateY(16px)',
        transition: 'opacity 0.7s ease, transform 0.7s ease',
      }}
    >
      {/* Window chrome */}
      <div
        className="px-4 py-3 flex items-center justify-between border-b"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            {['#ff5f57', '#ffbd2e', '#28ca40'].map((c) => (
              <div key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />
            ))}
          </div>
          <span className="text-xs text-white/50 font-medium">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: accentColor }}
          />
          <span className="text-[10px]" style={{ color: accentColor }}>{subtitle}</span>
        </div>
      </div>

      <div className="p-5">
        {/* KPI Grid */}
        <div className={`grid gap-3 mb-4 ${kpis.length >= 4 ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-2'}`}>
          {kpis.map((kpi, i) => (
            <div
              key={i}
              className="rounded-xl p-3.5 transition-all duration-500"
              style={{
                background: activeDot === i
                  ? `${accentColor}18`
                  : 'rgba(255,255,255,0.04)',
                border: `1px solid ${activeDot === i ? accentColor + '40' : 'rgba(255,255,255,0.06)'}`,
              }}
            >
              <div className="text-[10px] text-white/40 mb-1.5 uppercase tracking-wide">{kpi.label}</div>
              <div className="text-sm font-bold text-white">{kpi.value}</div>
              {kpi.change && (
                <div
                  className="text-[10px] mt-1 font-medium"
                  style={{ color: kpi.positive !== false ? accentColor : '#D85A30' }}
                >
                  {kpi.positive !== false ? '↑' : '↓'} {kpi.change}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Chart */}
        {chartBars.length > 0 && (
          <div
            className="rounded-xl p-4 mb-3"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}
          >
            <div className="text-[10px] text-white/40 mb-3 uppercase tracking-wide">Performance Overview</div>
            <div className="flex items-end gap-1.5 h-16">
              {chartBars.map((bar, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-sm transition-all"
                  title={bar.label}
                  style={{
                    height: `${bar.height}%`,
                    background: bar.highlight ? accentColor : `${accentColor}45`,
                    transition: `height ${0.4 + i * 0.06}s ease`,
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Data rows */}
        {rows.length > 0 && (
          <div className="flex flex-col gap-2">
            {rows.map((row, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-lg px-3 py-2"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  borderLeft: row.status ? `2px solid ${STATUS_COLORS[row.status]}` : undefined,
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? 'none' : 'translateX(8px)',
                  transition: `opacity 0.5s ease ${0.3 + i * 0.08}s, transform 0.5s ease ${0.3 + i * 0.08}s`,
                }}
              >
                <span className="text-[11px] text-white/60">{row.label}</span>
                <span
                  className="text-[11px] font-semibold"
                  style={{ color: row.status ? STATUS_COLORS[row.status] : 'rgba(255,255,255,0.85)' }}
                >
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
