'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('emvive_cookies');
    if (!accepted) {
      // Small delay so it doesn't flash immediately on load
      const timer = setTimeout(() => setVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('emvive_cookies', 'accepted');
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem('emvive_cookies', 'declined');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-4 inset-x-4 md:inset-x-auto md:start-4 md:end-auto md:max-w-md z-[9998] transition-all"
      style={{
        animation: 'fadeUp 0.4s ease forwards',
      }}
    >
      <div
        className="rounded-2xl p-5 shadow-xl border"
        style={{
          background: '#0D2B52',
          borderColor: 'rgba(255,255,255,0.1)',
        }}
      >
        <div className="flex items-start gap-3 mb-4">
          <span className="text-2xl">🍪</span>
          <div>
            <h4 className="text-white font-semibold text-sm mb-1">We use cookies</h4>
            <p className="text-[#C8CDD6] text-xs leading-relaxed">
              We use cookies to improve your experience and analyse usage. See our{' '}
              <Link href="/privacy" className="text-[#0F6E56] hover:underline">Privacy Policy</Link>.
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={accept}
            className="flex-1 btn btn-amber text-sm py-2 justify-center"
          >
            Accept All
          </button>
          <button
            onClick={decline}
            className="flex-1 btn btn-ghost text-sm py-2 justify-center"
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
}
