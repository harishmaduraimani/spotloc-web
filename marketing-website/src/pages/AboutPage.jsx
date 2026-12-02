import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import FinalCtaSection from '../components/FinalCtaSection';
import Reveal from '../components/Reveal';

const ABOUT_SECTIONS = [
  {
    label: '01 • Why SpotLoc Exists',
    heading: 'Bridging video inspiration and real-world places.',
    body: 'Every day, people watch Instagram Reels featuring memorable cafés, independent eateries, local boutiques, and hidden destinations — only to forget where those places actually are the next time they go out.',
  },
  {
    label: '02 • The Problem It Solves',
    heading: 'Ending the cycle of forgotten bookmarks.',
    body: 'Social media bookmark folders are chronological, unsearchable by neighborhood, and disconnected from maps. SpotLoc turns unstructured Reel clues into clean, confirmed places you can revisit spatially.',
  },
  {
    label: '03 • Our Approach to Location Discovery',
    heading: 'AI assistance, always verified by you.',
    body: 'SpotLoc uses AI-assisted location intelligence to organize business names, branches, and address clues into clear suggestions — while separating what you entered from AI suggestions and requiring your review before anything is saved.',
  },
  {
    label: '04 • Privacy-First Philosophy',
    heading: 'Private collections, zero password requests.',
    body: 'Your saved places remain private to your SpotLoc account. We never ask for your Instagram password or private account credentials, and optional Android permissions are requested only when you choose to enable those features.',
  },
  {
    label: '05 • Our Vision',
    heading: 'Simpler, calmer place exploration.',
    body: 'We aim to make real-world discovery effortless for explorers and rewarding for local businesses and creators — built with clarity, restraint, and honest product communication.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title="About SpotLoc — Making Every Discovery Easier to Find"
        description="Learn why SpotLoc exists, the problem it solves, its human-reviewed approach to location discovery, and its privacy-first product philosophy."
        path="/about"
      />

      {/* Oversized Editorial Hero */}
      <section className="bg-white pt-16 pb-16 sm:pt-24 sm:pb-24 border-b border-neutral-200/80">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-spotloc-muted">
            About SpotLoc
          </span>
          <h1 className="mt-4 font-display text-4xl sm:text-[62px] font-medium tracking-[-0.038em] leading-[1.04] text-spotloc-ink max-w-4xl">
            Making every discovery easier to find.
          </h1>
          <p className="mt-7 text-lg sm:text-[20px] text-spotloc-muted leading-relaxed max-w-2xl">
            SpotLoc is a focused location-discovery product built to turn fleeting Instagram Reel inspiration into an organized, private map of real destinations worth visiting.
          </p>
        </div>
      </section>

      {/* Spacious Editorial Narrative Rows */}
      <section className="bg-white py-12 sm:py-20">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-neutral-200/80">
          {ABOUT_SECTIONS.map((item, idx) => (
            <Reveal key={item.label} delay={idx * 0.04}>
              <div className="py-12 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start">
                <div className="md:col-span-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-spotloc-muted">
                    {item.label}
                  </span>
                </div>
                <div className="md:col-span-8">
                  <h2 className="font-display text-2xl sm:text-[32px] font-medium tracking-[-0.025em] leading-[1.18] text-spotloc-ink">
                    {item.heading}
                  </h2>
                  <p className="mt-4 text-base sm:text-[17px] text-spotloc-muted leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/app"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-white bg-spotloc-ink hover:bg-neutral-800 transition-colors"
            >
              <span>Explore App</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/privacy"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-spotloc-ink bg-[#f4f5f7] border border-neutral-200 hover:bg-neutral-100 transition-colors"
            >
              <span>Privacy &amp; Trust</span>
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
