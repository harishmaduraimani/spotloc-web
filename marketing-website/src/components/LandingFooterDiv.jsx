import { ArrowUp, Download, Film, Mail, ShieldCheck, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import Reveal from './Reveal';

/**
 * DIV 6 — LAST DIV (CLOSING CTA + ABOUT NOTE + OVERSIZED SPOTLOC FOOTER)
 * Gemini luminous aesthetic in the Instagram colour palette, with every link & button wired cleanly.
 */
export default function LandingFooterDiv({ onScrollTo, onOpenModal }) {
  return (
    <footer
      id="footer"
      className="bg-white border-t border-neutral-200/80 pt-16 sm:pt-24 pb-8 scroll-mt-20"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Gemini-Luminous Instagram-Palette Closing Panel */}
        <Reveal>
          <div className="rounded-[34px] gemini-insta-soft-banner border border-neutral-200/80 px-6 sm:px-14 py-16 sm:py-24 text-center relative overflow-hidden">
            <div className="relative z-10 max-w-2xl mx-auto">
              <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-white p-2 shadow-soft border border-white/80">
                <img
                  src={SITE_CONFIG.brand.appIconPath}
                  alt="SpotLoc app icon"
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>

              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-spotloc-ink/70">
                <Sparkles className="w-3.5 h-3.5 text-ig-pink" />
                06 • Start Exploring
              </span>

              <h2 className="mt-3 font-display text-3xl sm:text-5xl lg:text-[56px] font-medium tracking-[-0.038em] leading-[1.06] text-spotloc-ink">
                Your next favourite place is waiting.
              </h2>

              <p className="mt-4 text-base sm:text-[18px] text-spotloc-ink/75 leading-relaxed">
                Making every discovery easier to find — private saved places, zero Instagram password requests, and AI-assisted review you control.
              </p>

              {/* Working Action Pills */}
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenModal('download')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[14.5px] font-medium text-white bg-spotloc-ink hover:bg-neutral-800 shadow-lg transition-all"
                >
                  <Download className="w-4 h-4 text-ig-yellow" />
                  <span>Download SpotLoc</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenModal('creator')}
                  className="gemini-glass-pill inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[14.5px] font-medium text-spotloc-ink"
                >
                  <Film className="w-4 h-4 text-ig-pink" />
                  <span>Creator Guide</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenModal('contact')}
                  className="gemini-glass-pill inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[14.5px] font-medium text-spotloc-ink"
                >
                  <Mail className="w-4 h-4 text-ig-purple" />
                  <span>Contact Us</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Clean 3-Column Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pt-16 pb-10">
          <div className="md:col-span-5">
            <p className="font-display text-2xl sm:text-[28px] font-medium tracking-[-0.025em] text-spotloc-ink">
              Discover. Save. Explore.
            </p>
            <p className="mt-3 text-sm text-spotloc-muted max-w-sm leading-relaxed">
              SpotLoc is a privacy-first Reel-to-location discovery app built to turn everyday Instagram Reels into real places you can revisit.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-spotloc-muted">
              <ShieldCheck className="w-4 h-4 text-ig-pink shrink-0" />
              <span>Independent product — not affiliated with Instagram or Meta.</span>
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-spotloc-muted mb-4">
              Sections
            </h3>
            <ul className="space-y-2.5 text-[14px] text-spotloc-ink">
              <li>
                <button type="button" onClick={() => onScrollTo('intro')} className="hover:text-ig-pink transition-colors">
                  Introduce SpotLoc
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onScrollTo('features')} className="hover:text-ig-pink transition-colors">
                  Features
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onScrollTo('next-version')} className="hover:text-ig-pink transition-colors">
                  Next Version
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onScrollTo('pricing')} className="hover:text-ig-pink transition-colors">
                  Subscription
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onScrollTo('showcase')} className="hover:text-ig-pink transition-colors">
                  3D App Interface
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-spotloc-muted mb-4">
              Resources
            </h3>
            <ul className="space-y-2.5 text-[14px] text-spotloc-ink">
              <li>
                <button type="button" onClick={() => onOpenModal('download')} className="hover:text-ig-pink transition-colors">
                  Download App
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenModal('creator')} className="hover:text-ig-pink transition-colors">
                  Creator Guide &amp; Checklist
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenModal('privacy')} className="hover:text-ig-pink transition-colors">
                  Privacy &amp; Trust
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onOpenModal('contact')} className="hover:text-ig-pink transition-colors">
                  Contact &amp; Early Access
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Enormous Editorial SpotLoc Wordmark */}
        <div
          aria-hidden="true"
          className="py-2 sm:py-6 select-none overflow-hidden text-center"
        >
          <span className="block font-display font-medium text-spotloc-ink tracking-[-0.048em] leading-[0.88] text-[clamp(4.2rem,19.5vw,17.5rem)]">
            SpotLoc
          </span>
        </div>

        {/* Bottom Hairline Legal Bar */}
        <div className="mt-6 pt-6 border-t border-neutral-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-spotloc-muted">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-2">
            <span className="font-semibold text-spotloc-ink">
              &copy; {SITE_CONFIG.brand.copyrightYear} {SITE_CONFIG.brand.name}. All rights reserved.
            </span>
            <button type="button" onClick={() => onOpenModal('privacy')} className="hover:text-spotloc-ink transition-colors">
              Privacy &amp; Terms
            </button>
            <button type="button" onClick={() => onOpenModal('contact')} className="hover:text-spotloc-ink transition-colors">
              Contact
            </button>
          </div>

          <button
            type="button"
            onClick={() => onScrollTo('intro')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-spotloc-ink hover:text-ig-pink transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
