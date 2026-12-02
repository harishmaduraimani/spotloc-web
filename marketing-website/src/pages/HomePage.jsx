import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import HeroSection from '../components/HeroSection';
import CinematicDemo from '../components/CinematicDemo';
import IconStrip from '../components/IconStrip';
import AppShowcaseSection from '../components/AppShowcaseSection';
import FeatureShowcaseBlocks from '../components/FeatureShowcaseBlocks';
import DualAudienceSection from '../components/DualAudienceSection';
import PricingSection from '../components/PricingSection';
import JournalSection from '../components/JournalSection';
import FinalCtaSection from '../components/FinalCtaSection';
import Reveal from '../components/Reveal';

export default function HomePage() {
  return (
    <>
      <PageMeta
        title="SpotLoc — Turn Reels into real-world discoveries"
        description="Discover interesting businesses and destinations, organize their locations, and save the places you want to explore with SpotLoc."
        path="/"
      />

      {/* 1. Full-Screen Editorial Hero with Radial Instagram Particles */}
      <HeroSection />

      {/* 2. Large Rounded Black Cinematic Product Demonstration */}
      <CinematicDemo />

      {/* 3. Subtle Horizontal Product Icon Strip + Editorial Statement */}
      <IconStrip showManifesto />

      {/* 4. Interactive 11-Screen Smartphone App Showcase */}
      <AppShowcaseSection compactHeading />

      {/* 5. Alternating Editorial Product Feature Sections (A–E) */}
      <FeatureShowcaseBlocks />

      {/* 6. Two-Column Discovery Section (FOR EXPLORERS / FOR CREATORS) */}
      <DualAudienceSection />

      {/* 7. Clean Minimal Pricing Section */}
      <PricingSection compactHeading />

      {/* 8. Latest from SpotLoc — Editorial Journal */}
      <JournalSection limit={5} showViewAll />

      {/* 9. Concise Editorial About Section */}
      <section
        aria-labelledby="home-about-heading"
        className="bg-white border-t border-neutral-200/80 py-20 sm:py-28"
      >
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-spotloc-muted">
              About SpotLoc
            </span>
            <h2
              id="home-about-heading"
              className="mt-4 font-display text-3xl sm:text-[48px] font-medium tracking-[-0.035em] leading-[1.1] text-spotloc-ink max-w-3xl"
            >
              Making every discovery easier to find.
            </h2>
            <p className="mt-6 text-base sm:text-[18px] text-spotloc-muted leading-relaxed max-w-2xl">
              Great cafés, local eateries, independent shops, and destinations appear in Instagram Reels every day — yet most are forgotten the moment you scroll past. SpotLoc exists to bridge that gap with human-reviewed location intelligence and a private personal map you actually use.
            </p>
            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[14px] font-medium text-spotloc-ink bg-[#f4f5f7] border border-neutral-200 hover:bg-neutral-100 hover:border-neutral-300 transition-colors"
              >
                <span>Read Our Mission &amp; Philosophy</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. Dark Rounded Final Call to Action with Instagram Particles */}
      <FinalCtaSection />
    </>
  );
}
