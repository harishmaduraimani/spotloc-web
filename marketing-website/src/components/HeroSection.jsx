import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import ParticleField from './ParticleField';

export default function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative min-h-[78vh] sm:min-h-[84vh] flex items-center justify-center bg-white overflow-hidden px-4 sm:px-6 lg:px-8 py-20 sm:py-28"
    >
      {/* Animated radial Instagram-colour particle field */}
      <ParticleField variant="hero" />

      {/* Subtle oversized translucent SpotLoc location-pin watermark (Gemini-inspired depth) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <svg
          viewBox="0 0 360 440"
          className="w-[320px] sm:w-[460px] lg:w-[540px] h-auto opacity-[0.04]"
        >
          <defs>
            <linearGradient id="spotlocPinWatermark" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#833AB4" />
              <stop offset="50%" stopColor="#E1306C" />
              <stop offset="100%" stopColor="#FCAF45" />
            </linearGradient>
          </defs>
          <path
            d="M180 24 C96 24 28 92 28 176 C28 292 180 416 180 416 C180 416 332 292 332 176 C332 92 264 24 180 24 Z M180 232 C148 232 122 206 122 174 C122 142 148 116 180 116 C212 116 238 142 238 174 C238 206 212 232 180 232 Z"
            fill="url(#spotlocPinWatermark)"
          />
        </svg>
      </div>

      {/* Centered Editorial Content */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        {/* Centered SpotLoc Logo Lockup (mirrors Antigravity hero center brand badge) */}
        <div className="inline-flex items-center gap-2.5 mb-7 sm:mb-9">
          <img
            src={SITE_CONFIG.brand.logoPath}
            alt="SpotLoc location pin logo"
            className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
            width="32"
            height="32"
          />
          <span className="font-display text-lg sm:text-[21px] font-medium tracking-[-0.02em] text-spotloc-ink">
            {SITE_CONFIG.brand.name}
          </span>
        </div>

        {/* Giant Minimal Editorial Headline */}
        <h1
          id="hero-heading"
          className="font-display text-4xl sm:text-6xl lg:text-[74px] font-medium tracking-[-0.04em] leading-[1.04] text-spotloc-ink"
        >
          Turn Reels into real-world{' '}
          <span className="inline-block">discoveries.</span>
        </h1>

        {/* Clean Supporting Description */}
        <p className="mt-6 sm:mt-7 text-base sm:text-[19px] text-spotloc-muted leading-relaxed max-w-2xl mx-auto font-normal">
          Discover interesting businesses and destinations, organize their locations, and save the places you want to explore.
        </p>

        {/* Pill CTA Buttons */}
        <div className="mt-9 sm:mt-11 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            to="/app"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-[15px] font-medium text-white bg-spotloc-ink hover:bg-neutral-800 active:scale-[0.98] transition-all"
          >
            <span>Explore SpotLoc</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to="/how-it-works"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-[15px] font-medium text-spotloc-ink bg-[#f4f5f7] border border-neutral-200 hover:bg-neutral-100 hover:border-neutral-300 transition-colors"
          >
            <span>Discover How It Works</span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
