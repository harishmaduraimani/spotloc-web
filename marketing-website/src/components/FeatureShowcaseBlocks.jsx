import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Film,
  MapPin,
  Sparkles,
} from 'lucide-react';
import Reveal from './Reveal';
import PhoneMockup from './PhoneMockup';
import { SITE_CONFIG } from '../config/siteConfig';

function FeatureText({ heading, description, buttonLabel, buttonTo }) {
  return (
    <div className="max-w-md">
      <h2 className="font-display text-3xl sm:text-[44px] font-medium tracking-[-0.03em] leading-[1.12] text-spotloc-ink">
        {heading}
      </h2>
      <p className="mt-5 text-[15.5px] sm:text-[17px] text-spotloc-muted leading-relaxed">
        {description}
      </p>
      <div className="mt-8">
        <Link
          to={buttonTo}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[14px] font-medium text-spotloc-ink bg-[#f4f5f7] border border-neutral-200 hover:bg-neutral-100 hover:border-neutral-300 transition-colors"
        >
          <span>{buttonLabel}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

/** Section B left visual: sculptural dark Instagram-aura Location Intelligence panel (inspired by Screenshot 4's glowing dark panel) */
function LocationIntelligencePanel() {
  return (
    <div className="relative rounded-[28px] bg-[#090910] p-6 sm:p-9 overflow-hidden min-h-[420px] flex flex-col justify-center">
      {/* Luminous Instagram-colour orbital ring behind panel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="w-[320px] h-[320px] sm:w-[380px] sm:h-[380px] rounded-full border-[26px] border-ig-purple/25 blur-2xl" />
        <div className="absolute w-[260px] h-[260px] sm:w-[310px] sm:h-[310px] rounded-full bg-gradient-to-tr from-ig-purple/25 via-ig-pink/25 to-ig-orange/25 blur-3xl" />
      </div>

      {/* Crisp elevated Location Analysis card */}
      <div className="relative z-10 bg-white rounded-2xl p-5 sm:p-6 shadow-2xl border border-white/70 max-w-md mx-auto w-full space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ig-purple bg-purple-50 px-2.5 py-1 rounded-full">
            <Sparkles className="w-3 h-3" />
            AI-Assisted Suggestion
          </span>
          <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
            High Clue Match
          </span>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-spotloc-muted">
            Business &amp; Branch
          </p>
          <p className="text-lg font-semibold text-spotloc-ink mt-0.5">
            ABC Coffee House — T. Nagar Branch
          </p>
        </div>

        <div className="rounded-xl bg-[#fafafa] border border-neutral-200 p-3.5 space-y-1">
          <p className="text-[10.5px] font-semibold uppercase tracking-wider text-spotloc-muted">
            Suggested Address Reference
          </p>
          <p className="text-sm font-medium text-spotloc-ink">
            Near Pondy Bazaar, T. Nagar, Chennai, Tamil Nadu, 600017
          </p>
          <p className="text-[11px] text-spotloc-muted">
            13.0418° N, 80.2341° E • Review &amp; edit before saving
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <span className="py-2.5 rounded-full text-center text-xs font-medium text-spotloc-ink bg-[#f4f5f7] border border-neutral-200">
            Edit Details
          </span>
          <span className="py-2.5 rounded-full text-center text-xs font-medium text-white bg-spotloc-ink">
            Confirm &amp; Save
          </span>
        </div>
      </div>

      <p className="relative z-10 mt-4 text-center text-[11px] text-white/60">
        Illustrative Location Analysis Preview — suggestions are user-reviewed, not guaranteed
      </p>
    </div>
  );
}

/** Section D left visual: clean large spatial map panel with saved place pins */
function SavedPlacesMapPanel() {
  const pins = [
    { x: '26%', y: '42%', label: 'ABC Coffee House', cat: 'Café', active: true },
    { x: '68%', y: '32%', label: 'Spice Courtyard', cat: 'Restaurant' },
    { x: '58%', y: '72%', label: 'Loom & Clay Studio', cat: 'Shop' },
    { x: '30%', y: '76%', label: 'Book Loft', cat: 'Bookstore' },
  ];

  return (
    <div className="relative rounded-[28px] bg-[#f7f7f9] border border-neutral-200 p-5 sm:p-7 overflow-hidden min-h-[420px] flex flex-col justify-between">
      {/* Clean map SVG */}
      <div className="relative flex-1 min-h-[300px] rounded-2xl overflow-hidden bg-white border border-neutral-200/80">
        <svg viewBox="0 0 460 300" className="w-full h-full object-cover" aria-hidden="true">
          <rect width="460" height="300" fill="#f7f7f9" />
          <rect x="24" y="24" width="96" height="62" rx="12" fill="#e9f5ee" />
          <rect x="318" y="184" width="112" height="82" rx="14" fill="#e9f5ee" />
          <path d="M0 226 Q 130 200 220 300 L 0 300 Z" fill="#eaf2fb" />
          <path d="M0 108 L460 88" stroke="#ffffff" strokeWidth="11" />
          <path d="M0 184 L460 170" stroke="#ffffff" strokeWidth="8" />
          <path d="M150 0 L178 300" stroke="#ffffff" strokeWidth="11" />
          <path d="M312 0 L286 300" stroke="#ffffff" strokeWidth="9" />
        </svg>

        {pins.map((pin) => (
          <div
            key={pin.label}
            style={{ left: pin.x, top: pin.y }}
            className="absolute -translate-x-1/2 -translate-y-full flex flex-col items-center"
          >
            <div
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold shadow-sm mb-1 whitespace-nowrap ${
                pin.active
                  ? 'bg-spotloc-ink text-white'
                  : 'bg-white text-spotloc-ink border border-neutral-200'
              }`}
            >
              {pin.label}
            </div>
            <span
              className={`w-7 h-7 rounded-full flex items-center justify-center text-white border-2 border-white shadow-md ${
                pin.active ? 'ig-gradient-bg' : 'bg-spotloc-ink'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" />
            </span>
          </div>
        ))}
      </div>

      {/* Bottom strip */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-spotloc-muted">
        <span className="font-semibold text-spotloc-ink">Private Saved Map • 4 sample destinations</span>
        <span>Illustrative Map Preview</span>
      </div>
    </div>
  );
}

/** Section E right visual: elegant Reel caption & structured location preview */
function CreatorGuidanceVisual() {
  return (
    <div className="relative rounded-[28px] bg-[#fafafa] border border-neutral-200 p-6 sm:p-9 overflow-hidden min-h-[400px] flex flex-col justify-center">
      <div className="max-w-md mx-auto w-full space-y-4">
        <div className="bg-white rounded-2xl border border-neutral-200 p-5 shadow-soft">
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-spotloc-ink">
              <Film className="w-4 h-4 text-ig-pink" />
              Sample Reel Caption
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
              <CheckCircle2 className="w-3 h-3" /> Clear Details
            </span>
          </div>
          <p className="text-sm text-spotloc-ink leading-relaxed">
            “Visited <span className="font-semibold">ABC Coffee House</span> for their cold filter brew. Find them at the <span className="font-semibold">T. Nagar Branch</span>, near Pondy Bazaar, Chennai, Tamil Nadu — 600017.”
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-neutral-200 p-5 shadow-soft space-y-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-spotloc-muted">
            Structured Details Recognized
          </p>
          {[
            ['Business', 'ABC Coffee House'],
            ['Branch', 'T. Nagar Branch'],
            ['Location', 'Near Pondy Bazaar, T. Nagar, Chennai, 600017'],
          ].map(([k, v]) => (
            <div key={k} className="flex items-start gap-2.5 text-sm">
              <span className="w-5 h-5 rounded-full ig-gradient-bg text-white flex items-center justify-center shrink-0 mt-0.5">
                <Check className="w-3 h-3" />
              </span>
              <p className="text-spotloc-ink">
                <span className="font-semibold">{k}:</span>{' '}
                <span className="text-spotloc-muted">{v}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function FeatureShowcaseBlocks() {
  const screenById = Object.fromEntries(SITE_CONFIG.appScreens.map((s) => [s.id, s]));

  return (
    <div className="bg-white divide-y divide-neutral-200/80">
      {/* SECTION A — Reel Discovery (Left Text / Right Visual) */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <Reveal className="lg:col-span-5">
            <FeatureText
              heading="Discover more than what's on screen."
              description="Start with an interesting Instagram Reel and organize the business and location information behind it."
              buttonLabel="Explore Discovery"
              buttonTo="/features"
            />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-[28px] bg-[#f7f7f9] border border-neutral-200 py-10 px-6 flex justify-center">
              <PhoneMockup screen={screenById['add-reel']} size="md" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION B — AI-Assisted Location Intelligence (Left Visual / Right Text) */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <Reveal className="lg:col-span-7 order-2 lg:order-1">
            <LocationIntelligencePanel />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5 order-1 lg:order-2 lg:pl-6">
            <FeatureText
              heading="Location intelligence, made easier."
              description="SpotLoc helps organize available business and location clues into useful suggestions that users can review."
              buttonLabel="Explore Location Intelligence"
              buttonTo="/app"
            />
          </Reveal>
        </div>
      </section>

      {/* SECTION C — Manual Location Entry (Left Text / Right Visual) */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <Reveal className="lg:col-span-5">
            <FeatureText
              heading="Know the place already? Add it directly."
              description="Enter business information and location details to organize the places you discover."
              buttonLabel="Explore Manual Entry"
              buttonTo="/how-it-works"
            />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-[28px] bg-[#f7f7f9] border border-neutral-200 py-10 px-6 flex justify-center">
              <PhoneMockup screen={screenById['manual-entry']} size="md" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION D — Explore Your Places (Left Visual / Right Text) */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <Reveal className="lg:col-span-7 order-2 lg:order-1">
            <SavedPlacesMapPanel />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5 order-1 lg:order-2 lg:pl-6">
            <FeatureText
              heading="Your discoveries, all in one place."
              description="Explore your saved destinations and revisit the businesses and places that caught your attention."
              buttonLabel="Explore Saved Places"
              buttonTo="/app"
            />
          </Reveal>
        </div>
      </section>

      {/* SECTION E — Creator Guidance (Left Text / Right Visual) */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <Reveal className="lg:col-span-5">
            <FeatureText
              heading="Creators make discovery better."
              description="Clear business names, branch information and location details help viewers identify the places you share."
              buttonLabel="Creator Guide"
              buttonTo="/creator-guide"
            />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7">
            <CreatorGuidanceVisual />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
