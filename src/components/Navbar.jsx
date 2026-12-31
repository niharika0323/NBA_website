'use client';

import { memo, useEffect, useState } from 'react';
import { FIRM_INFO } from '@/data/firmData';

const NAV_LINKS = [
  { href: '#about', label: 'About Us' },
  { href: '#team', label: 'Founders & Team' },
  { href: '#practice', label: 'Practice Areas' },
  { href: '#insights', label: 'Legal Insights' },
  { href: '#contact', label: 'Contact' },
];

function Navbar({ onOpenConsult }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('#about');

  useEffect(() => {
    let rafId = null;
    const sectionIds = ['about', 'practice', 'team', 'contact', 'insights'];

    const updateProgress = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(progress);

      const scrollPos = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(`#${sectionIds[i]}`);
          break;
        }
      }
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateProgress();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-navy/95 backdrop-blur-md border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <a href="#top" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-full border border-brass/70 bg-navy-light flex items-center justify-center group-hover:border-brass transition">
              <svg
                className="w-5 h-5 text-brass"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3v18" />
                <path d="M7 21h10" />
                <path d="M5 7h14" />
                <path d="M5 7l-2.5 6a3 3 0 0 0 5 0L5 7Z" />
                <path d="M19 7l-2.5 6a3 3 0 0 0 5 0L19 7Z" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="font-serif text-xl sm:text-2xl font-semibold tracking-wide text-white">
                {FIRM_INFO.name}
              </div>
              <div className="text-[10px] tracking-[0.22em] uppercase text-brass font-medium">
                {FIRM_INFO.tagline}
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-white/80">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`py-1 transition border-b-2 ${
                    isActive
                      ? 'text-brass border-brass'
                      : 'border-transparent hover:text-brass'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right CTA + Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenConsult()}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-brass hover:bg-brass-light text-navy font-semibold text-sm tracking-wide transition shadow-sm active:scale-[0.98]"
            >
              Consult Us
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2.5 rounded-md border border-white/15 text-white hover:border-brass hover:text-brass transition"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Subtle GPU-accelerated Scroll Progress Bar */}
      <div
        className="h-[2px] bg-brass origin-left transition-transform duration-75 ease-out"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy-dark border-t border-white/10 panel-fade">
          <div className="px-4 py-4 space-y-1.5 text-sm font-medium">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-3 rounded-md text-white/85 hover:bg-white/5 hover:text-brass"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenConsult();
              }}
              className="w-full mt-2 px-4 py-3 rounded-md bg-brass text-navy font-semibold text-center hover:bg-brass-light transition"
            >
              Consult Us
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export default memo(Navbar);
