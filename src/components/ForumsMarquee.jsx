import { memo } from 'react';
import { FORUMS } from '@/data/firmData';

function ForumsMarquee() {
  const repeatedForums = [...FORUMS, ...FORUMS];

  return (
    <section className="bg-white py-14 border-b border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-brass">
            03 &mdash; Forums
          </div>
          <div className="font-serif text-2xl sm:text-3xl font-semibold text-navy">
            Regular Representation Before
          </div>
        </div>
      </div>

      <div className="marquee-wrapper relative w-full overflow-hidden py-4 bg-ivory/60 border-y border-slate-200/70">
        {/* Edge Fade Gradients */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-ivory/95 to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-ivory/95 to-transparent z-10" />

        <div className="marquee-track items-center gap-8 px-4">
          {repeatedForums.map((name, idx) => (
            <div key={`${name}-${idx}`} className="flex items-center gap-8 shrink-0">
              <span className="font-serif text-xl sm:text-2xl font-medium text-navy/85 tracking-wide whitespace-nowrap">
                {name}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-brass" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default memo(ForumsMarquee);
