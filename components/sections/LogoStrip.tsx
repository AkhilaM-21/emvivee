'use client';

export function LogoStrip() {
  const logos = [
    { name: 'Al Madar Group', abbr: 'AMG' },
    { name: 'Gulf Trading Co', abbr: 'GTC' },
    { name: 'Riyadh Manufacturing', abbr: 'RML' },
    { name: 'Emirates Retail', abbr: 'ERL' },
    { name: 'Saudi Logistics', abbr: 'SLG' },
    { name: 'Dubai Pharma', abbr: 'DPH' },
    { name: 'Noor Contracting', abbr: 'NCO' },
    { name: 'Jeddah Steel', abbr: 'JST' },
  ];

  return (
    <section className="bg-[#F5F7FA] py-10 border-y border-gray-100">
      <div className="container mb-4">
        <p className="text-center text-sm text-[#888780] font-medium uppercase tracking-widest">
          Trusted by 100+ companies across Saudi Arabia, UAE & India
        </p>
      </div>
      <div className="logo-strip">
        <div
          className="flex gap-10 items-center animate-marquee"
          style={{ width: 'max-content' }}
        >
          {[...logos, ...logos].map((logo, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-6 py-3 bg-white rounded-xl border border-gray-100 shadow-sm whitespace-nowrap min-w-fit"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                style={{ background: i % 3 === 0 ? '#0F6E56' : i % 3 === 1 ? '#0D2B52' : '#EF9F27' }}
              >
                {logo.abbr.slice(0, 2)}
              </div>
              <span className="text-sm font-semibold text-[#1E2026]">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
