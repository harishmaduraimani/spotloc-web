import {
  Bell,
  Bookmark,
  Building2,
  Film,
  Map,
  MapPin,
  ShieldCheck,
  Sparkles,
  User,
  Video,
} from 'lucide-react';
import Reveal from './Reveal';

const STRIP_ICONS = [
  { label: 'Reel discovery', Icon: Film, offset: 'lg:translate-y-2' },
  { label: 'Location pins', Icon: MapPin, offset: 'lg:-translate-y-1' },
  { label: 'Map exploration', Icon: Map, offset: 'lg:-translate-y-3' },
  { label: 'Saved places', Icon: Bookmark, offset: 'lg:-translate-y-1' },
  { label: 'Business information', Icon: Building2, offset: 'lg:translate-y-2' },
  { label: 'AI assistance', Icon: Sparkles, offset: 'lg:translate-y-3' },
  { label: 'Creator guidance', Icon: Video, offset: 'lg:translate-y-1' },
  { label: 'Notifications', Icon: Bell, offset: 'lg:-translate-y-2' },
  { label: 'User profiles', Icon: User, offset: 'lg:-translate-y-1' },
  { label: 'Privacy', Icon: ShieldCheck, offset: 'lg:translate-y-2' },
];

export default function IconStrip({ showManifesto = true }) {
  return (
    <section
      aria-label="SpotLoc product capabilities"
      className="bg-white py-10 sm:py-16 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Horizontal circular icon strip (scrollable on mobile, subtle wave on desktop) */}
        <div className="flex items-center lg:justify-between gap-4 sm:gap-5 overflow-x-auto no-scrollbar py-4 px-1">
          {STRIP_ICONS.map(({ label, Icon, offset }) => (
            <div
              key={label}
              title={label}
              className={`group flex flex-col items-center gap-2 shrink-0 transition-transform duration-300 ${offset}`}
            >
              <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#f5f6f8] border border-neutral-200/80 flex items-center justify-center text-spotloc-ink group-hover:border-ig-pink/40 group-hover:bg-white group-hover:shadow-soft transition-all">
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-spotloc-ink group-hover:text-ig-pink transition-colors" />
              </span>
              <span className="text-[11px] font-medium text-spotloc-muted whitespace-nowrap">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Clean editorial statement beneath icon wave (mirrors Antigravity screenshot 3) */}
        {showManifesto && (
          <Reveal className="mt-14 sm:mt-20 max-w-2xl mx-auto text-center lg:text-left">
            <p className="font-display text-2xl sm:text-[32px] font-normal tracking-[-0.025em] leading-[1.28] text-spotloc-ink">
              SpotLoc is a Reel-to-location discovery companion, built to turn the places you watch into places you actually visit.
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
