import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import AnnouncementBar from './AnnouncementBar';

const NAV_LINKS = [
  { label: 'Product', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Explore App', to: '/app' },
  { label: 'Creator Guide', to: '/creator-guide' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About', to: '/about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md">
      <div
        className={`border-b border-neutral-200/80 transition-all duration-200 ${
          scrolled ? 'py-2.5 shadow-[0_1px_10px_rgba(17,17,20,0.04)]' : 'py-3.5'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: SpotLoc Logo & Wordmark */}
          <div className="flex items-center gap-7 lg:gap-9 min-w-0">
            <Link
              to="/"
              className="flex items-center gap-2.5 group shrink-0"
              aria-label="SpotLoc Home"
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
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-3 py-1.5 rounded-full text-[14px] font-medium transition-colors ${
                      isActive
                        ? 'text-spotloc-ink bg-neutral-100'
                        : 'text-spotloc-muted hover:text-spotloc-ink hover:bg-neutral-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Right: Pill Action Buttons */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            {SITE_CONFIG.urls.openAppUrl && (
              <a
                href={SITE_CONFIG.urls.openAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13.5px] font-medium text-spotloc-ink bg-white border border-neutral-300 hover:border-neutral-400 hover:bg-neutral-50 transition-colors"
              >
                <span>Open Web App</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-spotloc-muted" />
              </a>
            )}
            <Link
              to="/download"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-[13.5px] font-medium text-white bg-spotloc-ink hover:bg-neutral-800 active:scale-[0.98] transition-all"
            >
              <span>Download</span>
              <Download className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-neutral-200 text-spotloc-ink hover:bg-neutral-50 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Slim Dismissible Announcement Bar */}
      <AnnouncementBar />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden bg-white border-b border-neutral-200 shadow-card"
          >
            <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-[15px] font-medium transition-colors ${
                      isActive
                        ? 'bg-neutral-100 text-spotloc-ink'
                        : 'text-spotloc-muted hover:text-spotloc-ink hover:bg-neutral-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="pt-3 mt-2 border-t border-neutral-200 flex flex-col gap-2.5">
                {SITE_CONFIG.urls.openAppUrl && (
                  <a
                    href={SITE_CONFIG.urls.openAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full text-sm font-medium text-spotloc-ink bg-white border border-neutral-300"
                  >
                    <span>Open Web App</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                <Link
                  to="/download"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-sm font-medium text-white bg-spotloc-ink"
                >
                  <span>Download</span>
                  <Download className="w-4 h-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
