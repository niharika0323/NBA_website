'use client';

import { memo } from 'react';
import { FIRM_INFO } from '@/data/firmData';

const QUICK_LINKS = [
  { href: '#top', label: 'Home' },
  { href: '#about', label: 'About Us' },
  { href: '#team', label: 'Founders & Team' },
  { href: '#practice', label: 'Practice Areas' },
  { href: '#insights', label: 'Legal Insights' },
  { href: '#contact', label: 'Contact' },
];

const FOOTER_PRACTICES = [
  { idx: 0, label: 'Criminal Defence & Bail' },
  { idx: 1, label: 'Sec. 138 NI Act & Recovery' },
  { idx: 2, label: 'IBC & NCLT' },
  { idx: 3, label: 'Civil & Property Suits' },
  { idx: 4, label: 'High Court Writs' },
  { idx: 5, label: 'Matrimonial & Consumer' },
];

export default memo(function Footer({ onSelectPractice, onOpenBci }) {
  return (
    <footer className="bg-navy text-white pt-16 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand */}
          <div>
            <div className="font-serif text-2xl font-semibold text-white">{FIRM_INFO.name}</div>
            <div className="text-[10px] tracking-[0.22em] uppercase text-brass font-medium mb-4">
              {FIRM_INFO.tagline}
            </div>
            <p className="text-sm text-white/70 leading-relaxed mb-4">
              Litigation, arbitration, and regulatory counsel serving corporations, MSMEs, and individuals across Delhi-NCR and Uttar Pradesh.
            </p>
            <div className="space-y-1.5 text-sm text-white/80">
              <div>
                <a href={FIRM_INFO.phoneHref} className="hover:text-brass transition">
                  {FIRM_INFO.phoneDisplay}
                </a>
              </div>
              <div>
                <a href={`mailto:${FIRM_INFO.email}`} className="hover:text-brass transition">
                  {FIRM_INFO.email}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-brass mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-brass transition">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Key Practice Areas */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-brass mb-4">
              Key Practice Areas
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              {FOOTER_PRACTICES.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onSelectPractice(item.idx)}
                    className="hover:text-brass transition text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Office */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-brass mb-4">
              Offices
            </h4>
            <div className="space-y-4 text-sm text-white/75 leading-relaxed">
              <div>
                <div className="text-white font-medium">Primary Office (NCR)</div>
                {FIRM_INFO.offices.primary.footerLine}
              </div>
              <div>
                <div className="text-white font-medium">Court Chamber</div>
                {FIRM_INFO.offices.chamber.footerLine}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <div>&copy; 2026 {FIRM_INFO.name}. All Rights Reserved.</div>
          <button
            type="button"
            onClick={onOpenBci}
            className="text-brass-light hover:text-brass underline underline-offset-4 transition"
          >
            Bar Council of India (Rule 36) Disclaimer
          </button>
        </div>
      </div>
    </footer>
  );
});
