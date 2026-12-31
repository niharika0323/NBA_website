'use client';

import { memo, useMemo, useState } from 'react';
import { PRACTICE_AREAS, PRACTICE_CATEGORIES } from '@/data/firmData';
import Reveal from '@/components/Reveal';

function PracticeAreas({ onSelectPractice }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredAreas = useMemo(() => {
    if (selectedCategory === 'All') return PRACTICE_AREAS;
    return PRACTICE_AREAS.filter((area) => area.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="practice" className="bg-ivory py-16 sm:py-20 md:py-24 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brass mb-3">
                02 &mdash; Practice
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-navy">
                Our Practice Areas
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
              Focused representation spanning trial courts, tribunals, and High Courts. Select any practice area below to inspect key statutes and scope.
            </p>
          </div>
        </Reveal>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-10" role="group" aria-label="Filter practice areas">
          {PRACTICE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition min-h-[40px] ${
                  active
                    ? 'bg-navy text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-brass hover:text-navy'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Numbered Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAreas.map((item, idx) => {
            const originalIndex = PRACTICE_AREAS.findIndex((p) => p.num === item.num);
            return (
              <Reveal key={item.num} delay={Math.min(idx * 40, 240)}>
                <div className="practice-card bg-white rounded-xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-serif text-2xl font-bold text-brass">{item.num}</span>
                      <span className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-navy leading-snug mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-6">{item.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectPractice(originalIndex)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-brass transition w-fit py-1"
                  >
                    Learn more <span aria-hidden="true">&rarr;</span>
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default memo(PracticeAreas);
