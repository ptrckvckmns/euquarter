import { Link } from 'react-router-dom';
import { CHAPTERS, readingMinutes } from '@/content/guide';
import { CategoryIcon } from '@/components/CategoryIcon';
import { AdSlot } from '@/components/AdSlot';
import { useSeo, useJsonLd } from '@/lib/seo';

export default function Guide() {
  useSeo({
    title: 'Living in Brussels — the practical guide',
    description:
      'How Brussels actually works: housing and deposits, insurance, taxes for employees and EU staff, public transport, schools, cars, moving, commune paperwork, languages and the links worth bookmarking.',
    path: '/guide',
  });

  useJsonLd('guide-collection', {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Living in Brussels — the practical guide',
    description:
      'A practical guide to how Brussels works, from commune registration to taxes for EU officials.',
    hasPart: CHAPTERS.map((chapter) => ({
      '@type': 'Article',
      headline: chapter.title,
      description: chapter.summary,
      url: `https://euquarter.eu/guide/${chapter.slug}`,
    })),
  });

  return (
    <>
      <section className="relative overflow-hidden border-b-2 border-green-bright/30 bg-[radial-gradient(125%_100%_at_80%_0%,#ffffff_0%,#f5f5f0_48%,#e9e9e0_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-28 h-[22rem] w-[22rem] rounded-full border-[16px] border-green-bright/[0.1]"
        />
        <div className="wrap py-16 md:py-24">
          <p className="kicker">Living here</p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-[1.08] text-ink sm:text-5xl lg:text-[3.4rem]">
            How Brussels actually works
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
            Eleven chapters on the things nobody explains when you arrive: deposits and leases, which
            insurance is compulsory, why an EU salary is not taxed in Belgium, which of the four transport
            companies you need, and how to get through the town hall without losing a day.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-soft/80">
            Written for people who live here, people who have just arrived, and people still planning the
            move. Reviewed December 2026 — if something is out of date, tell us.
          </p>
        </div>
      </section>

      <div className="wrap grid gap-12 py-14 lg:grid-cols-[1fr_18rem]">
        <div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {CHAPTERS.map((chapter, index) => (
              <li key={chapter.slug}>
                <Link
                  to={`/guide/${chapter.slug}`}
                  className="card group flex h-full flex-col p-5 hover:no-underline"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-green-bright/15 text-green ring-1 ring-inset ring-green-bright/25 transition-colors group-hover:bg-green group-hover:text-white group-hover:ring-green">
                      <CategoryIcon name={chapter.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-display text-xs font-semibold text-ink-soft/40">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="mt-4 text-[0.62rem] font-semibold uppercase tracking-[0.13em] text-green">
                    {chapter.kicker}
                  </p>
                  <h2 className="mt-1.5 font-display text-lg leading-snug text-ink">{chapter.title}</h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft">{chapter.summary}</p>
                  <p className="mt-auto pt-4 text-xs font-medium text-ink-soft/60">
                    {readingMinutes(chapter)} min read
                  </p>
                </Link>
              </li>
            ))}
          </ul>

          <AdSlot format="leaderboard" slot="guide-index-bottom" className="mt-10" />
        </div>

        <aside className="space-y-6">
          <div className="card border-green-bright/40 p-5">
            <p className="kicker">Start here</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              If you have just landed, read <strong className="text-ink">Moving &amp; settling in</strong> first —
              it has the order of operations, and two of the steps have hard deadlines.
            </p>
            <Link to="/guide/moving" className="btn btn-primary mt-4 w-full">
              Read that first
            </Link>
          </div>

          <AdSlot format="sidebar" slot="guide-index-sidebar" />

          <div className="rounded-xl border border-line bg-white p-5">
            <p className="kicker">How this is maintained</p>
            <p className="mt-3 text-xs leading-relaxed text-ink-soft">
              Every chapter carries the date it was last checked against the official sources. Rates and
              thresholds are indexed annually, so treat the numbers as a starting point and confirm anything
              that matters on the linked official site.
            </p>
          </div>
        </aside>
      </div>

      <div className="wrap pb-16 md:pb-20">
        <figure className="overflow-hidden rounded-xl border border-line bg-white">
          <img
            src="/images/decorative/la-monnaie.jpg"
            alt="The colonnade of La Monnaie / De Munt opera house in Brussels, wrapped in orange banners reading We are open, We are wild and We are opera."
            width={1600}
            height={640}
            loading="lazy"
            className="aspect-[5/2] w-full object-cover"
          />
          <figcaption className="border-t border-line px-4 py-3 text-xs leading-relaxed text-ink-soft">
            La Monnaie / De Munt, the opera house on Place de la Monnaie — the sort of address this guide
            follows you to once it leaves the quarter itself.
          </figcaption>
        </figure>
      </div>
    </>
  );
}
