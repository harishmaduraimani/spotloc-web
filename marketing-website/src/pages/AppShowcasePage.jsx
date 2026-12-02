import { Link } from 'react-router-dom';
import { ArrowRight, Download, ShieldCheck } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import AppShowcaseSection from '../components/AppShowcaseSection';
import FinalCtaSection from '../components/FinalCtaSection';
import Reveal from '../components/Reveal';
import { SITE_CONFIG } from '../config/siteConfig';

export default function AppShowcasePage() {
  return (
    <>
      <PageMeta
        title="Explore App — SpotLoc"
        description="Interactively explore all 11 screens of the SpotLoc mobile app including Home, Add a Reel, Manual Entry, Location Analysis, Map, Saved Places, Place Details, Nearby Alerts, Profile, Subscription, and Creator Guidance."
        path="/app"
      />

      <AppShowcaseSection compactHeading={false} />

      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-[28px] bg-[#f8f9fa] border border-neutral-200 p-7 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-8">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-spotloc-muted">
                  {SITE_CONFIG.brand.editionLabel}
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-spotloc-ink">
                  Built for clarity on Android smartphones.
                </h2>
                <p className="mt-3 text-sm sm:text-[15.5px] text-spotloc-muted leading-relaxed">
                  The interactive previews above illustrate the workflows inside SpotLoc Early Access — clean interfaces, user review before saving, and transparent Coming Soon indicators where future updates are still in preparation.
                </p>
                <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-spotloc-muted">
                  <ShieldCheck className="w-4 h-4 text-ig-pink shrink-0" />
                  <span>All saved places stay private to your own account.</span>
                </div>
              </div>
              <div className="md:col-span-4 flex flex-col gap-2.5">
                <Link
                  to="/download"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-medium text-white bg-spotloc-ink hover:bg-neutral-800 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Info</span>
                </Link>
                <Link
                  to="/creator-guide"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-medium text-spotloc-ink bg-white border border-neutral-200 hover:border-neutral-300 transition-colors"
                >
                  <span>Creator Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
