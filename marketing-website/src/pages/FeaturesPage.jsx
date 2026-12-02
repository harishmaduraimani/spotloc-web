import {
  Award,
  Bell,
  Bookmark,
  Compass,
  Edit3,
  Film,
  Map,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import FeatureShowcaseBlocks from '../components/FeatureShowcaseBlocks';
import IconStrip from '../components/IconStrip';
import FinalCtaSection from '../components/FinalCtaSection';
import Reveal from '../components/Reveal';
import { CORE_FEATURES } from '../data/productData';

const ICON_MAP = {
  Film,
  Edit3,
  Sparkles,
  Map,
  Bookmark,
  Compass,
  Bell,
  Award,
};

export default function FeaturesPage() {
  return (
    <>
      <PageMeta
        title="Features — SpotLoc"
        description="Explore how SpotLoc combines Reel-to-location discovery, flexible manual entry, AI-assisted location intelligence, interactive maps, private saved places, and creator guidance."
        path="/features"
      />

      {/* Minimal White Editorial Header */}
      <section className="bg-white pt-16 pb-14 sm:pt-24 sm:pb-20 border-b border-neutral-200/80">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-spotloc-muted">
            Product Features
          </span>
          <h1 className="mt-4 font-display text-4xl sm:text-[58px] font-medium tracking-[-0.035em] leading-[1.06] text-spotloc-ink max-w-3xl">
            Designed to turn inspiration into real-world visits.
          </h1>
          <p className="mt-6 text-base sm:text-[18px] text-spotloc-muted leading-relaxed max-w-2xl">
            Every workflow inside SpotLoc is built around clarity, human review, and private organization — helping you capture and revisit the places behind the Reels you watch.
          </p>
        </div>
      </section>

      <IconStrip showManifesto={false} />

      {/* Alternating Editorial Deep-Dives */}
      <div className="border-t border-neutral-200/80">
        <FeatureShowcaseBlocks />
      </div>

      {/* Minimal Hairline Capability Index */}
      <section className="bg-white py-20 sm:py-28 border-t border-neutral-200/80">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-14">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-spotloc-muted">
              Complete Capabilities
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-[40px] font-medium tracking-[-0.03em] text-spotloc-ink">
              Everything included in Early Access
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-neutral-200/80">
            {CORE_FEATURES.map((feature, idx) => {
              const Icon = ICON_MAP[feature.iconName] || Sparkles;
              return (
                <Reveal key={feature.id} delay={idx * 0.03}>
                  <article className="py-8 md:pr-10 md:even:pl-10 md:even:pr-0 border-b border-neutral-200/80 md:odd:border-r md:odd:border-neutral-200/80 h-full flex flex-col">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="w-10 h-10 rounded-full bg-[#f5f6f8] border border-neutral-200 flex items-center justify-center text-spotloc-ink">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-[11px] font-medium text-spotloc-muted">
                        {feature.highlight}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-medium text-spotloc-ink">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] text-spotloc-muted leading-relaxed">
                      {feature.fullDesc}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-12">
            <div className="rounded-[24px] bg-[#f8f9fa] border border-neutral-200 p-6 sm:p-8 flex items-start gap-4">
              <ShieldCheck className="w-5 h-5 text-ig-pink shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display text-base font-semibold text-spotloc-ink">
                  Honest Early Access Scope
                </h3>
                <p className="mt-1 text-sm text-spotloc-muted leading-relaxed">
                  SpotLoc Manual Launch Edition focuses on Manual Entry with AI-assisted suggestions and user confirmation before saving. Automatic Reel Extraction is clearly marked as Coming Soon and is not active in this edition.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
