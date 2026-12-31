'use client';

import { memo } from 'react';
import { ARTICLES } from '@/data/firmData';
import Reveal from '@/components/Reveal';

function LegalInsights({ onSelectArticle }) {
  return (
    <section id="insights" className="bg-white py-16 sm:py-20 md:py-24 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brass mb-3">
                05 &mdash; Journal
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-navy">
                Legal Insights
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onSelectArticle(0)}
              className="text-sm font-semibold text-navy hover:text-brass transition inline-flex items-center gap-1.5 w-fit"
            >
              View All Articles &rarr;
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {ARTICLES.map((art, idx) => (
            <Reveal key={art.title} delay={idx * 70}>
              <article
                onClick={() => onSelectArticle(idx)}
                className="practice-card cursor-pointer bg-white rounded-xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between h-full"
              >
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass mb-3">
                    {art.date}
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-navy leading-snug mb-3">
                    {art.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">{art.excerpt}</p>
                </div>
                <span className="text-sm font-semibold text-navy hover:text-brass inline-flex items-center gap-1.5">
                  Read note <span aria-hidden="true">&rarr;</span>
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(LegalInsights);
