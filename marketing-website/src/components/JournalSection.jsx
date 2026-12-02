import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, Compass, Film, MapPin, Sparkles, X } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/productData';
import Reveal from './Reveal';

function ArticleArtwork({ theme, kicker }) {
  if (theme === 'dark-spectrum') {
    return (
      <div className="relative h-48 sm:h-52 bg-[#0b0b10] p-6 flex flex-col justify-between overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-8 -bottom-10 w-44 h-44 rounded-full ig-gradient-bg opacity-45 blur-2xl"
        />
        <span className="relative z-10 inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/75">
          <Film className="w-3.5 h-3.5 text-ig-pink" />
          {kicker}
        </span>
        <div className="relative z-10 flex items-center gap-2">
          <span className="w-9 h-9 rounded-xl ig-gradient-bg text-white flex items-center justify-center shadow-lg">
            <MapPin className="w-4 h-4" />
          </span>
          <div className="text-left">
            <p className="text-xs font-semibold text-white">Reel → Location</p>
            <p className="text-[10px] text-white/60">Clear business discovery</p>
          </div>
        </div>
      </div>
    );
  }

  if (theme === 'dark-ring') {
    return (
      <div className="relative h-48 sm:h-52 bg-[#090910] p-6 flex flex-col justify-between overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="w-32 h-32 rounded-full border-[14px] border-ig-orange/35 blur-md" />
        </div>
        <span className="relative z-10 inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/75">
          <Compass className="w-3.5 h-3.5 text-ig-yellow" />
          {kicker}
        </span>
        <p className="relative z-10 font-display text-lg font-medium text-white tracking-tight">
          Branch • Locality • PIN
        </p>
      </div>
    );
  }

  if (theme === 'vibrant-warm') {
    return (
      <div className="relative h-48 sm:h-52 bg-gradient-to-br from-[#833AB4] via-[#E1306C] to-[#FCAF45] p-6 flex flex-col justify-between overflow-hidden text-white">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/90">
          <Sparkles className="w-3.5 h-3.5" />
          {kicker}
        </span>
        <p className="font-display text-xl font-medium leading-tight tracking-tight">
          From saved feed to real destination
        </p>
      </div>
    );
  }

  if (theme === 'minimal-violet') {
    return (
      <div className="relative h-48 sm:h-52 bg-[#111118] p-6 flex flex-col justify-between overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="absolute -left-6 -bottom-6 w-40 h-40 rounded-full bg-ig-purple/45 blur-2xl"
        />
        <span className="relative z-10 inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/75">
          <BookOpen className="w-3.5 h-3.5 text-ig-magenta" />
          {kicker}
        </span>
        <div className="relative z-10 flex gap-1.5">
          {['Cafés', 'Food', 'Shops'].map((chip) => (
            <span
              key={chip}
              className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10.5px] font-medium"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-48 sm:h-52 bg-gradient-to-tr from-[#111114] via-[#4a1855] to-[#E1306C] p-6 flex flex-col justify-between overflow-hidden text-white">
      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white/85">
        <MapPin className="w-3.5 h-3.5 text-ig-yellow" />
        {kicker}
      </span>
      <p className="font-display text-lg font-medium leading-snug">
        6-point creator location checklist
      </p>
    </div>
  );
}

export default function JournalSection({ limit = 5, showViewAll = true }) {
  const [selectedArticle, setSelectedArticle] = useState(null);
  const articles = JOURNAL_ARTICLES.slice(0, limit);

  return (
    <section
      aria-labelledby="journal-heading"
      className="bg-white py-20 sm:py-28"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row matching Antigravity "Latest Blogs" + "View blog" pill */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <h2
              id="journal-heading"
              className="font-display text-3xl sm:text-[42px] font-medium tracking-[-0.03em] text-spotloc-ink"
            >
              Latest from SpotLoc
            </h2>
            <p className="mt-2 text-sm text-spotloc-muted">
              Editorial guides and clearly labelled sample article drafts on Reel-to-place discovery.
            </p>
          </div>
          {showViewAll && (
            <Link
              to="/journal"
              className="self-start sm:self-auto inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[13.5px] font-medium text-spotloc-ink bg-[#f4f5f7] border border-neutral-200 hover:bg-neutral-100 hover:border-neutral-300 transition-colors shrink-0"
            >
              <span>View All Articles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </Reveal>

        {/* Responsive editorial cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {articles.map((article, idx) => (
            <Reveal key={article.slug} delay={idx * 0.04}>
              <article className="h-full rounded-[22px] bg-white border border-neutral-200 overflow-hidden flex flex-col hover:border-neutral-300 hover:shadow-card transition-all group">
                <ArticleArtwork theme={article.theme} kicker={article.kicker} />
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2 text-[10.5px] font-semibold text-spotloc-muted mb-2.5">
                    <span className="px-2 py-0.5 rounded-full bg-[#f4f5f7] text-spotloc-ink">
                      {article.statusLabel}
                    </span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-display text-[16px] font-semibold text-spotloc-ink leading-snug group-hover:text-ig-pink transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-xs text-spotloc-muted leading-relaxed flex-1">
                    {article.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-spotloc-ink hover:text-ig-pink transition-colors self-start"
                  >
                    <span>Read draft</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Editorial Draft Reader Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedArticle(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="article-modal-title"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[28px] max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-neutral-200 p-7 sm:p-9"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#f4f5f7] text-xs font-semibold text-spotloc-ink">
                    {selectedArticle.statusLabel}
                  </span>
                  <span className="text-xs font-medium text-spotloc-muted">
                    {selectedArticle.category} &bull; {selectedArticle.readTime}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  aria-label="Close article"
                  className="w-9 h-9 rounded-full bg-[#f4f5f7] text-spotloc-ink flex items-center justify-center hover:bg-neutral-200 transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h3
                id="article-modal-title"
                className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-spotloc-ink leading-tight"
              >
                {selectedArticle.title}
              </h3>

              <div className="mt-6 space-y-4 text-[15.5px] text-spotloc-muted leading-relaxed">
                {selectedArticle.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
