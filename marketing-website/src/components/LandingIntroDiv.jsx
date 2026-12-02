import { motion } from 'framer-motion';
import { ArrowDown, Compass, Download, Layers, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import ParticleField from './ParticleField';

/**
 * DIV 1 — INTRODUCE SPOTLOC
 * Gemini 4-inspired ethereal luminous atmosphere rendered in Instagram's vibrant colour palette.
 */
export default function LandingIntroDiv({ onScrollTo, onOpenModal }) {
  return (
    <section
      id="intro"
      aria-labelledby="intro-heading"
      className="relative min-h-[88vh] flex flex-col items-center justify-center gemini-insta-atmosphere overflow-hidden px-4 sm:px-6 lg:px-8 pt-14 pb-16 sm:pt-20 sm:pb-20 scroll-mt-24"
    >
      {/* Delicate Instagram-spectrum radial particles & floating pin marks */}
      <ParticleField variant="hero" />

      {/* Giant translucent SpotLoc Pin Watermark (mirrors Gemini 4's sculptural background glyph) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <svg
          viewBox="0 0 360 440"
          className="w-[310px] sm:w-[440px] lg:w-[520px] h-auto opacity-[0.16] drop-shadow-[0_0_40px_rgba(255,255,255,0.65)]"
        >
          <defs>
            <linearGradient id="geminiPinGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#ffe5f1" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#fff2df" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path
            d="M180 24 C96 24 28 92 28 176 C28 292 180 416 180 416 C180 416 332 292 332 176 C332 92 264 24 180 24 Z M180 232 C148 232 122 206 122 174 C122 142 148 116 180 116 C212 116 238 142 238 174 C238 206 212 232 180 232 Z"
            fill="url(#geminiPinGlow)"
          />
        </svg>
      </div>

      {/* Centered Gemini-style Hero Lockup */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        {/* Minimal translucent edition badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full gemini-glass-pill text-xs font-semibold text-spotloc-ink mb-7">
          <img
            src={SITE_CONFIG.brand.logoPath}
            alt=""
            className="w-4 h-4 object-contain"
          />
          <span>{SITE_CONFIG.brand.editionLabel}</span>
        </div>

        {/* Giant clean Gemini-style product title */}
        <h1
          id="intro-heading"
          className="font-display text-5xl sm:text-7xl lg:text-[86px] font-medium tracking-[-0.045em] leading-[1.02] text-spotloc-ink"
        >
          SpotLoc
        </h1>

        <p className="mt-4 sm:mt-5 font-display text-2xl sm:text-3xl lg:text-[38px] font-medium tracking-[-0.03em] leading-[1.18] text-spotloc-ink">
          Turn Instagram Reels into{' '}
          <span className="ig-gradient-text font-semibold">real-world places.</span>
        </p>

        <p className="mt-5 sm:mt-6 text-base sm:text-[18.5px] text-spotloc-ink/75 max-w-2xl mx-auto leading-relaxed">
          Spotted an unforgettable café, restaurant, boutique, or hidden destination in a Reel? SpotLoc helps you capture the location clues, verify details with AI assistance, and save every discovery onto your private personal map.
        </p>

        {/* Three Sleek Gemini Frosted-Glass Pill CTAs (mirrors Gemini 4 screenshot) */}
        <div className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-3 sm:gap-3.5">
          <button
            type="button"
            onClick={() => onScrollTo('features')}
            className="gemini-glass-pill inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[14.5px] font-medium text-spotloc-ink"
          >
            <Compass className="w-4 h-4 text-ig-pink" />
            <span>Explore Features</span>
          </button>

          <button
            type="button"
            onClick={() => onScrollTo('showcase')}
            className="gemini-glass-pill inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-[14.5px] font-medium text-spotloc-ink"
          >
            <Layers className="w-4 h-4 text-ig-purple" />
            <span>Explore 3D App</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('download')}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[14.5px] font-medium text-white bg-spotloc-ink hover:bg-neutral-800 shadow-[0_10px_28px_rgba(17,17,20,0.18)] active:scale-[0.98] transition-all"
          >
            <Download className="w-4 h-4 text-ig-yellow" />
            <span>Download SpotLoc</span>
          </button>
        </div>

        {/* Subtle trust highlights */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-[13px] font-medium text-spotloc-ink/70">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-ig-pink" />
            20 Free Credits Included
          </span>
          <span>&bull;</span>
          <span>Private Saved Places</span>
          <span>&bull;</span>
          <span>No Instagram Password Required</span>
        </div>
      </motion.div>

      {/* Scroll cue down to Div 2 */}
      <button
        type="button"
        onClick={() => onScrollTo('features')}
        aria-label="Scroll to Features"
        className="relative z-10 mt-14 sm:mt-16 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-spotloc-ink/70 hover:text-spotloc-ink hover:bg-white/70 transition-colors"
      >
        <span>Scroll to discover</span>
        <ArrowDown className="w-3.5 h-3.5" />
      </button>
    </section>
  );
}
