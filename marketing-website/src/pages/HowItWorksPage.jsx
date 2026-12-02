import PageMeta from '../components/PageMeta';
import PhoneMockup from '../components/PhoneMockup';
import CinematicDemo from '../components/CinematicDemo';
import FinalCtaSection from '../components/FinalCtaSection';
import Reveal from '../components/Reveal';
import { SITE_CONFIG } from '../config/siteConfig';
import { HOW_IT_WORKS_STEPS } from '../data/productData';

export default function HowItWorksPage() {
  const screenById = Object.fromEntries(SITE_CONFIG.appScreens.map((s) => [s.id, s]));

  return (
    <>
      <PageMeta
        title="How It Works — SpotLoc"
        description="Follow the four-step SpotLoc discovery flow: spot a place in a Reel, enter the clues you know, review AI-assisted suggestions, and save privately to your map."
        path="/how-it-works"
      />

      {/* Minimal White Editorial Hero */}
      <section className="bg-white pt-16 pb-14 sm:pt-24 sm:pb-20 border-b border-neutral-200/80">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-spotloc-muted">
            How It Works
          </span>
          <h1 className="mt-4 font-display text-4xl sm:text-[58px] font-medium tracking-[-0.035em] leading-[1.06] text-spotloc-ink max-w-3xl">
            From watching a Reel to visiting in person.
          </h1>
          <p className="mt-6 text-base sm:text-[18px] text-spotloc-muted leading-relaxed max-w-2xl">
            SpotLoc keeps you in control at every stage — enter only what you know, review AI-assisted suggestions clearly separated from your input, and confirm before saving.
          </p>
        </div>
      </section>

      {/* 4-Step Responsive Editorial Timeline */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Desktop connecting hairline */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-[22px] left-[8%] right-[8%] h-px bg-neutral-200"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {HOW_IT_WORKS_STEPS.map((step, idx) => {
                const screen = screenById[step.screenId];
                return (
                  <Reveal key={step.number} delay={idx * 0.06} className="flex flex-col items-center">
                    <div className="relative z-10 w-11 h-11 rounded-full bg-spotloc-ink text-white font-display font-medium text-sm flex items-center justify-center mb-6">
                      {step.number}
                    </div>

                    <div className="w-full rounded-[22px] bg-white border border-neutral-200 p-6 mb-6 flex-1 flex flex-col">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-spotloc-muted">
                        {step.subtitle}
                      </span>
                      <h2 className="mt-2 font-display text-xl font-medium text-spotloc-ink">
                        {step.title}
                      </h2>
                      <p className="mt-2.5 text-sm text-spotloc-muted leading-relaxed flex-1">
                        {step.description}
                      </p>
                    </div>

                    <PhoneMockup screen={screen} size="sm" />
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 6-Stage Cinematic Demo */}
      <div className="border-t border-neutral-200/80 pt-20">
        <CinematicDemo />
      </div>

      <FinalCtaSection />
    </>
  );
}
