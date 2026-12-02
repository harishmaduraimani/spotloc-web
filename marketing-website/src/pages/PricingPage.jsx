import { ShieldCheck } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import PricingSection from '../components/PricingSection';
import FinalCtaSection from '../components/FinalCtaSection';
import Reveal from '../components/Reveal';

const PRICING_FAQS = [
  {
    q: 'Are any paid plans available to purchase right now?',
    a: 'No. Subscriptions are coming soon. No payments are currently accepted, and there is no checkout or billing gateway active in the Manual Launch Edition.',
  },
  {
    q: 'What is included with the FREE plan?',
    a: 'The FREE plan includes 20 free credits, Manual Entry, AI-assisted location analysis, private saved places, and all supported Early Access discovery features.',
  },
  {
    q: 'Are Starter, Pro, and Premium tiers final?',
    a: 'They are shown for informational transparency as proposed future credit tiers. Paid plans will only open once officially announced.',
  },
];

export default function PricingPage() {
  return (
    <>
      <PageMeta
        title="Pricing — SpotLoc"
        description="Start free with 20 Reel credits on SpotLoc. View informational proposed credit tiers — subscriptions are coming soon and no payments are currently accepted."
        path="/pricing"
      />

      <PricingSection compactHeading={false} />

      <section className="bg-white py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-spotloc-ink mb-8">
              Pricing &amp; Credits FAQ
            </h2>
            <div className="divide-y divide-neutral-200 border-y border-neutral-200">
              {PRICING_FAQS.map((item) => (
                <div key={item.q} className="py-6">
                  <h3 className="font-display text-base sm:text-lg font-medium text-spotloc-ink">
                    {item.q}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-spotloc-muted leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs text-spotloc-muted">
              <ShieldCheck className="w-4 h-4 text-ig-pink shrink-0" />
              <span>No credit card, UPI, or payment information is collected anywhere on SpotLoc.</span>
            </div>
          </Reveal>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
