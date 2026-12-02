import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MoveHorizontal,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import ParticleField from './ParticleField';
import Reveal from './Reveal';

/**
 * DIV 5 — 3D HORIZONTAL SCROLLING OF REAL APP INTERFACE
 * True CSS 3D coverflow carousel showcasing all 9 genuine Android screenshots.
 * Supports drag/swipe, arrow buttons, clickable side cards, clickable pill rail, Play/Pause, and fullscreen zoom.
 */
export default function LandingShowcase3DDiv({ onZoomImage }) {
  const screens = SITE_CONFIG.appScreenshots;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const dragStartX = useRef(null);

  useEffect(() => {
    if (!isAutoPlaying) return undefined;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % screens.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [isAutoPlaying, screens.length]);

  const goPrev = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev - 1 + screens.length) % screens.length);
  };

  const goNext = () => {
    setIsAutoPlaying(false);
    setActiveIndex((prev) => (prev + 1) % screens.length);
  };

  const selectIndex = (idx) => {
    setIsAutoPlaying(false);
    setActiveIndex(idx);
  };

  // Pointer drag / touch swipe horizontally on the 3D stage
  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) > 42) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  // Compute shortest circular signed distance so coverflow wraps seamlessly
  const getSignedOffset = (idx) => {
    const total = screens.length;
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const activeScreen = screens[activeIndex];

  return (
    <section
      id="showcase"
      aria-labelledby="showcase-3d-heading"
      className="bg-white py-20 sm:py-28 border-t border-neutral-200/80 scroll-mt-20"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-ig-orange">
              <span className="w-2 h-2 rounded-full ig-gradient-bg" />
              05 • 3D App Interface
            </span>
            <h2
              id="showcase-3d-heading"
              className="mt-3 font-display text-3xl sm:text-[48px] font-medium tracking-[-0.035em] leading-[1.08] text-spotloc-ink"
            >
              Experience the real SpotLoc app in 3D.
            </h2>
            <p className="mt-3 text-base text-spotloc-muted">
              Swipe, drag, or click any screen to glide horizontally through all 9 genuine Android captures.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-medium text-spotloc-muted bg-[#f6f7f9] border border-neutral-200 px-3.5 py-2 rounded-full self-start md:self-auto">
            <MoveHorizontal className="w-4 h-4 text-ig-pink" />
            <span>Drag horizontally or click arrows</span>
          </div>
        </Reveal>

        {/* Dark Gemini-Obsidian 3D Stage lit by Instagram Spectrum */}
        <div className="relative rounded-[34px] bg-[#090910] border border-neutral-900 overflow-hidden px-4 sm:px-8 pt-10 pb-8 sm:pt-14 sm:pb-10 shadow-[0_30px_90px_rgba(17,17,20,0.2)]">
          <ParticleField variant="dark" className="opacity-55" />

          {/* Luminous Instagram Aura behind the centered 3D smartphone */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] sm:w-[460px] sm:h-[460px] rounded-full ig-gradient-bg opacity-25 blur-3xl"
          />

          {/* 3D Perspective Coverflow Track */}
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className="relative z-10 h-[470px] sm:h-[540px] w-full flex items-center justify-center perspective-3d cursor-grab active:cursor-grabbing select-none"
          >
            {screens.map((screen, idx) => {
              const offset = getSignedOffset(idx);
              const absOffset = Math.abs(offset);
              const isVisible = absOffset <= 2;
              const isCenter = offset === 0;

              // Responsive 3D coverflow geometry
              const translateX = offset * 215;
              const translateZ = -absOffset * 135;
              const rotateY = -offset * 28;
              const scale = isCenter ? 1 : absOffset === 1 ? 0.85 : 0.7;
              const opacity = !isVisible ? 0 : isCenter ? 1 : absOffset === 1 ? 0.76 : 0.42;

              return (
                <motion.button
                  key={screen.id}
                  type="button"
                  aria-label={`Select ${screen.name} screen`}
                  onClick={() => {
                    if (isCenter) {
                      onZoomImage({
                        src: screen.src,
                        title: screen.title,
                        description: screen.description,
                      });
                    } else {
                      selectIndex(idx);
                    }
                  }}
                  animate={{
                    x: translateX,
                    z: translateZ,
                    rotateY,
                    scale,
                    opacity,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 210,
                    damping: 26,
                  }}
                  style={{
                    zIndex: 30 - absOffset * 5,
                    pointerEvents: isVisible ? 'auto' : 'none',
                  }}
                  className="absolute w-[224px] sm:w-[258px] focus:outline-none group"
                >
                  {/* Realistic Phone Frame */}
                  <div
                    className={`rounded-[38px] p-[9px] transition-shadow duration-300 ${
                      isCenter
                        ? 'bg-[#1a1a22] ring-2 ring-white/25 shadow-[0_26px_70px_rgba(225,48,108,0.28)]'
                        : 'bg-[#15151d] ring-1 ring-white/10 shadow-2xl'
                    }`}
                  >
                    <div className="relative rounded-[29px] overflow-hidden aspect-[9/19.5] bg-black">
                      <img
                        src={screen.src}
                        alt={`${screen.name} — ${screen.title}`}
                        draggable={false}
                        className="w-full h-full object-cover object-top"
                      />
                      {isCenter && (
                        <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-black/65 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Maximize2 className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>
                  </div>
                </motion.button>
              );
            })}

            {/* Left / Right 3D Navigation Buttons */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous 3D app screen"
              className="absolute left-1 sm:left-4 z-40 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 backdrop-blur-md text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next 3D app screen"
              className="absolute right-1 sm:right-4 z-40 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 backdrop-blur-md text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Active Screen Caption & Controls */}
          <div className="relative z-20 mt-4 max-w-2xl mx-auto text-center text-white">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-white/90 mb-3">
              <Sparkles className="w-3 h-3 text-ig-yellow" />
              <span>
                {activeIndex + 1} / {screens.length} &bull; {activeScreen.category} &bull; {activeScreen.badge}
              </span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-medium tracking-tight">
              {activeScreen.title}
            </h3>
            <p className="mt-2 text-sm text-white/70 leading-relaxed">
              {activeScreen.description}
            </p>

            {/* Playback + Fullscreen Zoom Buttons */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-medium text-white transition-colors"
              >
                {isAutoPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-ig-yellow" />
                    <span>Auto-Scroll On</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-ig-yellow" />
                    <span>Paused — Resume</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() =>
                  onZoomImage({
                    src: activeScreen.src,
                    title: activeScreen.title,
                    description: activeScreen.description,
                  })
                }
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-spotloc-ink hover:bg-neutral-100 text-xs font-medium transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5 text-ig-pink" />
                <span>Inspect Fullscreen</span>
              </button>
            </div>
          </div>

          {/* Horizontal Scrollable Pill Selector Strip */}
          <div
            role="tablist"
            aria-label="3D App interface screens"
            className="relative z-20 mt-7 flex items-center lg:justify-center gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {screens.map((screen, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={screen.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => selectIndex(idx)}
                  className={`px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all shrink-0 ${
                    isSelected
                      ? 'ig-gradient-bg text-white shadow-md'
                      : 'bg-white/10 text-white/75 hover:bg-white/20 hover:text-white border border-white/10'
                  }`}
                >
                  {idx + 1}. {screen.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
