import { Link, Navigate, useParams } from 'react-router-dom';
import { chapterBySlug, neighboursOf, readingMinutes, CHAPTERS } from '@/content/guide';
import type { Block } from '@/content/guide/types';
import { GuideBlock } from '@/components/GuideBlocks';
import { CategoryIcon } from '@/components/CategoryIcon';
import { AdSlot, PartnerCard } from '@/components/AdSlot';
import { useSeo, useJsonLd } from '@/lib/seo';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

/** Split the body so an ad can sit after the second section without disrupting flow. */
function splitForAd(blocks: Block[]): [Block[], Block[]] {
  const headingIndexes = blocks
    .map((block, index) => (block.type === 'h2' ? index : -1))
    .filter((index) => index >= 0);

  if (headingIndexes.length < 3) {
    return [blocks, []];
  }
  const cut = headingIndexes[2];
  return [blocks.slice(0, cut), blocks.slice(cut)];
}

export default function GuideChapter() {
  const { slug } = useParams();
  const chapter = chapterBySlug(slug);

  const faq = chapter?.blocks.find((block) => block.type === 'faq');

  useSeo({
    title: chapter ? `${chapter.title} — living in Brussels` : 'Living in Brussels',
    description: chapter?.summary ?? 'A practical guide to how Brussels works.',
    path: chapter ? `/guide/${chapter.slug}` : '/guide',
  });

  useJsonLd(
    `guide-jsonld-${slug ?? 'none'}`,
    chapter
      ? {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: chapter.title,
          description: chapter.summary,
          dateModified: chapter.reviewed,
          author: { '@type': 'Organization', name: 'The EU Quarter' },
          publisher: { '@type': 'Organization', name: 'The EU Quarter' },
          mainEntityOfPage: `https://euquarter.eu/guide/${chapter.slug}`,
          ...(faq && faq.type === 'faq'
            ? {
                mainEntity: faq.items.map((item) => ({
                  '@type': 'Question',
                  name: item.q,
                  acceptedAnswer: { '@type': 'Answer', text: item.a },
                })),
              }
            : {}),
        }
      : {},
  );

  if (!chapter) return <Navigate to="/guide" replace />;

  const { prev, next } = neighboursOf(chapter);
  const [firstHalf, secondHalf] = splitForAd(chapter.blocks);

  return (
    <>
      {/* ------------------------------- header ------------------------------ */}
      <section className="relative overflow-hidden border-b-2 border-green-bright/30 bg-[radial-gradient(125%_100%_at_82%_0%,#ffffff_0%,#f5f5f0_50%,#e9e9e0_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-28 h-[20rem] w-[20rem] rounded-full border-[14px] border-green-bright/[0.1]"
        />
        <div className="wrap py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="text-xs text-ink-soft/70">
            <Link to="/guide" className="hover:text-green">
              Living here
            </Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span className="text-ink-soft">{chapter.kicker}</span>
          </nav>

          <div className="mt-6 flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-green-bright/15 text-green ring-1 ring-inset ring-green-bright/30">
              <CategoryIcon name={chapter.icon} className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <p className="kicker">{chapter.kicker}</p>
              <h1 className="mt-2 max-w-3xl text-3xl leading-[1.12] text-ink sm:text-4xl lg:text-[2.9rem]">
                {chapter.title}
              </h1>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">{chapter.summary}</p>

          <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-soft/70">
            <span>{readingMinutes(chapter)} min read</span>
            <span aria-hidden="true">·</span>
            <span>Last checked {formatDate(chapter.reviewed)}</span>
          </p>
        </div>
      </section>

      {/* -------------------------------- body ------------------------------ */}
      <div className="wrap grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_17rem]">
        <article className="min-w-0 max-w-2xl">
          {firstHalf.map((block, index) => (
            <GuideBlock key={`a-${index}`} block={block} />
          ))}

          {/* One in-flow slot, roughly mid-article. */}
          {secondHalf.length > 0 && <AdSlot format="inline" slot={`chapter-${chapter.slug}-mid`} className="my-9" />}

          {secondHalf.map((block, index) => (
            <GuideBlock key={`b-${index}`} block={block} />
          ))}

          {/* A single, clearly-labelled partner block at the end of the body. */}
          <PartnerCard
            title="Need a hand with the move?"
            text="Relocation help, housing search and commune appointments — if you would rather not do it alone."
            href="/share"
            label="Partner slot"
            action="Get in touch"
          />

          {/* ------------------------------ pager ----------------------------- */}
          <nav className="mt-12 grid gap-3 border-t border-line pt-8 sm:grid-cols-2" aria-label="Chapter navigation">
            {prev ? (
              <Link to={`/guide/${prev.slug}`} className="card group p-4 hover:no-underline">
                <span className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-soft/60">
                  Previous
                </span>
                <span className="mt-1 block font-display text-sm leading-snug text-ink group-hover:text-green">
                  {prev.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link to={`/guide/${next.slug}`} className="card group p-4 text-right hover:no-underline">
                <span className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink-soft/60">Next</span>
                <span className="mt-1 block font-display text-sm leading-snug text-ink group-hover:text-green">
                  {next.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </article>

        {/* ----------------------------- sidebar ---------------------------- */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-line bg-white p-5">
            <p className="kicker">In this guide</p>
            <ol className="mt-3 space-y-1.5">
              {CHAPTERS.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={`/guide/${item.slug}`}
                    aria-current={item.slug === chapter.slug ? 'page' : undefined}
                    className={`block rounded-md px-2 py-1.5 text-xs leading-snug transition-colors ${
                      item.slug === chapter.slug
                        ? 'bg-green-bright/15 font-semibold text-green'
                        : 'text-ink-soft hover:bg-paper-dim hover:text-ink'
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ol>
          </div>

          <AdSlot format="sidebar" slot={`chapter-${chapter.slug}-sidebar`} />

          <div className="rounded-xl border border-green-bright/40 bg-green-bright/[0.055] p-5">
            <p className="kicker">Something wrong?</p>
            <p className="mt-2.5 text-xs leading-relaxed text-ink-soft">
              Rules and rates change. If a page here is out of date or a link is dead, tell us and we will
              check it against the official source.
            </p>
            <Link to="/share" className="btn btn-ghost mt-3 w-full py-2 text-xs">
              Report a correction
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
