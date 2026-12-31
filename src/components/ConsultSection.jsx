'use client';

import { memo, useState } from 'react';
import { FIRM_INFO } from '@/data/firmData';
import Reveal from '@/components/Reveal';

function ConsultSection({ onOpenConsult }) {
  const [activeTab, setActiveTab] = useState('primary');
  const office = FIRM_INFO.offices[activeTab];

  return (
    <section id="contact" className="bg-white py-16 sm:py-20 md:py-24 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Contact */}
          <Reveal className="lg:col-span-6">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brass mb-3">
              05 &mdash; Consult Us
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-navy mb-5">
              Speak with our counsel.
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-8 max-w-lg">
              Reach out for a confidential consultation regarding litigation, statutory notices, or corporate advisory. Our office responds within one working day.
            </p>

            <div className="space-y-4 mb-9">
              <a
                href={FIRM_INFO.phoneHref}
                className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-brass transition bg-ivory/50 group"
              >
                <div className="w-11 h-11 rounded-lg bg-navy text-brass flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-slate-500 font-medium">
                    Direct Telephone
                  </div>
                  <div className="text-base sm:text-lg font-semibold text-navy group-hover:text-brass transition">
                    {FIRM_INFO.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${FIRM_INFO.email}?subject=Legal%20Consultation%20Inquiry`}
                className="flex items-center gap-4 p-4 rounded-xl border border-slate-200 hover:border-brass transition bg-ivory/50 group"
              >
                <div className="w-11 h-11 rounded-lg bg-navy text-brass flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-slate-500 font-medium">
                    Official Email
                  </div>
                  <div className="text-base sm:text-lg font-semibold text-navy group-hover:text-brass transition break-all">
                    {FIRM_INFO.email}
                  </div>
                </div>
              </a>
            </div>

            <button
              type="button"
              onClick={() => onOpenConsult()}
              className="inline-flex items-center justify-center px-7 py-3.5 min-h-[48px] rounded-md bg-navy hover:bg-navy-light text-white font-semibold text-sm sm:text-base transition shadow-sm active:scale-[0.99]"
            >
              Book a Consultation
            </button>
          </Reveal>

          {/* Right Column: Interactive Office Tabs Card */}
          <Reveal delay={100} className="lg:col-span-6">
            <div className="bg-ivory rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
              {/* Office Tab Toggle */}
              <div className="flex rounded-lg bg-white p-1 border border-slate-200 mb-6" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'primary'}
                  onClick={() => setActiveTab('primary')}
                  className={`flex-1 py-2.5 px-3 rounded-md text-xs sm:text-sm font-semibold transition ${
                    activeTab === 'primary'
                      ? 'bg-navy text-white shadow-sm'
                      : 'text-slate-600 hover:text-navy'
                  }`}
                >
                  Primary Office
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'chamber'}
                  onClick={() => setActiveTab('chamber')}
                  className={`flex-1 py-2.5 px-3 rounded-md text-xs sm:text-sm font-semibold transition ${
                    activeTab === 'chamber'
                      ? 'bg-navy text-white shadow-sm'
                      : 'text-slate-600 hover:text-navy'
                  }`}
                >
                  Court Chamber
                </button>
              </div>

              {/* Office Details Content */}
              <div key={activeTab} className="panel-fade">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-brass mb-2">
                  {office.eyebrow}
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-navy mb-3">
                  {office.title}
                </h3>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-5">
                  {office.lines.map((line, i) => (
                    <span key={line}>
                      {line}
                      {i < office.lines.length - 1 && <br />}
                    </span>
                  ))}
                </p>
                <div className="text-xs text-slate-500 bg-white rounded-lg border border-slate-200/80 p-3.5 mb-4">
                  {office.note}
                </div>
                <a
                  href={office.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-brass transition"
                >
                  <svg className="w-4 h-4 text-brass" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  View Directions on Google Maps &rarr;
                </a>
              </div>

              {/* Working Hours */}
              <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 text-xs sm:text-sm">
                <span className="font-semibold text-navy">Working Hours</span>
                <span className="text-slate-600 sm:text-right">{FIRM_INFO.hours}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default memo(ConsultSection);
