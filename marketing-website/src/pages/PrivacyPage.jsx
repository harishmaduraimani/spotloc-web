import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  KeyRound,
  Lock,
  MapPin,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';

const PRIVACY_SECTIONS = [
  {
    Icon: KeyRound,
    title: 'We Never Request Your Instagram Password',
    body: 'SpotLoc does not ask for your Instagram login credentials, password, or private account tokens. You stay in complete control of what details you manually enter into SpotLoc.',
  },
  {
    Icon: Lock,
    title: 'Your Saved Places Stay Private',
    body: 'Every place you confirm and save is stored privately for your SpotLoc account. Your saved collection is not published to a public feed or shared publicly with other users.',
  },
  {
    Icon: CheckCircle2,
    title: 'You Review Before Anything Is Saved',
    body: 'SpotLoc presents a dedicated Review & Confirm screen separating what you entered from AI-assisted suggestions. Nothing is saved until you explicitly confirm it.',
  },
  {
    Icon: AlertTriangle,
    title: 'AI Suggestions Are Helpful Estimates, Not Guarantees',
    body: 'Location structuring and category suggestions are generated with AI assistance and may occasionally be incomplete or inaccurate. Please verify business details independently before traveling.',
  },
  {
    Icon: MapPin,
    title: 'Map Matches Are Not Business Verifications',
    body: 'Geocoded pins displayed on OpenStreetMap are provided as geographical references based on the clues entered. A map match does not imply official business affiliation or guaranteed live availability.',
  },
  {
    Icon: Database,
    title: 'Respectful Data Handling & Minimal Permissions',
    body: 'SpotLoc stores only the account details and place entries required for your personal map. Optional Android permissions — such as location for Nearby Alerts or overlay permission for the Floating Pin — are requested only when you choose to enable those features.',
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageMeta
        title="Privacy & Trust — SpotLoc"
        description="Read SpotLoc's privacy-first commitments, permitted submission guidelines, AI transparency notes, and respectful data handling practices."
        path="/privacy"
      />

      <section className="bg-white pt-16 pb-14 sm:pt-24 sm:pb-20 border-b border-neutral-200/80">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-spotloc-muted">
            Privacy &amp; Trust
          </span>
          <h1 className="mt-4 font-display text-4xl sm:text-[56px] font-medium tracking-[-0.035em] leading-[1.06] text-spotloc-ink max-w-3xl">
            Built around clarity, consent, and user privacy.
          </h1>
          <p className="mt-6 text-base sm:text-[18px] text-spotloc-muted max-w-2xl leading-relaxed">
            SpotLoc is transparent about how your information is handled, what AI can and cannot guarantee, and what stays private to your account.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRIVACY_SECTIONS.map(({ Icon, title, body }, idx) => (
              <Reveal key={title} delay={idx * 0.04}>
                <article className="h-full rounded-[24px] bg-white border border-neutral-200 p-7 flex flex-col">
                  <span className="w-10 h-10 rounded-full bg-[#f5f6f8] border border-neutral-200 text-spotloc-ink flex items-center justify-center mb-5">
                    <Icon className="w-4 h-4" />
                  </span>
                  <h2 className="font-display text-xl font-medium text-spotloc-ink">
                    {title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-[15.5px] text-spotloc-muted leading-relaxed flex-1">
                    {body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14">
            <div
              id="terms"
              className="scroll-mt-28 rounded-[28px] bg-[#fafafa] border border-neutral-200 p-7 sm:p-10"
            >
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-spotloc-ink">
                Permitted Submissions &amp; Terms of Use
              </h2>
              <div className="mt-5 space-y-4 text-sm sm:text-[15.5px] text-spotloc-muted leading-relaxed">
                <p>
                  When using Manual Entry in SpotLoc, please only submit public business information or Reel details that you are permitted to enter and save for personal discovery.
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Do not enter private residential addresses, personal phone numbers, or sensitive personal data of individuals.</li>
                  <li>Only submit details related to public businesses, venues, shops, cafés, restaurants, or points of interest.</li>
                  <li>Always review suggested coordinates and addresses before visiting a location.</li>
                  <li>SpotLoc is an independent product and is not affiliated with, endorsed by, or sponsored by Instagram or Meta.</li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-neutral-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <p className="text-sm text-spotloc-muted">
                  Have a privacy question or data concern? Reach out via our Contact page.
                </p>
                <Link
                  to="/contact?topic=support"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white bg-spotloc-ink hover:bg-neutral-800 transition-colors"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
