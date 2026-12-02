import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ParticleField from './ParticleField';
import Reveal from './Reveal';

export default function DualAudienceSection() {
  return (
    <section
      aria-label="For explorers and creators"
      className="relative bg-white border-y border-neutral-200/80 py-24 sm:py-32 overflow-hidden"
    >
      {/* Subtle scattered dot texture matching Antigravity screenshot 5 */}
      <ParticleField variant="subtle" />

      <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-12 text-center">
        {/* Left Column: FOR EXPLORERS */}
        <Reveal className="flex flex-col items-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-spotloc-muted">
            FOR EXPLORERS
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-[40px] font-medium tracking-[-0.03em] leading-[1.14] text-spotloc-ink max-w-sm">
            Find places worth remembering.
          </h2>
          <p className="mt-4 text-[15.5px] text-spotloc-muted leading-relaxed max-w-sm">
            Turn interesting discoveries into an organized collection of real-world destinations.
          </p>
          <Link
            to="/app"
            className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-medium text-white bg-spotloc-ink hover:bg-neutral-800 transition-colors"
          >
            <span>Explore SpotLoc</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>

        {/* Right Column: FOR CREATORS */}
        <Reveal delay={0.08} className="flex flex-col items-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-spotloc-muted">
            FOR CREATORS
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-[40px] font-medium tracking-[-0.03em] leading-[1.14] text-spotloc-ink max-w-sm">
            Help people find the places you share.
          </h2>
          <p className="mt-4 text-[15.5px] text-spotloc-muted leading-relaxed max-w-sm">
            Share clearer business and location information so your audience can discover the right destinations.
          </p>
          <Link
            to="/creator-guide"
            className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full text-[14px] font-medium text-spotloc-ink bg-[#f4f5f7] border border-neutral-200 hover:bg-neutral-100 hover:border-neutral-300 transition-colors"
          >
            <span>Creator Guide</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
