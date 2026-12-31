'use client';

import { memo } from 'react';
import { FIRM_INFO, FOUNDERS, WHY_US } from '@/data/firmData';
import Reveal from '@/components/Reveal';

function FirmSection() {
  return (
    <section id="team" className="bg-ivory py-16 sm:py-20 md:py-24 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-12">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brass mb-3">
              04 &mdash; The Firm
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-navy">
              Founding Counsel &amp; Philosophy
            </h2>
          </div>
        </Reveal>

        {/* Founders Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {FOUNDERS.map((founder, idx) => (
            <Reveal key={founder.name} delay={idx * 80}>
              <div className="bg-white rounded-xl border border-slate-200 p-7 sm:p-9 shadow-sm hover:border-brass/60 transition flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-navy text-brass font-serif text-xl font-bold flex items-center justify-center shrink-0 border border-brass/40">
                        {founder.initials}
                      </div>
                      <div>
                        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-navy leading-tight">
                          {founder.name}
                        </h3>
                        <div className="text-xs uppercase tracking-[0.14em] text-brass font-semibold mt-1">
                          {founder.role}
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{founder.bio}</p>
                </div>
                <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2 text-xs text-navy/80 font-medium">
                  {founder.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded bg-ivory border border-slate-200">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Why NBA Associate */}
        <Reveal>
          <div className="mb-8">
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
              Why {FIRM_INFO.name}
            </h3>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_US.map((item, idx) => (
            <Reveal key={item.num} delay={Math.min(idx * 50, 250)}>
              <div className="bg-white rounded-xl border border-slate-200/90 p-6 h-full hover:border-brass/60 transition">
                <div className="text-brass font-serif text-2xl font-bold mb-2">{item.num}</div>
                <h4 className="font-semibold text-navy mb-2">{item.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(FirmSection);
