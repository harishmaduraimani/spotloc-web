import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Instagram, Linkedin } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const hasSocial = Boolean(SITE_CONFIG.urls.social.instagram || SITE_CONFIG.urls.social.linkedin);

  return (
    <footer className="bg-white border-t border-neutral-200/80 text-spotloc-ink">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-8">
        {/* Top Row matching Antigravity Footer (Tagline Left | Product Middle | Resources Right) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 sm:pb-20">
          {/* Left tagline */}
          <div className="md:col-span-5">
            <p className="font-display text-2xl sm:text-[28px] font-medium tracking-[-0.025em] text-spotloc-ink">
              Discover. Save. Explore.
            </p>
            <p className="mt-3 text-sm text-spotloc-muted max-w-xs leading-relaxed">
              Privacy-first Reel-to-location discovery. Your saved places stay private to your account.
            </p>
          </div>

          {/* Middle: Product */}
          <div className="md:col-span-3 md:col-start-7">
            <h3 className="text-xs font-semibold text-spotloc-muted mb-4">Product</h3>
            <ul className="space-y-2.5 text-[14px] text-spotloc-ink">
              <li><Link to="/" className="hover:text-ig-pink transition-colors">Product</Link></li>
              <li><Link to="/download" className="hover:text-ig-pink transition-colors">Download</Link></li>
              <li><Link to="/features" className="hover:text-ig-pink transition-colors">Features</Link></li>
              <li><Link to="/how-it-works" className="hover:text-ig-pink transition-colors">How It Works</Link></li>
              <li><Link to="/app" className="hover:text-ig-pink transition-colors">Explore App</Link></li>
              <li><Link to="/pricing" className="hover:text-ig-pink transition-colors">Pricing</Link></li>
            </ul>
          </div>

          {/* Right: Resources & Company */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-spotloc-muted mb-4">Resources</h3>
            <ul className="space-y-2.5 text-[14px] text-spotloc-ink">
              <li><Link to="/creator-guide" className="hover:text-ig-pink transition-colors">Creator Guide</Link></li>
              <li><Link to="/journal" className="hover:text-ig-pink transition-colors">Journal</Link></li>
              <li><Link to="/about" className="hover:text-ig-pink transition-colors">About SpotLoc</Link></li>
              <li><Link to="/privacy" className="hover:text-ig-pink transition-colors">Privacy</Link></li>
              <li><Link to="/privacy#terms" className="hover:text-ig-pink transition-colors">Terms</Link></li>
              <li><Link to="/contact" className="hover:text-ig-pink transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        {/* Iconic Enormous Viewport-Spanning Wordmark (Antigravity Footer centerpiece) */}
        <div
          aria-hidden="true"
          className="py-4 sm:py-8 select-none overflow-hidden text-center"
        >
          <span className="block font-display font-medium text-spotloc-ink tracking-[-0.048em] leading-[0.88] text-[clamp(4.2rem,20.5vw,18.5rem)]">
            SpotLoc
          </span>
        </div>

        {/* Bottom Hairline Strip */}
        <div className="mt-8 pt-6 border-t border-neutral-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-spotloc-muted">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2">
            <span className="font-semibold text-spotloc-ink">
              &copy; {SITE_CONFIG.brand.copyrightYear} {SITE_CONFIG.brand.name}. All rights reserved.
            </span>
            <Link to="/privacy" className="hover:text-spotloc-ink transition-colors">
              Privacy
            </Link>
            <Link to="/privacy#terms" className="hover:text-spotloc-ink transition-colors">
              Terms
            </Link>
            <Link to="/contact" className="hover:text-spotloc-ink transition-colors">
              Contact
            </Link>
          </div>

          {hasSocial && (
            <div className="flex items-center gap-3">
              {SITE_CONFIG.urls.social.instagram && (
                <a
                  href={SITE_CONFIG.urls.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="SpotLoc on Instagram"
                  className="text-spotloc-muted hover:text-spotloc-ink transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {SITE_CONFIG.urls.social.linkedin && (
                <a
                  href={SITE_CONFIG.urls.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="SpotLoc on LinkedIn"
                  className="text-spotloc-muted hover:text-spotloc-ink transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Subtle Back-to-Top button */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 w-10 h-10 rounded-full bg-white text-spotloc-ink border border-neutral-200 shadow-card flex items-center justify-center hover:bg-neutral-50 transition-colors"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </footer>
  );
}
