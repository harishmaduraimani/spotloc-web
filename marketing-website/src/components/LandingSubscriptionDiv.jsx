import { AlertCircle, Check, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import Reveal from './Reveal';

/**
 * DIV 4 — SUBSCRIPTION
 * Gemini-clean white cards with subtle Instagram gradient highlight on the active FREE tier.
 * Every button works (Start Free -> Download Modal; Coming Soon -> Honest Coming Soon Notice Modal; zero payment gateways).
 */
export default function LandingSubscriptionDiv({ onOpenModal, onSelectComingSoonPlan }) {
  return (
    <section
      id="pricing"
      aria-labelledby="subscription-heading"
      className="bg-white py-20 sm:py-28 border-t border-neutral-200/80 scroll-mt-20"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ig-purple">
            <span className="w-2 h-2 rounded-full ig-gradient-bg" />
            04 • Subscription
          </span>
          <h2
            id="subscription-heading"
            className="mt-3 font-display text-3xl sm:text-[48px] font-medium tracking-[-0.035em] leading-[1.08] text-spotloc-ink"
          >
            Start free today. Transparent plans for tomorrow.
          </h2>
          <div className="mt-6 inline-flex items-start sm:items-center gap-2.5 rounded-2xl bg-[#fafafa] border border-neutral-200 px-4 py-3 text-sm text-spotloc-ink">
            <AlertCircle className="w-4 h-4 text-ig-pink shrink-0 mt-0.5 sm:mt-0" />
            <span className="font-medium">
              Subscriptions are coming soon. No payments are currently accepted through SpotLoc.
            </span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SITE_CONFIG.pricingPlans.map((plan, idx) => (
            <Reveal key={plan.code} delay={idx * 0.04}>
              <article
                className={`h-full rounded-[26px] p-[1.5px] transition-transform duration-200 hover:-translate-y-1 ${
                  plan.isAvailable ? 'ig-gradient-bg shadow-[0_14px_38px_rgba(225,48,108,0.14)]' : 'bg-neutral-200'
                }`}
              >
                <div className="h-full rounded-[24.5px] bg-white p-7 flex flex-col">
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <h3 className="text-xs font-bold tracking-[0.12em] uppercase text-spotloc-ink">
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

                  <div className="flex items-baseline gap-2">
                    <p className="font-display text-4xl font-semibold tracking-[-0.03em] text-spotloc-ink">
                      {plan.price}
                    </p>
                    <span className="text-xs font-medium text-spotloc-muted">{plan.period}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold ig-gradient-text">
                    {plan.creditsLabel}
                  </p>

                  <div className="my-6 h-px bg-neutral-200/80" />

                  <ul className="space-y-3 text-sm text-spotloc-muted flex-1 mb-8">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-ig-pink shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.isAvailable ? (
                    <button
                      type="button"
                      onClick={() => onOpenModal('download')}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full text-sm font-medium text-white bg-spotloc-ink hover:bg-neutral-800 transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-ig-yellow" />
                      <span>{plan.ctaLabel}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectComingSoonPlan(plan)}
                      className="w-full py-3 rounded-full text-sm font-medium text-spotloc-ink bg-[#f4f5f7] border border-neutral-200 hover:bg-neutral-100 hover:border-neutral-300 transition-colors"
                    >
                      {plan.ctaLabel}
                    </button>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
