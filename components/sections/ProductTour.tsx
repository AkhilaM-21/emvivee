'use client';

import { useState } from 'react';

const tabs = [
  {
    id: 'erp',
    label: 'ERP & Finance',
    icon: '📊',
    title: 'Close your books in 1 day, not 5.',
    desc: 'ZATCA-compliant invoicing, multi-entity P&L, real-time cash flow, and automated bank reconciliation — all in one screen.',
    mockColor: '#0F6E56',
    metrics: [
      { label: 'Month-end close', before: '5 days', after: '1 day' },
      { label: 'Invoice submission', before: 'Manual', after: 'Auto' },
      { label: 'Bank reconciliation', before: '3 days/mo', after: 'Real-time' },
    ],
    mockRows: [
      { label: 'Total Revenue', value: 'SAR 2.4M', up: true },
      { label: 'ZATCA Invoices', value: '1,247 sent', up: true },
      { label: 'Pending AR', value: 'SAR 180K', up: false },
      { label: 'Bank Balance', value: 'SAR 892K', up: true },
    ],
  },
  {
    id: 'hr',
    label: 'HR & Payroll',
    icon: '👥',
    title: 'Payroll in 2 hours, WPS-compliant.',
    desc: 'GOSI, EOSB, leave, and salary all calculated automatically. WPS file generated and submitted with one click.',
    mockColor: '#378ADD',
    metrics: [
      { label: 'Payroll run time', before: '3 days', after: '2 hours' },
      { label: 'WPS compliance', before: 'Manual', after: 'Automatic' },
      { label: 'Payslip delivery', before: 'Paper', after: 'Digital' },
    ],
    mockRows: [
      { label: 'Total Headcount', value: '87 employees', up: true },
      { label: 'Payroll This Month', value: 'SAR 480K', up: false },
      { label: 'Pending Leaves', value: '4 requests', up: false },
      { label: 'GOSI This Quarter', value: 'SAR 28K', up: false },
    ],
  },
  {
    id: 'workflow',
    label: 'Workflow',
    icon: '⚡',
    title: 'Approvals in hours, not days.',
    desc: 'PO approvals, expense claims, and leave requests — all with mobile sign-off, SLA tracking, and auto-escalation.',
    mockColor: '#EF9F27',
    metrics: [
      { label: 'PO approval time', before: '5 days', after: '4 hours' },
      { label: 'Approval errors', before: '12/mo', after: '0' },
      { label: 'Visibility', before: 'Email chains', after: 'Dashboard' },
    ],
    mockRows: [
      { label: 'Open Approvals', value: '12 pending', up: false },
      { label: 'Approved Today', value: '8 POs', up: true },
      { label: 'Avg. Approval Time', value: '3.2 hours', up: true },
      { label: 'SLA Breaches', value: '0 this week', up: true },
    ],
  },
  {
    id: 'reporting',
    label: 'Reporting',
    icon: '📈',
    title: 'Your GM needs numbers daily, not monthly.',
    desc: 'Live revenue, cash, inventory, and headcount dashboards. Drill into any number in two clicks.',
    mockColor: '#D85A30',
    metrics: [
      { label: 'Report availability', before: 'Month-end', after: 'Real-time' },
      { label: 'Dashboard setup', before: 'IT project', after: '10 minutes' },
      { label: 'BI integration', before: 'Not possible', after: 'API ready' },
    ],
    mockRows: [
      { label: 'Revenue YTD', value: 'SAR 14.2M', up: true },
      { label: 'Gross Margin', value: '34.7%', up: true },
      { label: 'Open Orders', value: 'SAR 3.1M', up: true },
      { label: 'Overdue AR', value: 'SAR 95K', up: false },
    ],
  },
];

export function ProductTour() {
  const [active, setActive] = useState(0);
  const tab = tabs[active];

  return (
    <section className="section-py bg-[#F5F7FA]">
      <div className="container">
        <div className="text-center mb-12">
          <span className="eyebrow">Interactive Product Tour</span>
          <h2 className="mt-4 text-[#0D2B52]">See EMVIVE in action</h2>
          <p className="mt-3 text-[#888780] max-w-lg mx-auto">
            Explore each module and see the real business impact your team will experience from day one.
          </p>
        </div>

        {/* Tab buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all ${
                active === i
                  ? 'bg-[#0D2B52] text-white shadow-md'
                  : 'bg-white text-[#888780] border border-gray-200 hover:border-[#0D2B52] hover:text-[#0D2B52]'
              }`}
            >
              <span>{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-start">
          {/* Left — copy */}
          <div>
            <h3 className="text-2xl font-bold text-[#0D2B52] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
              {tab.title}
            </h3>
            <p className="text-[#888780] mb-8 leading-relaxed">{tab.desc}</p>

            {/* Before/After metrics */}
            <div className="flex flex-col gap-3">
              {tab.metrics.map((m) => (
                <div key={m.label} className="flex items-center gap-4 bg-white rounded-xl p-4 border border-gray-100">
                  <div className="text-sm font-semibold text-[#0D2B52] w-40 flex-shrink-0">{m.label}</div>
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-xs text-red-400 bg-red-50 px-2.5 py-1 rounded-full line-through">{m.before}</span>
                    <span className="text-[#888780] text-xs">→</span>
                    <span
                      className="text-xs font-bold px-2.5 py-1 rounded-full"
                      style={{ background: `${tab.mockColor}15`, color: tab.mockColor }}
                    >
                      {m.after}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — mock dashboard */}
          <div
            className="rounded-2xl p-6 border"
            style={{
              background: 'linear-gradient(135deg, #0D2B52 0%, #091e3d 100%)',
              borderColor: `${tab.mockColor}30`,
            }}
          >
            {/* Header bar */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="text-white font-bold text-sm">{tab.icon} {tab.label} Dashboard</div>
                <div className="text-[#888780] text-xs mt-0.5">Live · Updated just now</div>
              </div>
              <div
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ background: tab.mockColor }}
              />
            </div>

            {/* KPI cards */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              {tab.mockRows.map((row) => (
                <div
                  key={row.label}
                  className="rounded-xl p-3.5"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  <div className="text-[#888780] text-xs mb-1">{row.label}</div>
                  <div className="font-bold text-white text-sm">{row.value}</div>
                  <div
                    className="text-xs mt-1 font-medium"
                    style={{ color: row.up ? tab.mockColor : '#EF9F27' }}
                  >
                    {row.up ? '↑' : '→'} {row.up ? 'On track' : 'Needs review'}
                  </div>
                </div>
              ))}
            </div>

            {/* Mini chart bars */}
            <div className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.04)' }}>
              <div className="text-xs text-[#888780] mb-2">Last 7 days activity</div>
              <div className="flex items-end gap-1.5 h-12">
                {[65, 80, 45, 90, 70, 95, 60].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm transition-all"
                    style={{
                      height: `${h}%`,
                      background: i === 6
                        ? tab.mockColor
                        : `${tab.mockColor}40`,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
