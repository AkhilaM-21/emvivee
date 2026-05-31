'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  q: string;
  a: string;
}

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <div key={i} className="faq-item">
          <button
            className="faq-trigger"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
          >
            <span>{item.q}</span>
            <ChevronDown
              size={18}
              className="text-[#888780] flex-shrink-0 transition-transform"
              style={{ transform: open === i ? 'rotate(180deg)' : '' }}
            />
          </button>
          <div
            className="faq-content"
            style={{ maxHeight: open === i ? '400px' : '0' }}
          >
            <p className="text-[#888780] text-sm leading-relaxed pb-5 pe-8">
              {item.a}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
