import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import ParticleField from './ParticleField';
import Reveal from './Reveal';

export default function FinalCtaSection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-white px-4 sm:px-6 lg:px-8 pt-8 pb-20 sm:pb-24"
    >
      <div className="max-w-[1280px] mx-auto">
        <Reveal>
          <div className="relative rounded-[32px] sm:rounded-[40px] bg-[#08080d] overflow-hidden px-6 sm:px-14 py-20 sm:py-28 text-center text-white">
            {/* Animated Instagram-colour particles inside/around the dark panel */}
            <ParticleField variant="dark" className="opacity-85" />

            {/* Soft Instagram spectrum ambient halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[520px] h-[220px] rounded-full ig-gradient-bg opacity-25 blur-3xl"
            />

            <div className="relative z-10 max-w-2xl mx-auto">
              <h2
                id="final-cta-heading"
                className="font-display text-4xl sm:text-5xl lg:text-[56px] font-medium tracking-[-0.035em] leading-[1.08]"
              >
                Your next favourite place is waiting.
              </h2>
              <p className="mt-5 text-base sm:text-lg text-white/75 leading-relaxed">
                Start turning interesting discoveries into places you can explore.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <Link
                  to="/app"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-[15px] font-medium text-spotloc-ink bg-white hover:bg-neutral-100 transition-colors"
                >
                  <span>Explore SpotLoc</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/download"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-[15px] font-medium text-white bg-white/10 border border-white/20 hover:bg-white/15 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download App</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
