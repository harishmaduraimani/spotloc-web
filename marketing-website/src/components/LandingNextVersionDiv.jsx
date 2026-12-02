import { ArrowRight, Bell, Layers, Share2, Sparkles } from 'lucide-react';
import Reveal from './Reveal';

const UPCOMING_PILLARS = [
  {
    Icon: Share2,
    title: 'One-Tap Share from Instagram',
    desc: 'Tap Share inside Instagram Reels and select "Save to SpotLoc" directly from your Android share sheet — no manual copying needed.',
  },
  {
    Icon: Sparkles,
    title: 'Automatic Reel Extraction & Queue',
    desc: 'Background extraction queue that analyses public Reel clues automatically and notifies you when the place card is ready for review.',
  },
  {
    Icon: Layers,
    title: 'Multi-Branch Intelligence & Collections',
    desc: 'Smarter branch detection for multi-outlet brands plus curated city and weekend trip collections for your private map.',
  },
];

/**
 * DIV 3 — NEXT VERSION
 * Highlights what is being prepared for the next version of SpotLoc with real preview screens.
 */
export default function LandingNextVersionDiv({ onScrollTo, onOpenModal, onZoomImage }) {
  return (
    <section
      id="next-version"
      aria-labelledby="next-version-heading"
      className="bg-white py-20 sm:py-28 border-t border-neutral-200/80 scroll-mt-20"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[34px] bg-[#0a0a10] text-white p-7 sm:p-12 lg:p-16 relative overflow-hidden">
          {/* Instagram-spectrum atmospheric halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full ig-gradient-bg opacity-25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 w-[360px] h-[360px] rounded-full bg-ig-purple/30 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Next Version Narrative */}
            <Reveal className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold uppercase tracking-[0.14em] text-ig-yellow">
                <Sparkles className="w-3.5 h-3.5" />
                03 • Next Version Roadmap
              </span>

              <h2
                id="next-version-heading"
                className="mt-5 font-display text-3xl sm:text-[46px] font-medium tracking-[-0.035em] leading-[1.08]"
              >
                What&apos;s coming in the{' '}
                <span className="ig-gradient-text font-semibold">Next Version.</span>
              </h2>

              <p className="mt-4 text-base text-white/75 leading-relaxed">
                Today&apos;s Early Access edition runs on fast Manual Entry and the Floating Pin Assistant. Next, we are preparing direct Share-to-SpotLoc and Automatic Reel Extraction for a seamless one-tap workflow.
              </p>

              <div className="mt-8 space-y-4">
                {UPCOMING_PILLARS.map(({ Icon, title, desc }) => (
                  <div
                    key={title}
                    className="rounded-2xl bg-white/[0.05] border border-white/10 p-4 flex items-start gap-3.5"
                  >
                    <span className="w-9 h-9 rounded-full ig-gradient-bg text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-[15.5px] font-semibold text-white">
                        {title}
                      </h3>
                      <p className="mt-1 text-sm text-white/70 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenModal('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-spotloc-ink bg-white hover:bg-neutral-100 transition-colors"
                >
                  <Bell className="w-4 h-4 text-ig-pink" />
                  <span>Get Notified at Launch</span>
                </button>
                <button
                  type="button"
                  onClick={() => onScrollTo('pricing')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium text-white bg-white/10 border border-white/20 hover:bg-white/15 transition-colors"
                >
                  <span>View Subscription Plans</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </Reveal>

            {/* Right: Dual Real Preview Frames (Share Sheet + Extract Reel UI) */}
            <Reveal delay={0.1} className="lg:col-span-6 flex items-center justify-center">
              <div className="flex items-center justify-center gap-4 sm:gap-6">
                <button
                  type="button"
                  onClick={() =>
                    onZoomImage({
                      src: '/screenshots/03-instagram-share.png',
                      title: 'Next Version — Share Directly to SpotLoc',
                      description:
                        'Tap Share inside Instagram Reels and pick "Save to SpotLoc" from the native Android share sheet.',
                    })
                  }
                  className="group relative w-[150px] sm:w-[215px] rounded-[30px] bg-[#1b1b24] p-[7px] shadow-2xl border border-white/15 -rotate-3 hover:rotate-0 transition-transform text-left"
                >
                  <div className="rounded-[23px] overflow-hidden aspect-[9/19.5] bg-black">
                    <img
                      src="/screenshots/03-instagram-share.png"
                      alt="Share directly to SpotLoc preview"
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                  <span className="mt-2 block text-center text-[10.5px] font-medium text-white/75 group-hover:text-white">
                    Share → SpotLoc
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onZoomImage({
                      src: '/screenshots/04-extract-reel.png',
                      title: 'Next Version — Reels → SpotLoc Extraction',
                      description:
                        'Automatic Reel extraction with background processing queue and instant Manual Entry fallback.',
                    })
                  }
                  className="group relative w-[150px] sm:w-[215px] rounded-[30px] bg-[#1b1b24] p-[7px] shadow-2xl border border-white/15 rotate-3 translate-y-6 hover:rotate-0 transition-transform text-left"
                >
                  <div className="rounded-[23px] overflow-hidden aspect-[9/19.5] bg-white">
                    <img
                      src="/screenshots/04-extract-reel.png"
                      alt="Extract Reel screen preview"
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                  <span className="mt-2 block text-center text-[10.5px] font-medium text-white/75 group-hover:text-white">
                    Extract &amp; Queue
                  </span>
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
