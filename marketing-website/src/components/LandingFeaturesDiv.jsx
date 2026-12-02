import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bell,
  Bookmark,
  Compass,
  Map,
  Maximize2,
  Sparkles,
  User,
} from 'lucide-react';
import Reveal from './Reveal';

const FEATURE_ITEMS = [
  {
    id: 'floating-assistant',
    label: 'Floating Pin & Assistant',
    tagline: 'Capture places without leaving Instagram Reels',
    description:
      'Enable the optional Android Floating SpotLoc Pin to keep a compact, edge-snapping bubble right beside your Reels. Tap once to open Manual Entry, paste a copied Reel link, or view the Creator Guide.',
    screenshot: '/screenshots/02-assistant-panel.png',
    caption: 'Real Android capture — SpotLoc Floating Assistant over an Instagram Reel',
    Icon: Compass,
  },
  {
    id: 'ai-review',
    label: 'AI-Assisted Review & Confirmation',
    tagline: 'Structured place details you verify before saving',
    description:
      'SpotLoc organizes business names, categories, addresses, coordinates, and the original Reel reference into one clean confirmation card — so you can edit any detail before saving.',
    screenshot: '/screenshots/05-location-card.png',
    caption: 'Real Android capture — SpotLoc Place Review & Save Location modal',
    Icon: Sparkles,
  },
  {
    id: 'interactive-map',
    label: 'Interactive Personal Map',
    tagline: 'Every Reel discovery pinned across your city',
    description:
      'Browse all your saved cafés, restaurants, and local gems spatially over OpenStreetMap with category filters, distance readout, GPS centering, and instant preview cards.',
    screenshot: '/screenshots/06-interactive-map.png',
    caption: 'Real Android capture — SpotLoc Interactive Map view',
    Icon: Map,
  },
  {
    id: 'saved-places',
    label: 'Private Saved Places',
    tagline: 'Searchable, organized, and private to your account',
    description:
      'Filter confirmed spots by category, check distance from your location, see confirmation status at a glance, and jump directly to the map pin whenever you are ready to visit.',
    screenshot: '/screenshots/07-saved-places.png',
    caption: 'Real Android capture — SpotLoc Saved Places collection',
    Icon: Bookmark,
  },
  {
    id: 'nearby-alerts',
    label: 'Optional Nearby Alerts',
    tagline: 'Know when you pass near a spot you saved',
    description:
      'Slide your preferred alert radius anywhere from 100 m to 10 km and scan nearby saved SpotLoc places whenever you are out exploring a neighborhood.',
    screenshot: '/screenshots/08-nearby-alerts.png',
    caption: 'Real Android capture — SpotLoc Nearby Alerts radius & scanner',
    Icon: Bell,
  },
  {
    id: 'profile',
    label: 'Explorer Profile & Controls',
    tagline: 'Manage credits, map, and Floating Assistant',
    description:
      'Track your saved locations, remaining Reel credits, Floating Assistant toggle, and privacy settings in one calm, transparent profile screen.',
    screenshot: '/screenshots/09-profile.png',
    caption: 'Real Android capture — SpotLoc Explorer Profile screen',
    Icon: User,
  },
];

/**
 * DIV 2 — FEATURES
 * Gemini-clean editorial split featuring real uploaded SpotLoc Android screenshots.
 */
export default function LandingFeaturesDiv({ onScrollTo, onZoomImage, onOpenModal }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = FEATURE_ITEMS[activeIndex];

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="bg-white py-20 sm:py-28 border-t border-neutral-200/80 scroll-mt-20"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="max-w-2xl mb-14 sm:mb-16">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ig-pink">
            <span className="w-2 h-2 rounded-full ig-gradient-bg" />
            02 • Core Features
          </span>
          <h2
            id="features-heading"
            className="mt-3 font-display text-3xl sm:text-[48px] font-medium tracking-[-0.035em] leading-[1.08] text-spotloc-ink"
          >
            Built for effortless discovery, from Reel to real map.
          </h2>
          <p className="mt-4 text-base sm:text-[17.5px] text-spotloc-muted leading-relaxed">
            Click any feature below to inspect the real SpotLoc Android interface in action.
          </p>
        </Reveal>

        {/* Interactive Two-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Clickable Feature List */}
          <div className="lg:col-span-6 space-y-2.5" role="tablist" aria-label="SpotLoc features">
            {FEATURE_ITEMS.map((item, idx) => {
              const Icon = item.Icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left rounded-[22px] p-5 border transition-all flex items-start gap-4 ${
                    isActive
                      ? 'bg-[#fafafa] border-spotloc-ink shadow-[0_8px_28px_rgba(17,17,20,0.06)]'
                      : 'bg-white border-neutral-200 hover:border-neutral-300 hover:bg-[#fcfcfd]'
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      isActive ? 'ig-gradient-bg text-white' : 'bg-[#f4f5f7] text-spotloc-ink'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-[17px] font-semibold text-spotloc-ink">
                        {item.label}
                      </h3>
                      <span className="text-[11px] font-semibold text-spotloc-muted">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-ig-magenta mt-0.5">{item.tagline}</p>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-2.5 text-sm text-spotloc-muted leading-relaxed"
                      >
                        {item.description}
                      </motion.p>
                    )}
                  </div>
                </button>
              );
            })}

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onScrollTo('showcase')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white bg-spotloc-ink hover:bg-neutral-800 transition-colors"
              >
                <span>Open 3D Horizontal Showcase</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('creator')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-spotloc-ink bg-[#f4f5f7] border border-neutral-200 hover:bg-neutral-100 transition-colors"
              >
                <span>Creator Location Guide</span>
              </button>
            </div>
          </div>

          {/* Right: Live Real Android Screenshot Showcase Frame */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative w-full rounded-[32px] gemini-insta-soft-banner border border-neutral-200/80 px-6 py-9 sm:p-10 flex flex-col items-center overflow-hidden">
              {/* Sleek Android Phone Hardware Bezel */}
              <div className="relative w-[256px] sm:w-[280px] rounded-[40px] bg-[#14141a] p-[10px] shadow-[0_28px_70px_rgba(17,17,20,0.22)] border border-white/20">
                <div className="relative w-full aspect-[9/19.5] rounded-[30px] overflow-hidden bg-white">
                  <motion.img
                    key={current.id}
                    src={current.screenshot}
                    alt={current.caption}
                    initial={{ opacity: 0.35, scale: 0.985 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.22 }}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="mt-6 text-center max-w-sm">
                <p className="text-xs font-semibold text-spotloc-ink">{current.caption}</p>
                <button
                  type="button"
                  onClick={() =>
                    onZoomImage({
                      src: current.screenshot,
                      title: current.label,
                      description: current.description,
                    })
                  }
                  className="mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/90 border border-neutral-200 text-xs font-medium text-spotloc-ink hover:bg-white shadow-sm transition-colors"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-ig-pink" />
                  <span>Inspect Full Screenshot</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
