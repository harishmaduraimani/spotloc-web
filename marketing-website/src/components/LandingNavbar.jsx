import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Download, Menu, Sparkles, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const NAV_ITEMS = [
  { id: 'intro', label: 'Intro' },
  { id: 'features', label: 'Features' },
  { id: 'next-version', label: 'Next Version' },
  { id: 'pricing', label: 'Subscription' },
  { id: 'showcase', label: '3D App' },
  { id: 'footer', label: 'About' },
];

export default function LandingNavbar({ activeSection, onScrollTo, onOpenModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [announcementDismissed, setAnnouncementDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    onScrollTo(id);
  };

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`transition-all duration-200 border-b ${
          scrolled
            ? 'bg-white/90 backdrop-blur-lg border-neutral-200/80 py-2.5 shadow-[0_2px_18px_rgba(17,17,20,0.05)]'
            : 'bg-white/75 backdrop-blur-md border-white/60 py-3.5'
        }`}
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: Brand */}
          <button
            type="button"
            onClick={() => handleNavClick('intro')}
            className="flex items-center gap-2.5 group shrink-0 text-left"
            aria-label="Scroll to SpotLoc introduction"
          >
            <img
              src={SITE_CONFIG.brand.logoPath}
              alt="SpotLoc logo"
              className="w-7 h-7 object-contain group-hover:scale-105 transition-transform"
              width="28"
              height="28"
            />
            <span className="font-display font-semibold text-[19px] tracking-[-0.03em] text-spotloc-ink">
              {SITE_CONFIG.brand.name}
            </span>
          </button>

          {/* Center: Single-Page Section Links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Landing page sections">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3.5 py-1.5 rounded-full text-[13.5px] font-medium transition-colors ${
                    isActive
                      ? 'bg-spotloc-ink text-white'
                      : 'text-spotloc-muted hover:text-spotloc-ink hover:bg-neutral-100/80'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Working Pill Buttons */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('creator')}
              className="px-4 py-2 rounded-full text-[13.5px] font-medium text-spotloc-ink bg-white border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 transition-colors"
            >
              Creator Guide
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('download')}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-[13.5px] font-medium text-white bg-spotloc-ink hover:bg-neutral-800 active:scale-[0.98] transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-ig-yellow" />
              <span>Download</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-neutral-200 text-spotloc-ink"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Slim Dismissible Announcement Strip */}
      {!announcementDismissed && (
        <div className="bg-white/90 backdrop-blur-md border-b border-neutral-200/70">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between gap-3">
            <div className="flex-1 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[12px] sm:text-[13px] text-spotloc-ink">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full ig-gradient-bg text-white text-[10px] font-bold tracking-wider uppercase">
                <Sparkles className="w-2.5 h-2.5" />
                EARLY ACCESS
              </span>
              <span className="font-medium">
                Discover the places behind your favourite Reels with 20 free credits.
              </span>
              <button
                type="button"
                onClick={() => handleNavClick('showcase')}
                className="inline-flex items-center gap-1 font-semibold text-ig-pink hover:underline"
              >
                <span>See 3D App</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => setAnnouncementDismissed(true)}
              aria-label="Dismiss announcement"
              className="p-1 rounded-full text-spotloc-muted hover:text-spotloc-ink hover:bg-neutral-100 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden bg-white border-b border-neutral-200 shadow-card"
          >
            <nav className="px-4 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left px-4 py-3 rounded-xl text-[15px] font-medium transition-colors ${
                    activeSection === item.id
                      ? 'bg-neutral-100 text-spotloc-ink'
                      : 'text-spotloc-muted hover:text-spotloc-ink hover:bg-neutral-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-3 mt-2 border-t border-neutral-200 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenModal('creator');
                  }}
                  className="w-full py-3 rounded-full text-sm font-medium text-spotloc-ink bg-white border border-neutral-300"
                >
                  Creator Guide
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenModal('download');
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full text-sm font-medium text-white bg-spotloc-ink"
                >
                  <Download className="w-4 h-4" />
                  <span>Download SpotLoc</span>
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
