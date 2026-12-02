import { Link } from 'react-router-dom';
import { AlertCircle, Check } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import Reveal from './Reveal';

export default function PricingSection({ compactHeading = false }) {
  return (
    <section
      aria-labelledby="pricing-heading"
      className="bg-white py-20 sm:py-28 border-b border-neutral-200/80"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-12 sm:mb-16">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-spotloc-muted">
            Pricing &amp; Credits
          </span>
          {compactHeading ? (
            <h2
              id="pricing-heading"
              className="mt-3 font-display text-3xl sm:text-[44px] font-medium tracking-[-0.03em] leading-[1.12] text-spotloc-ink"
            >
              Start free. Built to grow with your discoveries.
            </h2>
          ) : (
            <h1
              id="pricing-heading"
              className="mt-3 font-display text-4xl sm:text-[54px] font-medium tracking-[-0.035em] leading-[1.08] text-spotloc-ink"
            >
              Simple, transparent credit tiers.
            </h1>
          )}
          <div className="mt-6 inline-flex items-start sm:items-center gap-2.5 rounded-2xl bg-[#f8f9fa] border border-neutral-200 px-4 py-3 text-sm text-spotloc-ink">
            <AlertCircle className="w-4 h-4 text-ig-pink shrink-0 mt-0.5 sm:mt-0" />
            <span className="font-medium">
              Subscriptions are coming soon. No payments are currently accepted.
            </span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SITE_CONFIG.pricingPlans.map((plan, idx) => (
            <Reveal key={plan.code} delay={idx * 0.04}>
              <article
                className={`h-full rounded-[24px] bg-white p-7 flex flex-col border transition-colors ${
                  plan.isAvailable
                    ? 'border-spotloc-ink shadow-soft'
                    : 'border-neutral-200 hover:border-neutral-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-5">
                  <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-spotloc-ink">
                    {plan.name}
                  </h3>
                  <span
                    className={`text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full border ${
                      plan.isAvailable
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-[#f8f9fa] text-spotloc-muted border-neutral-200'
                    }`}
                  >
                    {plan.status}
                  </span>
                </div>

                <p className="font-display text-4xl font-medium tracking-[-0.03em] text-spotloc-ink">
                  {plan.price}
                </p>
                <p className="mt-1.5 text-sm font-medium text-spotloc-muted">{plan.creditsLabel}</p>

                <div className="my-6 h-px bg-neutral-200/80" />

                <ul className="space-y-3 text-sm text-spotloc-muted flex-1 mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-spotloc-ink shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {plan.isAvailable ? (
                  <Link
                    to={plan.ctaTo}
                    className="w-full text-center py-2.5 rounded-full text-sm font-medium text-white bg-spotloc-ink hover:bg-neutral-800 transition-colors"
                  >
                    {plan.ctaLabel}
                  </Link>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="w-full py-2.5 rounded-full text-sm font-medium text-spotloc-muted bg-[#f4f5f7] border border-neutral-200 cursor-not-allowed"
                  >
                    {plan.ctaLabel}
                  </button>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
