'use client';

import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 100, suffix: '+', label: 'Companies Onboarded', sub: 'Across 4 countries' },
  { value: 3, suffix: ' weeks', label: 'Average Setup Time', sub: 'From kickoff to live' },
  { value: 99, suffix: '.9%', label: 'Uptime SLA', sub: 'Enterprise-grade reliability' },
  { value: 24, suffix: '/7', label: 'Support Coverage', sub: 'Arabic & English' },
];

function StatItem({ value, suffix, label, sub, enabled }: {
  value: number; suffix: string; label: string; sub: string; enabled: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    let start = 0;
    const duration = 2000;
    const step = value / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [value, enabled]);

  return (
    <div className="text-center">
      <div className="stat-number">{count}{suffix}</div>
      <div className="text-white font-semibold mt-2">{label}</div>
      <div className="text-[#888780] text-sm mt-0.5">{sub}</div>
    </div>
  );
}

export function StatCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="section-py"
      style={{ background: 'linear-gradient(135deg, #0D2B52 0%, #0a3966 100%)' }}
    >
      <div className="container" ref={ref}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} enabled={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}
