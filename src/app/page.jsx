'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import PracticeAreas from '@/components/PracticeAreas';
import ForumsMarquee from '@/components/ForumsMarquee';
import FirmSection from '@/components/FirmSection';
import ConsultSection from '@/components/ConsultSection';
import LegalInsights from '@/components/LegalInsights';
import Footer from '@/components/Footer';
import {
  ArticleModal,
  BciModal,
  ConsultModal,
  PracticeModal,
} from '@/components/Modals';
import { ARTICLES, PRACTICE_AREAS } from '@/data/firmData';

export default function HomePage() {
  const [bciOpen, setBciOpen] = useState(false);
  const [activePracticeIdx, setActivePracticeIdx] = useState(null);
  const [consultOpen, setConsultOpen] = useState(false);
  const [preselectedPractice, setPreselectedPractice] = useState('');
  const [activeArticleIdx, setActiveArticleIdx] = useState(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Show BCI disclaimer on first visit per session
  useEffect(() => {
    try {
      const accepted = sessionStorage.getItem('nba_bci_accepted') === 'true';
      if (!accepted) {
        setBciOpen(true);
      }
    } catch {
      setBciOpen(true);
    }
  }, []);

  // Toggle Back-to-Top button smoothly
  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when any modal is open
  const anyModalOpen =
    bciOpen || activePracticeIdx !== null || consultOpen || activeArticleIdx !== null;

  useEffect(() => {
    if (anyModalOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => document.body.classList.remove('overflow-hidden');
  }, [anyModalOpen]);

  // Escape key closes dismissible modals
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActivePracticeIdx(null);
        setConsultOpen(false);
        setActiveArticleIdx(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleAcceptBci = () => {
    try {
      sessionStorage.setItem('nba_bci_accepted', 'true');
    } catch {
      // Ignore storage restrictions
    }
    setBciOpen(false);
  };

  const handleOpenConsult = (practiceTitle = '') => {
    setPreselectedPractice(practiceTitle);
    setConsultOpen(true);
  };

  return (
    <>
      <Navbar onOpenConsult={handleOpenConsult} />

      <main id="top">
        <Hero onOpenConsult={handleOpenConsult} />
        <PracticeAreas onSelectPractice={setActivePracticeIdx} />
        <ForumsMarquee />
        <FirmSection />
        <ConsultSection onOpenConsult={handleOpenConsult} />
        <LegalInsights onSelectArticle={setActiveArticleIdx} />
      </main>

      <Footer
        onSelectPractice={setActivePracticeIdx}
        onOpenBci={() => setBciOpen(true)}
      />

      {/* Floating Back to Top Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`fixed bottom-5 right-5 z-30 w-11 h-11 rounded-full bg-navy text-brass border border-brass/50 shadow-lg flex items-center justify-center hover:bg-navy-light transition-all duration-300 ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
        </svg>
      </button>

      <BciModal open={bciOpen} onAccept={handleAcceptBci} />

      <PracticeModal
        practice={activePracticeIdx !== null ? PRACTICE_AREAS[activePracticeIdx] : null}
        onClose={() => setActivePracticeIdx(null)}
        onConsult={(title) => {
          setActivePracticeIdx(null);
          handleOpenConsult(title);
        }}
      />

      <ConsultModal
        open={consultOpen}
        preselectedPractice={preselectedPractice}
        onClose={() => setConsultOpen(false)}
      />

      <ArticleModal
        article={activeArticleIdx !== null ? ARTICLES[activeArticleIdx] : null}
        onClose={() => setActiveArticleIdx(null)}
      />
    </>
  );
}
