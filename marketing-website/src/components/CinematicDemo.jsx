import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bookmark,
  CheckCircle2,
  Coffee,
  Edit3,
  Film,
  Map,
  MapPin,
  Navigation,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import ParticleField from './ParticleField';

const DEMO_STAGES = [
  {
    id: 'discover',
    step: '01',
    pill: '1 / 6 — Discovering a Reel',
    title: 'Spot a place while watching Reels',
    subtitle: 'A coffee roastery in T. Nagar catches your eye while scrolling.',
    Icon: Film,
    accent: '#E1306C',
  },
  {
    id: 'enter',
    step: '02',
    pill: '2 / 6 — Entering Reel Information',
    title: 'Add only the details you know',
    subtitle: 'Enter business name, branch, caption text, area, city, or PIN code.',
    Icon: Edit3,
    accent: '#C13584',
  },
  {
    id: 'analyse',
    step: '03',
    pill: '3 / 6 — Analysing Location Clues',
    title: 'AI-assisted structuring in progress',
    subtitle: 'SpotLoc organizes clues into structured business & address suggestions.',
    Icon: Sparkles,
    accent: '#833AB4',
  },
  {
    id: 'review',
    step: '04',
    pill: '4 / 6 — Reviewing Business Location',
    title: 'Inspect & edit before saving',
    subtitle: 'Your entered text is shown separately from AI-assisted suggestions.',
    Icon: CheckCircle2,
    accent: '#F77737',
  },
  {
    id: 'save',
    step: '05',
    pill: '5 / 6 — Saving the Place',
    title: 'Confirmed to your private collection',
    subtitle: 'Saved privately to your SpotLoc account — ready whenever you visit.',
    Icon: Bookmark,
    accent: '#E1306C',
  },
  {
    id: 'map',
    step: '06',
    pill: '6 / 6 — Viewing on Your Map',
    title: 'Explore all your saved places spatially',
    subtitle: 'See pins across neighborhoods and open directions when nearby.',
    Icon: Map,
    accent: '#FCAF45',
  },
];

function StageVisual({ stageId }) {
  if (stageId === 'discover') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center h-full">
        <div className="md:col-span-5 rounded-2xl bg-neutral-950 text-white p-5 border border-neutral-800 relative overflow-hidden">
          <div className="flex items-center justify-between text-[11px] text-neutral-400 mb-4">
            <span className="inline-flex items-center gap-1.5 font-semibold text-white">
              <Film className="w-3.5 h-3.5 text-ig-pink" />
              Reel Preview
            </span>
            <span>0:18</span>
          </div>
          <div className="rounded-xl p-4 bg-gradient-to-br from-ig-purple/40 via-ig-pink/30 to-ig-orange/30 border border-white/10">
            <p className="text-xs font-semibold text-ig-yellow uppercase tracking-wider">Featured Café</p>
            <p className="mt-1.5 text-base font-semibold leading-snug">
              “Iced filter coffee at ABC Coffee House — T. Nagar Branch, near Pondy Bazaar!”
            </p>
            <p className="mt-3 text-[11px] text-white/75">Chennai, Tamil Nadu • 600017</p>
          </div>
        </div>
        <div className="md:col-span-7 space-y-3 text-left">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-100 text-[11px] font-semibold text-spotloc-ink">
            Step 01 • Reel Discovery
          </span>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-spotloc-ink">
            Capture the place before it disappears in your feed
          </h3>
          <p className="text-sm text-spotloc-muted leading-relaxed">
            Instead of burying another Reel in a generic bookmarks folder, open SpotLoc directly or tap the optional Android Floating Pin to log what you saw.
          </p>
        </div>
      </div>
    );
  }

  if (stageId === 'enter') {
    const entries = [
      ['Business Name', 'ABC Coffee House'],
      ['Branch', 'T. Nagar Branch'],
      ['Locality & City', 'T. Nagar, Chennai'],
      ['PIN Code & Landmark', '600017 • Near Pondy Bazaar'],
    ];
    return (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center h-full">
        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {entries.map(([label, val]) => (
            <div key={label} className="rounded-xl bg-[#fafafa] border border-neutral-200 px-3.5 py-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-spotloc-muted">{label}</p>
              <p className="text-sm font-semibold text-spotloc-ink mt-0.5 truncate">{val}</p>
            </div>
          ))}
        </div>
        <div className="md:col-span-5 text-left space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-100 text-[11px] font-semibold text-spotloc-ink">
            Step 02 • Manual Entry
          </span>
          <h3 className="font-display text-lg sm:text-xl font-semibold text-spotloc-ink">
            Fill only the clues you spotted
          </h3>
          <p className="text-xs sm:text-sm text-spotloc-muted leading-relaxed">
            Up to 12 optional fields — from Reel link and caption text to city, PIN code, and landmarks.
          </p>
        </div>
      </div>
    );
  }

  if (stageId === 'analyse') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center h-full">
        <div className="md:col-span-6 space-y-2.5">
          {[
            { label: 'Extracting business & branch cues', done: true },
            { label: 'Normalizing locality, city & PIN 600017', done: true },
            { label: 'Matching map reference coordinates', done: true },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-xl bg-[#fafafa] border border-neutral-200 px-3.5 py-2.5"
            >
              <span className="text-xs sm:text-sm font-medium text-spotloc-ink">{row.label}</span>
              <span className="w-5 h-5 rounded-full ig-gradient-bg text-white flex items-center justify-center shrink-0">
                <Sparkles className="w-3 h-3" />
              </span>
            </div>
          ))}
        </div>
        <div className="md:col-span-6 text-left space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-100 text-[11px] font-semibold text-spotloc-ink">
            Step 03 • AI-Assisted Intelligence
          </span>
          <h3 className="font-display text-lg sm:text-xl font-semibold text-spotloc-ink">
            Messy clues organized clearly
          </h3>
          <p className="text-xs sm:text-sm text-spotloc-muted leading-relaxed">
            SpotLoc prepares structured suggestions and map references for your review — never auto-saving without your confirmation.
          </p>
        </div>
      </div>
    );
  }

  if (stageId === 'review') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center h-full">
        <div className="md:col-span-7 rounded-2xl bg-[#fafafa] border border-neutral-200 p-4 space-y-2.5 text-left">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ig-purple">
              AI-Assisted Suggestion • Editable
            </span>
            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              Map Reference Matched
            </span>
          </div>
          <p className="text-base font-semibold text-spotloc-ink">
            ABC Coffee House — T. Nagar Branch
          </p>
          <p className="text-xs text-spotloc-muted">
            Near Pondy Bazaar, T. Nagar, Chennai, Tamil Nadu 600017 • 13.0418° N, 80.2341° E
          </p>
          <div className="pt-2 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white border border-neutral-200 text-xs font-medium text-spotloc-ink">
              Edit Details
            </span>
            <span className="px-3.5 py-1 rounded-full bg-spotloc-ink text-white text-xs font-medium">
              Confirm &amp; Save
            </span>
          </div>
        </div>
        <div className="md:col-span-5 text-left space-y-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-100 text-[11px] font-semibold text-spotloc-ink">
            Step 04 • Review &amp; Confirm
          </span>
          <h3 className="font-display text-lg sm:text-xl font-semibold text-spotloc-ink">
            You verify every detail first
          </h3>
          <p className="text-xs sm:text-sm text-spotloc-muted leading-relaxed">
            Edit the name, branch, or address anytime before adding it to your private list.
          </p>
        </div>
      </div>
    );
  }

  if (stageId === 'save') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center h-full">
        <div className="md:col-span-6 space-y-2.5">
          {[
            { name: 'ABC Coffee House', area: 'T. Nagar, Chennai', tag: 'Just saved' },
            { name: 'Spice Courtyard', area: 'Indiranagar, Bengaluru', tag: 'Restaurant' },
            { name: 'Loom & Clay Studio', area: 'Bandra West, Mumbai', tag: 'Shop' },
          ].map((item, idx) => (
            <div
              key={item.name}
              className={`rounded-xl px-3.5 py-2.5 border flex items-center justify-between ${
                idx === 0 ? 'bg-white border-ig-pink/40 shadow-sm' : 'bg-[#fafafa] border-neutral-200'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-neutral-100 text-spotloc-ink flex items-center justify-center">
                  <Coffee className="w-3.5 h-3.5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-spotloc-ink">{item.name}</p>
                  <p className="text-[11px] text-spotloc-muted">{item.area}</p>
                </div>
              </div>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-neutral-100 text-spotloc-ink">
                {item.tag}
              </span>
            </div>
          ))}
        </div>
        <div className="md:col-span-6 text-left space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-100 text-[11px] font-semibold text-spotloc-ink">
            Step 05 • Saved Privately
          </span>
          <h3 className="font-display text-lg sm:text-xl font-semibold text-spotloc-ink">
            Your private wishlist of real places
          </h3>
          <p className="text-xs sm:text-sm text-spotloc-muted leading-relaxed">
            Every confirmed place stays private to your SpotLoc account — searchable by city, neighborhood, or category.
          </p>
        </div>
      </div>
    );
  }

  // Stage 6: map
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center h-full">
      <div className="md:col-span-7 relative h-44 sm:h-48 rounded-2xl overflow-hidden border border-neutral-200 bg-[#f7f7f9]">
        <svg viewBox="0 0 360 180" className="w-full h-full object-cover" aria-hidden="true">
          <rect width="360" height="180" fill="#f6f7f9" />
          <rect x="20" y="16" width="76" height="44" rx="10" fill="#eaf5ee" />
          <rect x="250" y="114" width="84" height="50" rx="10" fill="#eaf5ee" />
          <path d="M0 68 L360 52" stroke="#ffffff" strokeWidth="9" />
          <path d="M0 124 L360 112" stroke="#ffffff" strokeWidth="7" />
          <path d="M126 0 L144 180" stroke="#ffffff" strokeWidth="9" />
          <path d="M244 0 L226 180" stroke="#ffffff" strokeWidth="7" />
        </svg>
        {[
          { x: '36%', y: '44%', label: 'ABC Coffee House', active: true },
          { x: '68%', y: '34%', label: 'Bistro Lane' },
          { x: '64%', y: '76%', label: 'Craft Studio' },
        ].map((pin) => (
          <div
            key={pin.label}
            style={{ left: pin.x, top: pin.y }}
            className="absolute -translate-x-1/2 -translate-y-full flex flex-col items-center"
          >
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-semibold mb-1 shadow-sm whitespace-nowrap ${
                pin.active ? 'bg-spotloc-ink text-white' : 'bg-white text-spotloc-ink border border-neutral-200'
              }`}
            >
              {pin.label}
            </span>
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-white border-2 border-white shadow ${
                pin.active ? 'ig-gradient-bg' : 'bg-spotloc-ink'
              }`}
            >
              <MapPin className="w-3 h-3" />
            </span>
          </div>
        ))}
      </div>
      <div className="md:col-span-5 text-left space-y-2.5">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neutral-100 text-[11px] font-semibold text-spotloc-ink">
          Step 06 • Map Exploration
        </span>
        <h3 className="font-display text-lg sm:text-xl font-semibold text-spotloc-ink">
          See every discovery on your map
        </h3>
        <p className="text-xs sm:text-sm text-spotloc-muted leading-relaxed">
          Open directions in one tap or scan nearby saved destinations whenever you are in the area.
        </p>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-spotloc-ink">
          <Navigation className="w-3.5 h-3.5 text-ig-pink" />
          OpenStreetMap coordinates ready
        </span>
      </div>
    </div>
  );
}

export default function CinematicDemo() {
  const [stageIndex, setStageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const demoVideoUrl = SITE_CONFIG.urls.demoVideoUrl;

  useEffect(() => {
    if (!isPlaying || demoVideoUrl) return undefined;
    const id = window.setInterval(() => {
      setStageIndex((prev) => (prev + 1) % DEMO_STAGES.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, [isPlaying, demoVideoUrl]);

  const activeStage = DEMO_STAGES[stageIndex];

  return (
    <section
      aria-label="Cinematic product demonstration"
      className="bg-white px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24"
    >
      <div className="max-w-[1060px] mx-auto">
        {/* Large Rounded Black Showcase Frame (mirrors Antigravity screenshot 3) */}
        <div className="relative rounded-[28px] sm:rounded-[34px] bg-[#07070b] p-5 sm:p-10 md:p-14 overflow-hidden shadow-[0_28px_80px_rgba(17,17,20,0.16)]">
          {/* Subtle floating Instagram-colour particles inside the black frame */}
          <ParticleField variant="dark" className="opacity-55" />

          {demoVideoUrl ? (
            <video
              src={demoVideoUrl}
              controls
              playsInline
              className="relative z-10 w-full rounded-2xl shadow-2xl"
            />
          ) : (
            <div className="relative z-10">
              {/* Soft Instagram-colour aura glow around the embedded product interface */}
              <div className="relative max-w-3xl mx-auto">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 sm:-inset-3 rounded-[26px] ig-gradient-bg opacity-45 blur-xl"
                />

                {/* Embedded white SpotLoc interface window */}
                <div className="relative rounded-[20px] bg-white border border-white/80 shadow-2xl overflow-hidden">
                  {/* Minimal window top bar */}
                  <div className="px-4 sm:px-5 py-3 border-b border-neutral-200/80 flex items-center justify-between bg-[#fafafa]">
                    <div className="flex items-center gap-2">
                      <img
                        src={SITE_CONFIG.brand.logoPath}
                        alt=""
                        className="w-4 h-4 object-contain"
                      />
                      <span className="text-xs font-semibold text-spotloc-ink">
                        SpotLoc — Interactive Walkthrough
                      </span>
                    </div>
                    <span className="text-[11px] font-medium text-spotloc-muted">
                      Illustrative Product Demo
                    </span>
                  </div>

                  {/* Animated stage body */}
                  <div className="p-5 sm:p-7 min-h-[265px] sm:min-h-[245px] flex items-center">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeStage.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="w-full"
                      >
                        <StageVisual stageId={activeStage.id} />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Bottom bar inside dark frame: clickable stage dots + frosted stage pill + compact Play/Pause button */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                {/* Step selector dots */}
                <div className="flex items-center gap-1.5" role="tablist" aria-label="Walkthrough stages">
                  {DEMO_STAGES.map((stage, idx) => (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === stageIndex}
                      aria-label={stage.pill}
                      onClick={() => {
                        setStageIndex(idx);
                        setIsPlaying(false);
                      }}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === stageIndex
                          ? 'w-7 ig-gradient-bg'
                          : 'w-2 bg-white/25 hover:bg-white/45'
                      }`}
                    />
                  ))}
                </div>

                {/* Frosted center stage pill (inspired by "Agent Manager View") */}
                <div className="px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[12px] font-medium text-white/90">
                  {activeStage.pill}
                </div>

                {/* Small Play/Pause button at bottom-right (mirrors screenshot 3) */}
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? 'Pause product demonstration' : 'Play product demonstration'}
                  className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 border border-white/15 text-white flex items-center justify-center transition-colors"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Caption beneath the showcase */}
        <p className="mt-5 text-center text-sm font-medium tracking-wide text-spotloc-muted">
          Discover. Identify. Save. Explore.
        </p>
      </div>
    </section>
  );
}
