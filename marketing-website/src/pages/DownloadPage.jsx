import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Clock,
  Download,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import PhoneMockup from '../components/PhoneMockup';
import Reveal from '../components/Reveal';
import { SITE_CONFIG } from '../config/siteConfig';

const BENEFITS = [
  '20 free Reel credits included when you start',
  'Flexible Manual Entry for any Reel details you know',
  'AI-assisted review screen before anything is saved',
  'Private personal map and searchable Saved Places',
  'Optional Android Floating SpotLoc Pin for quick entry while browsing',
  'No Instagram password required and no payments during Early Access',
];

export default function DownloadPage() {
  const playStoreUrl = SITE_CONFIG.urls.playStoreUrl;
  const previewScreen = SITE_CONFIG.appScreens[0];

  return (
    <>
      <PageMeta
        title="Download SpotLoc — Android App Availability"
        description="Take SpotLoc wherever discovery happens. View Android availability information, Early Access edition highlights, and key app benefits."
        path="/download"
      />

      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          {/* Left Copy & Availability */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-7">
              <div className="w-16 h-16 rounded-2xl bg-white p-2 border border-neutral-200 shadow-soft shrink-0">
                <img
                  src={SITE_CONFIG.brand.appIconPath}
                  alt="SpotLoc Android app icon"
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-spotloc-muted">
                  Android Application
                </span>
                <p className="text-sm font-medium text-spotloc-ink mt-0.5">
                  {SITE_CONFIG.brand.editionLabel}
                </p>
              </div>
            </div>

            <h1 className="font-display text-4xl sm:text-[56px] font-medium tracking-[-0.035em] leading-[1.06] text-spotloc-ink">
              Take SpotLoc wherever discovery happens.
            </h1>

            <p className="mt-5 text-base sm:text-[18px] text-spotloc-muted leading-relaxed max-w-2xl">
              Capture cafés, restaurants, boutiques, and local destinations from Instagram Reels and keep them organized on your own private map.
            </p>

            {/* Play Store Link (if genuinely configured) or Honest Availability Notice */}
            <div className="mt-8">
              {playStoreUrl ? (
                <a
                  href={playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-[15px] font-medium text-white bg-spotloc-ink hover:bg-neutral-800 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Get SpotLoc on Google Play</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <div className="rounded-[24px] bg-[#fafafa] border border-neutral-200 p-6 max-w-xl">
                  <div className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-full bg-white border border-neutral-200 text-spotloc-ink flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 text-ig-pink" />
                    </span>
                    <div>
                      <p className="font-display text-lg font-medium text-spotloc-ink">
                        Android availability information coming soon.
                      </p>
                      <p className="mt-1.5 text-sm text-spotloc-muted leading-relaxed">
                        SpotLoc Early Access (Manual Launch Edition) is being prepared for public Android distribution. An official Google Play link will appear here once published.
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2.5">
                        <Link
                          to="/app"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-white bg-spotloc-ink hover:bg-neutral-800 transition-colors"
                        >
                          <span>Explore Interactive Preview</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          to="/contact?topic=general"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-spotloc-ink bg-white border border-neutral-200 hover:border-neutral-300 transition-colors"
                        >
                          <span>Contact for Updates</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Key Benefits */}
            <div className="mt-10">
              <h2 className="font-display text-base font-semibold text-spotloc-ink mb-4">
                Included in Early Access
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BENEFITS.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 rounded-2xl p-3.5 bg-white border border-neutral-200 text-sm text-spotloc-ink"
                  >
                    <Check className="w-4 h-4 text-ig-pink shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 text-xs text-spotloc-muted">
              <ShieldCheck className="w-4 h-4 text-ig-pink shrink-0" />
              <span>
                Review our{' '}
                <Link to="/privacy" className="font-semibold text-spotloc-ink hover:text-ig-pink transition-colors">
                  Privacy &amp; Trust commitments
                </Link>{' '}
                for full details on permissions and data handling.
              </span>
            </div>
          </div>

          {/* Right Android Smartphone Mockup */}
          <Reveal className="lg:col-span-5 flex justify-center">
            <div className="rounded-[34px] bg-[#f7f7f9] border border-neutral-200 px-8 py-10">
              <PhoneMockup screen={previewScreen} size="lg" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
