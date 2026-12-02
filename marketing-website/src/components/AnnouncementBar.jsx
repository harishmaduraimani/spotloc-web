import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, X } from 'lucide-react';

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="region"
      aria-label="Product announcement"
      className="bg-[#f8f9fa] border-b border-neutral-200/80"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3">
        <div className="flex-1 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[12.5px] sm:text-[13px] text-spotloc-ink">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-spotloc-ink text-white text-[10px] font-bold tracking-wider uppercase">
            <Sparkles className="w-2.5 h-2.5 text-ig-yellow" />
            NEW
          </span>
          <span className="text-spotloc-ink font-medium">
            Discover the places behind your favourite Reels.
          </span>
          <span className="hidden sm:inline text-neutral-300" aria-hidden="true">
            |
          </span>
          <Link
            to="/app"
            className="inline-flex items-center gap-1 font-semibold text-spotloc-ink hover:text-ig-pink transition-colors"
          >
            <span>Explore SpotLoc</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="p-1 rounded-full text-spotloc-muted hover:text-spotloc-ink hover:bg-neutral-200/60 transition-colors shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
