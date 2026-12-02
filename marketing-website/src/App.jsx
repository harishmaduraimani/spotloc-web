import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import LandingNavbar from './components/LandingNavbar';
import LandingIntroDiv from './components/LandingIntroDiv';
import LandingFeaturesDiv from './components/LandingFeaturesDiv';
import LandingNextVersionDiv from './components/LandingNextVersionDiv';
import LandingSubscriptionDiv from './components/LandingSubscriptionDiv';
import LandingShowcase3DDiv from './components/LandingShowcase3DDiv';
import LandingFooterDiv from './components/LandingFooterDiv';
import LandingModals from './components/LandingModals';

const SECTION_IDS = ['intro', 'features', 'next-version', 'pricing', 'showcase', 'footer'];

export default function App() {
  const [activeSection, setActiveSection] = useState('intro');
  const [activeModal, setActiveModal] = useState(null);
  const [comingSoonPlan, setComingSoonPlan] = useState(null);
  const [zoomedImage, setZoomedImage] = useState(null);

  // Always start cleanly at Div 1 (Intro) on initial load — never jump to footer
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      if (!window.location.hash) {
        window.scrollTo(0, 0);
      }
    }
  }, []);

  // Track which div is currently in view for navbar highlighting
  useEffect(() => {
    const onScroll = () => {
      const offset = window.scrollY + 180;
      let current = 'intro';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close open modals or fullscreen zoom with Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (zoomedImage) setZoomedImage(null);
        else if (activeModal) {
          setActiveModal(null);
          setComingSoonPlan(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, zoomedImage]);

  const handleScrollTo = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    } else if (sectionId === 'intro') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('intro');
    }
  }, []);

  const handleOpenModal = useCallback((modalName) => {
    setComingSoonPlan(null);
    setActiveModal(modalName);
  }, []);

  const handleSelectComingSoonPlan = useCallback((plan) => {
    setComingSoonPlan(plan);
    setActiveModal('contact');
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveModal(null);
    setComingSoonPlan(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-spotloc-ink">
        <LandingNavbar
          activeSection={activeSection}
          onScrollTo={handleScrollTo}
          onOpenModal={handleOpenModal}
        />

        <main className="flex-1">
          {/* DIV 1: Introduce SpotLoc (Gemini atmosphere + Instagram colour palette) */}
          <LandingIntroDiv
            onScrollTo={handleScrollTo}
            onOpenModal={handleOpenModal}
          />

          {/* DIV 2: Features (Interactive showcase with real Android app screenshots) */}
          <LandingFeaturesDiv
            onScrollTo={handleScrollTo}
            onZoomImage={setZoomedImage}
            onOpenModal={handleOpenModal}
          />

          {/* DIV 3: Next Version Roadmap */}
          <LandingNextVersionDiv
            onScrollTo={handleScrollTo}
            onOpenModal={handleOpenModal}
            onZoomImage={setZoomedImage}
          />

          {/* DIV 4: Subscription & Credits */}
          <LandingSubscriptionDiv
            onOpenModal={handleOpenModal}
            onSelectComingSoonPlan={handleSelectComingSoonPlan}
          />

          {/* DIV 5: 3D Horizontal Scrolling of Real App Interface (All 9 real screenshots) */}
          <LandingShowcase3DDiv onZoomImage={setZoomedImage} />
        </main>

        {/* DIV 6: Closing Note, CTA & Oversized SpotLoc Wordmark Footer */}
        <LandingFooterDiv
          onScrollTo={handleScrollTo}
          onOpenModal={handleOpenModal}
        />

        {/* Working Modals for Download, Creator Guide, Privacy, Contact & Fullscreen Zoom */}
        <LandingModals
          activeModal={activeModal}
          comingSoonPlan={comingSoonPlan}
          zoomedImage={zoomedImage}
          onCloseModal={handleCloseModal}
          onCloseZoom={() => setZoomedImage(null)}
          onScrollTo={handleScrollTo}
          onOpenModal={handleOpenModal}
        />
      </div>
    </MotionConfig>
  );
}
