import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  MapPin,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import FinalCtaSection from '../components/FinalCtaSection';
import Reveal from '../components/Reveal';
import { CREATOR_CHECKLIST, CREATOR_TIPS } from '../data/productData';

export default function CreatorGuidePage() {
  const [checked, setChecked] = useState({});
  const completedCount = Object.values(checked).filter(Boolean).length;

  const toggleItem = (idx) => {
    setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const resetChecklist = () => setChecked({});

  return (
    <>
      <PageMeta
        title="Creator & Influencer Guide — SpotLoc"
        description="Practical tips, caption comparisons, and an interactive pre-publish checklist helping Instagram Reel creators share clear location details."
        path="/creator-guide"
      />

      {/* Minimal White Editorial Hero */}
      <section className="bg-white pt-16 pb-14 sm:pt-24 sm:pb-20 border-b border-neutral-200/80">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-spotloc-muted">
            Creator &amp; Influencer Guide
          </span>
          <h1 className="mt-4 font-display text-4xl sm:text-[58px] font-medium tracking-[-0.035em] leading-[1.06] text-spotloc-ink max-w-3xl">
            Creators make discovery better.
          </h1>
          <p className="mt-6 text-base sm:text-[18px] text-spotloc-muted max-w-2xl leading-relaxed">
            Clear business names, branch information, and location details help your audience turn your Reels into real-world visits.
          </p>
        </div>
      </section>

      {/* 6 Practical Tips — Clean Hairline Editorial Grid */}
      <section className="bg-white py-20 sm:py-28">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <h2 className="font-display text-3xl sm:text-[40px] font-medium tracking-[-0.03em] text-spotloc-ink">
              Six simple habits for clearer Reel locations.
            </h2>
            <p className="mt-3 text-[15.5px] text-spotloc-muted">
              Small details in your video or caption remove guesswork and send more visitors to the cafés, shops, and destinations you share.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CREATOR_TIPS.map((tip, idx) => (
              <Reveal key={tip.number} delay={idx * 0.04}>
                <article className="h-full rounded-[24px] bg-white border border-neutral-200 p-7 flex flex-col hover:border-neutral-300 transition-colors">
                  <span className="w-9 h-9 rounded-full bg-spotloc-ink text-white font-display font-medium text-xs flex items-center justify-center mb-5">
                    {tip.number}
                  </span>
                  <h3 className="font-display text-lg font-medium text-spotloc-ink">
                    {tip.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-spotloc-muted leading-relaxed flex-1">
                    {tip.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-neutral-200/80">
                    <p className="text-[10.5px] font-semibold uppercase tracking-wider text-spotloc-muted mb-1.5">
                      Example
                    </p>
                    <p className="text-sm font-medium text-spotloc-ink bg-[#f8f9fa] px-3.5 py-2.5 rounded-xl border border-neutral-200">
                      {tip.example}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Side-by-Side Caption Comparison */}
      <section className="bg-white py-20 sm:py-24 border-y border-neutral-200/80">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl sm:text-[38px] font-medium tracking-[-0.03em] text-spotloc-ink">
              Compare how a Reel caption helps viewers find a place.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal>
              <div className="h-full rounded-[24px] bg-[#fafafa] border border-neutral-200 p-7 flex flex-col">
                <div className="inline-flex items-center gap-2 text-rose-700 text-xs font-semibold uppercase tracking-wider mb-4">
                  <XCircle className="w-4 h-4" />
                  Hard to Identify
                </div>
                <div className="bg-white rounded-2xl p-5 border border-neutral-200 text-sm text-spotloc-ink leading-relaxed flex-1">
                  <p className="font-medium">
                    “Best cold coffee ever!! Hidden gem near the main market — DM me for location!”
                  </p>
                  <p className="mt-3 text-xs text-spotloc-muted">
                    #coffee #chennai #foodie #reels #hiddenplace
                  </p>
                </div>
                <ul className="mt-5 space-y-2 text-xs text-spotloc-muted">
                  <li>&bull; Missing exact business or shop name</li>
                  <li>&bull; No branch, neighborhood, or PIN code</li>
                  <li>&bull; Viewers cannot look up or save the place cleanly</li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-[24px] bg-white border border-spotloc-ink p-7 flex flex-col">
                <div className="inline-flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-4">
                  <CheckCircle2 className="w-4 h-4" />
                  Clear &amp; Discoverable
                </div>
                <div className="bg-[#f8f9fa] rounded-2xl p-5 border border-neutral-200 text-sm text-spotloc-ink leading-relaxed flex-1">
                  <p className="font-medium">
                    “Tried the iced filter brew at ABC Coffee House!”
                  </p>
                  <div className="mt-3 p-3.5 rounded-xl bg-white border border-neutral-200 text-xs space-y-1">
                    <p className="font-semibold text-spotloc-ink flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-ig-pink" />
                      ABC Coffee House — T. Nagar Branch
                    </p>
                    <p className="text-spotloc-muted">
                      Near Pondy Bazaar, T. Nagar, Chennai, Tamil Nadu, 600017
                    </p>
                  </div>
                </div>
                <ul className="mt-5 space-y-2 text-xs text-spotloc-ink font-medium">
                  <li>&bull; Exact shop name &amp; branch clearly stated</li>
                  <li>&bull; Locality, city, state, PIN code, and landmark included</li>
                  <li>&bull; Ready for viewers to review and save in SpotLoc</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Interactive Pre-Publish Creator Checklist */}
      <section className="bg-white py-20 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-[28px] bg-white border border-neutral-200 p-7 sm:p-10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-spotloc-muted">
                    Interactive Checklist
                  </span>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-medium tracking-[-0.025em] text-spotloc-ink">
                    Before you post your next Reel
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#f4f5f7] border border-neutral-200 text-spotloc-ink text-xs font-semibold">
                    {completedCount} / {CREATOR_CHECKLIST.length} Ready
                  </span>
                  {completedCount > 0 && (
                    <button
                      type="button"
                      onClick={resetChecklist}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white text-xs font-medium text-spotloc-muted hover:text-spotloc-ink border border-neutral-200"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Reset
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-2.5">
                {CREATOR_CHECKLIST.map((item, idx) => {
                  const isChecked = Boolean(checked[idx]);
                  return (
                    <label
                      key={item}
                      className={`flex items-center gap-3.5 p-4 rounded-2xl border cursor-pointer transition-colors ${
                        isChecked
                          ? 'bg-[#fafafa] border-spotloc-ink/40'
                          : 'bg-white border-neutral-200 hover:border-neutral-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleItem(idx)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isChecked
                            ? 'ig-gradient-bg text-white'
                            : 'bg-white border border-neutral-300'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3" />}
                      </span>
                      <span
                        className={`text-sm sm:text-[15px] font-medium ${
                          isChecked ? 'text-spotloc-muted line-through' : 'text-spotloc-ink'
                        }`}
                      >
                        {item}
                      </span>
                    </label>
                  );
                })}
              </div>

              <div className="mt-8 pt-6 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-spotloc-muted">
                  Interested in creator collaborations with SpotLoc?
                </p>
                <Link
                  to="/contact?topic=creator"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white bg-spotloc-ink hover:bg-neutral-800 transition-colors"
                >
                  <span>Creator Partnerships</span>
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
