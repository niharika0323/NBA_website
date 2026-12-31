'use client';

import { memo } from 'react';
import { FIRM_INFO } from '@/data/firmData';

const PILLS = [
  'Criminal Defence',
  'Commercial & IBC',
  'Civil & Property',
  'Matrimonial',
  'Consumer & Corporate',
];

function Hero({ onOpenConsult }) {
  return (
    <section id="about" className="bg-navy text-white relative overflow-hidden">
      {/* Subtle Architectural Grid Texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #B08D57 1px, transparent 1px), linear-gradient(to bottom, #B08D57 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 md:pt-24 md:pb-20">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div className="hero-animate inline-flex items-center gap-2.5 text-xs sm:text-sm tracking-[0.16em] uppercase text-brass font-medium mb-6">
            <span className="w-8 h-px bg-brass shrink-0" />
            <span>Delhi-NCR &amp; Uttar Pradesh &middot; High Courts, District Courts &amp; Tribunals</span>
          </div>

          {/* Headline */}
          <h1 className="hero-animate hero-delay-1 font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-tight text-white mb-6">
            Strategic Litigation Counsel &amp; Comprehensive Legal Advisory Across Delhi-NCR and Uttar Pradesh.
          </h1>

          {/* Subtext */}
          <p className="hero-animate hero-delay-2 text-base sm:text-lg text-white/75 leading-relaxed max-w-2xl mb-8 font-light">
            {FIRM_INFO.name} advises corporations, MSMEs, and individual clients with rigorous courtroom advocacy, precise pleadings, and practical commercial counsel.
          </p>

          {/* Practice Pill Strip */}
          <div className="hero-animate hero-delay-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm text-brass-light/95 font-medium mb-10">
            {PILLS.map((pill, idx) => (
              <span key={pill} className="inline-flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
                  {pill}
                </span>
                {idx < PILLS.length - 1 && <span className="text-white/30 hidden sm:inline">&middot;</span>}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="hero-animate hero-delay-4 flex flex-col sm:flex-row sm:items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenConsult()}
              className="inline-flex items-center justify-center px-7 py-3.5 min-h-[48px] rounded-md bg-brass hover:bg-brass-light text-navy font-semibold text-sm sm:text-base transition shadow-lg shadow-black/20 active:scale-[0.99]"
            >
              Schedule a Consultation
            </button>
            <a
              href="#practice"
              className="inline-flex items-center justify-center px-6 py-3.5 min-h-[48px] rounded-md border border-white/20 hover:border-brass text-white hover:text-brass font-medium text-sm sm:text-base transition"
            >
              Explore Practice Areas &rarr;
            </a>
          </div>
        </div>
      </div>

      {/* 3-Column Metrics Strip */}
      <div className="relative border-t border-white/10 bg-navy-dark/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="py-6 sm:py-7 md:pr-8">
              <div className="font-serif text-3xl sm:text-4xl font-semibold text-brass mb-1">19+ Years</div>
              <div className="text-xs sm:text-sm text-white/75 leading-snug">
                Combined &amp; Founding Bar Standing (BCD Enrol. since 2007)
              </div>
            </div>
            <div className="py-6 sm:py-7 md:px-8">
              <div className="font-serif text-3xl sm:text-4xl font-semibold text-brass mb-1">Delhi &amp; UP</div>
              <div className="text-xs sm:text-sm text-white/75 leading-snug">
                High Court, District Courts, NCLT &amp; NCDRC Practice
              </div>
            </div>
            <div className="py-6 sm:py-7 md:pl-8">
              <div className="font-serif text-3xl sm:text-4xl font-semibold text-brass mb-1">Full-Service</div>
              <div className="text-xs sm:text-sm text-white/75 leading-snug">
                Original, Appellate, Advisory &amp; Regulatory Representation
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default memo(Hero);
