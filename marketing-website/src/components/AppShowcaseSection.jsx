import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import PhoneMockup from './PhoneMockup';

export default function AppShowcaseSection({ compactHeading = false }) {
  const screens = SITE_CONFIG.appScreens;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % screens.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying, screens.length]);

  const activeScreen = screens[activeIndex];

  const handleSelectScreen = (index) => {
    setActiveIndex(index);
    setIsAutoPlaying(false);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + screens.length) % screens.length);
    setIsAutoPlaying(false);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % screens.length);
    setIsAutoPlaying(false);
  };

  return (
    <section
      aria-labelledby="app-showcase-heading"
      className="bg-white py-20 sm:py-28 border-y border-neutral-200/80"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Minimal Editorial Header */}
        <div className="max-w-2xl mb-14 sm:mb-16">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-spotloc-muted">
            Interactive App Showcase
          </span>
          {compactHeading ? (
            <h2
              id="app-showcase-heading"
              className="mt-3 font-display text-3xl sm:text-[44px] font-medium tracking-[-0.03em] leading-[1.12] text-spotloc-ink"
            >
              Explore all 11 screens of SpotLoc.
            </h2>
          ) : (
            <h1
              id="app-showcase-heading"
              className="mt-3 font-display text-4xl sm:text-[54px] font-medium tracking-[-0.035em] leading-[1.08] text-spotloc-ink"
            >
              Explore every screen of SpotLoc.
            </h1>
          )}
          <p className="mt-4 text-[15.5px] sm:text-[17px] text-spotloc-muted leading-relaxed">
            Select any screen to inspect the complete mobile journey — from Manual Entry and AI-assisted Location Analysis to your private Map and Saved Places.
          </p>
        </div>

        {/* Left: Smartphone Mockup | Right: Screen Details & Minimal Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Phone Frame */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative rounded-[34px] bg-[#f7f7f9] border border-neutral-200 px-8 py-10 w-full flex flex-col items-center">
              <PhoneMockup screen={activeScreen} size="lg" />

              {/* Clean Minimal Controls */}
              <div className="mt-6 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous app screen"
                  className="w-9 h-9 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-spotloc-ink hover:border-neutral-400 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsAutoPlaying((prev) => !prev)}
                  aria-label={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-neutral-200 text-xs font-medium text-spotloc-ink hover:border-neutral-400 transition-colors"
                >
                  {isAutoPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 text-ig-pink" />
                      <span>Auto-Playing</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-ig-pink" />
                      <span>Paused — Resume</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next app screen"
                  className="w-9 h-9 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-spotloc-ink hover:border-neutral-400 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Screen Details + 11 Clickable Selectors */}
          <div className="lg:col-span-7 flex flex-col gap-7">
            <div className="rounded-[24px] bg-white border border-neutral-200 p-7 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-spotloc-ink">
                  <span className="w-2 h-2 rounded-full ig-gradient-bg" />
                  Screen {activeIndex + 1} of {screens.length} — {activeScreen.name}
                </span>
                {activeScreen.isIllustrative && !activeScreen.screenshotSrc && (
                  <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#f4f5f7] text-spotloc-muted border border-neutral-200">
                    Illustrative Concept Preview
                  </span>
                )}
              </div>

              <h3 className="font-display text-2xl sm:text-[30px] font-medium tracking-[-0.025em] text-spotloc-ink">
                {activeScreen.shortTitle}
              </h3>
              <p className="mt-3 text-[15.5px] text-spotloc-muted leading-relaxed">
                {activeScreen.description}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-spotloc-muted mb-3">
                Select a screen
              </p>
              <div
                className="grid grid-cols-2 sm:grid-cols-3 gap-2.5"
                role="tablist"
                aria-label="SpotLoc app screens"
              >
                {screens.map((screen, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={screen.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectScreen(index)}
                      className={`text-left px-3.5 py-3 rounded-2xl border transition-all flex items-center gap-2.5 ${
                        isActive
                          ? 'bg-spotloc-ink text-white border-spotloc-ink'
                          : 'bg-white text-spotloc-ink border-neutral-200 hover:border-neutral-400 hover:bg-[#fafafa]'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full text-[11px] font-semibold flex items-center justify-center shrink-0 ${
                          isActive
                            ? 'ig-gradient-bg text-white'
                            : 'bg-[#f4f5f7] text-spotloc-muted'
                        }`}
                      >
                        {index + 1}
                      </span>
                      <span className="text-[13.5px] font-medium truncate">
                        {screen.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
