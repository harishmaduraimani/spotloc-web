import { AnimatePresence, motion } from 'framer-motion';
import { Battery, Signal, Wifi } from 'lucide-react';
import AppScreenPreview from './AppScreenPreviews';

/**
 * Realistic modern Android smartphone frame.
 * Supports either a real device screenshot (`screenshotSrc`) or a clearly-labeled
 * illustrative SpotLoc app preview (`screenId`).
 */
export default function PhoneMockup({
  screen,
  size = 'md',
  showIllustrativeLabel = true,
  className = '',
}) {
  const sizeClasses = {
    sm: 'w-[228px] h-[452px] rounded-[34px] p-[8px]',
    md: 'w-[276px] sm:w-[292px] h-[560px] sm:h-[590px] rounded-[42px] p-[10px]',
    lg: 'w-[288px] sm:w-[310px] h-[584px] sm:h-[626px] rounded-[46px] p-[11px]',
  };

  const innerRadius = {
    sm: 'rounded-[26px]',
    md: 'rounded-[32px]',
    lg: 'rounded-[36px]',
  };

  const screenId = screen?.id || 'home';
  const hasRealScreenshot = Boolean(screen?.screenshotSrc);

  return (
    <div className={`relative select-none ${className}`}>
      {/* Hardware shell */}
      <div
        className={`relative mx-auto bg-[#1e1726] shadow-phone border border-[#3a2e47]/60 ${sizeClasses[size]}`}
      >
        {/* Subtle side buttons */}
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -right-[3px] top-[108px] w-[3px] h-11 rounded-r bg-[#2f253a]"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -right-[3px] top-[166px] w-[3px] h-16 rounded-r bg-[#2f253a]"
        />

        {/* Display bezel */}
        <div
          className={`relative w-full h-full bg-spotloc-bg overflow-hidden flex flex-col ${innerRadius[size]}`}
        >
          {/* Android status bar + center camera punch-hole */}
          <div className="relative z-10 px-4 pt-2 pb-1.5 bg-spotloc-bg flex items-center justify-between text-[10px] font-bold text-spotloc-ink">
            <span>9:41</span>
            <span
              aria-hidden="true"
              className="w-3 h-3 rounded-full bg-[#1e1726] ring-2 ring-spotloc-ink/10"
            />
            <div className="flex items-center gap-1 text-spotloc-ink/80">
              <Signal className="w-3 h-3" />
              <Wifi className="w-3 h-3" />
              <Battery className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Screen viewport */}
          <div className="relative flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={screenId}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full"
              >
                {hasRealScreenshot ? (
                  <img
                    src={screen.screenshotSrc}
                    alt={`${screen.name} screen in SpotLoc app`}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                ) : (
                  <AppScreenPreview screenId={screenId} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Android gesture bar */}
          <div className="bg-white py-1.5 flex items-center justify-center">
            <span className="w-20 h-1 rounded-full bg-spotloc-ink/20" />
          </div>
        </div>
      </div>

      {/* Honest illustrative label */}
      {showIllustrativeLabel && !hasRealScreenshot && (
        <p className="mt-3 text-center text-[11px] font-semibold text-spotloc-muted">
          Illustrative App Preview — {screen?.name || 'SpotLoc'}
        </p>
      )}
    </div>
  );
}
