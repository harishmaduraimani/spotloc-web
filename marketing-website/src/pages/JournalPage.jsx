import PageMeta from '../components/PageMeta';
import JournalSection from '../components/JournalSection';
import FinalCtaSection from '../components/FinalCtaSection';

export default function JournalPage() {
  return (
    <>
      <PageMeta
        title="Journal — Latest from SpotLoc"
        description="Read editorial guides and clearly labelled sample article drafts on helping people find local businesses through Instagram Reels and organizing real-world discoveries."
        path="/journal"
      />

      <section className="bg-white pt-16 pb-6 sm:pt-24 sm:pb-8 border-b border-neutral-200/80">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-spotloc-muted">
            SpotLoc Journal
          </span>
          <h1 className="mt-4 font-display text-4xl sm:text-[56px] font-medium tracking-[-0.035em] leading-[1.06] text-spotloc-ink max-w-3xl">
            Ideas on clearer local discovery.
          </h1>
          <p className="mt-5 text-base sm:text-[18px] text-spotloc-muted max-w-2xl leading-relaxed">
            Practical guides for explorers, creators, and neighborhood businesses. Each article below is clearly labelled as a sample editorial draft until official blog publishing launches.
          </p>
        </div>
      </section>

      <JournalSection limit={5} showViewAll={false} />

      <FinalCtaSection />
    </>
  );
}
