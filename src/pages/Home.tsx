import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, type EventItem, type Listing } from '@/lib/api';
import { useMeta } from '@/lib/meta';
import { CategoryIcon } from '@/components/CategoryIcon';
import { ListingCard, EventRow } from '@/components/Cards';
import { HomeSlider } from '@/components/HomeSlider';
import { PanImage } from '@/components/PanImage';

export default function Home() {
  const { settings, categories, neighborhoods, loading, error } = useMeta();
  const [featured, setFeatured] = useState<Listing[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      api.listings({ featured: 1, limit: 6 }).catch(() => ({ data: [] as Listing[] })),
      api.events({ limit: 4 }).catch(() => ({ data: [] as EventItem[] })),
      api.listings({ limit: 200 }).catch(() => ({ data: [] as Listing[] })),
    ]).then(([f, e, all]) => {
      if (cancelled) return;
      setFeatured(f.data);
      setEvents(e.data);
      const tally: Record<string, number> = {};
      for (const item of all.data) tally[item.category_slug] = (tally[item.category_slug] ?? 0) + 1;
      setCounts(tally);
    });
    return () => { cancelled = true; };
  }, []);

  const heroKicker = settings.hero_kicker ?? 'Welcome to the EU Quarter in Brussels';
  const heroTitle = settings.hero_title ?? 'The EU Quarter';
  const heroSubtitle = settings.hero_subtitle ?? 'A welcoming guide to the European Quarter — for neighbours, for expats who already live here, and for anyone planning the move. Around Luxembourg, Schuman, Jourdan and Marie-Louise.';

  return (
    <>
      {/* ------------------------------- hero ------------------------------- */}
      <section className="relative overflow-hidden border-b-2 border-green-bright/30">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(125%_100%_at_78%_0%,#ffffff_0%,#f5f5f0_46%,#e9e9e0_100%)]" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 -z-10 h-[28rem] w-[28rem] rounded-full border-[18px] border-green-bright/[0.12]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-6 top-16 -z-10 h-[15rem] w-[15rem] rounded-full bg-green-bright/[0.08]"
        />

        <div className="wrap grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="kicker">{heroKicker}</p>
            <h1 className="mt-4 text-[2.6rem] leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-[4.1rem]">
              {heroTitle}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">{heroSubtitle}</p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/directory" className="btn btn-primary px-5 py-3">
                Explore the directory
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link to="/events" className="btn btn-ghost px-5 py-3">
                What&rsquo;s on this week
              </Link>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t-2 border-green-bright/35 pt-6">
              {[
                {
                  key: 'places',
                  label: 'Places & services',
                  value: Object.values(counts).reduce((a, b) => a + b, 0),
                },
                { key: 'categories', label: 'Categories', value: categories.length || 9 },
                {
                  key: 'neighbourhoods',
                  // Hyphenated on purpose: the column is narrower than the word,
                  // and a deliberate break reads better than an accidental wrap.
                  label: (
                    <>
                      Neighbour-
                      <br />
                      hoods
                    </>
                  ),
                  value: neighborhoods.length || 8,
                },
              ].map((stat) => (
                <div key={stat.key} className="flex h-full flex-col justify-end text-center">
                  <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink-soft/70">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-bold text-green">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="card overflow-hidden p-0 shadow-[0_24px_60px_-42px_rgba(18,22,15,0.45)]">
              <PanImage
                src="/images/slider/eq-01-1912.webp"
                srcSet="/images/slider/eq-01-960.webp 960w, /images/slider/eq-01-1912.webp 1912w"
                sizes="(min-width: 1024px) 40vw, 100vw"
                alt="The pond in Square Marie-Louise at golden hour, with classical town houses on the left and the European Parliament behind the trees."
                width={1912}
                height={371}
                className="h-56 overflow-hidden bg-dark sm:h-64"
              />
              <div className="space-y-3 p-6">
                <p className="kicker">Around the squares</p>
                <ul className="flex flex-wrap gap-2">
                  {neighborhoods.slice(0, 5).map((hood) => (
                    <li key={hood.slug}>
                      <Link
                        to={`/directory?neighborhood=${hood.slug}`}
                        className="inline-flex items-center rounded-full border border-green-bright/50 bg-paper px-3 py-1.5 text-xs font-medium text-green transition-colors hover:border-dark hover:bg-green hover:text-white"
                      >
                        {hood.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="text-sm leading-relaxed text-ink-soft">
                  From Place du Luxembourg and Marie-Louise to the city centre, Saint-Josse, Ixelles and Etterbeek.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------- photo slider --------------------------- */}
      <HomeSlider />

      {/* ---------------------------- intro copy ---------------------------- */}
      <section className="wrap py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.32fr_0.68fr]">
          <div>
            <p className="kicker">Why this guide exists</p>
            <h2 className="mt-3 text-3xl leading-tight text-ink sm:text-4xl">
              Somewhere to start, when everything is new.
            </h2>
          </div>
          <div className="prose-guide max-w-2xl">
            <p>{loading ? 'Loading the latest from the neighbourhood…' : error ? 'The directory is temporarily unavailable.' : settings.intro_body}</p>
            <p className="text-sm text-ink-soft/80">
              Best activities, wellbeing, real estate, finance &amp; insurance, shops and markets, family and
              culture, community initiatives — and, last on the list, the bars, pubs and restaurants. Plus
              everything organised in the quarter, from garage sales to ballet classes, volleyball teams and
              rugby games. Whether you already live here, arrived last month, or are still planning the move.
            </p>
          </div>
        </div>
      </section>

      {/* ----------------------------- categories --------------------------- */}
      <section className="border-y-2 border-green-bright/25 bg-green-bright/[0.045] py-16 md:py-20">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="kicker">Browse by category</p>
              <h2 className="mt-3 text-3xl leading-tight text-ink sm:text-4xl">Nine ways into the neighbourhood</h2>
            </div>
            <Link to="/directory" className="btn btn-ghost">See everything</Link>
          </div>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  to={`/directory?category=${category.slug}`}
                  className="card group flex h-full items-start gap-4 p-5"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-green-bright/15 text-green ring-1 ring-inset ring-green-bright/25 transition-colors group-hover:bg-green group-hover:text-white group-hover:ring-green">
                    <CategoryIcon name={category.icon} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-lg leading-snug text-ink">{category.name}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-soft line-clamp-2">
                      {category.description}
                    </span>
                    <span className="mt-2 block text-xs font-semibold uppercase tracking-[0.1em] text-green">
                      {counts[category.slug] ?? 0} listed
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------ featured ---------------------------- */}
      {featured.length > 0 && (
        <section className="wrap py-16 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="kicker">Neighbours&rsquo; picks</p>
              <h2 className="mt-3 text-3xl leading-tight text-ink sm:text-4xl">Worth knowing about</h2>
            </div>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((listing) => (
              <ListingCard key={listing.slug} listing={listing} />
            ))}
          </ul>
        </section>
      )}

      {/* -------------------------------- events ---------------------------- */}
      <section className="border-t-2 border-green-bright/40 bg-dark py-16 text-paper md:py-20">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="kicker text-green-light">What&rsquo;s on</p>
              <h2 className="mt-3 text-3xl leading-tight sm:text-4xl">Coming up in the quarter</h2>
            </div>
            <Link to="/events" className="btn btn-ghost border-white/25 bg-transparent text-paper hover:border-green-light">
              Full calendar
            </Link>
          </div>

          {events.length ? (
            <ul className="mt-10 divide-y divide-white/10">
              {events.map((event) => (
                <EventRow key={event.slug} event={event} dark />
              ))}
            </ul>
          ) : (
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-paper/70">
              The calendar fills up as neighbours add their clubs, classes and meet-ups. Anything organised in the
              European Quarter belongs here — add yours in a couple of minutes.
            </p>
          )}
        </div>
      </section>

      {/* -------------------------------- guide ----------------------------- */}
      <section className="wrap py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.32fr_0.68fr]">
          <div>
            <p className="kicker">Living here</p>
            <h2 className="mt-3 text-3xl leading-tight text-ink sm:text-4xl">
              How Brussels actually works.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Eleven chapters on the things nobody explains when you arrive.
            </p>
            <Link to="/guide" className="btn btn-primary mt-6">
              Open the guide
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              { to: '/guide/moving', label: 'Moving here', note: 'The order of operations, and the two hard deadlines' },
              { to: '/guide/housing', label: 'Housing', note: 'Deposits, leases and what a landlord may ask' },
              { to: '/guide/taxes', label: 'Taxes', note: 'Employees, and why EU salaries are not taxed here' },
              { to: '/guide/public-transport', label: 'Getting around', note: 'De Lijn, TEC, MIVB, NMBS — and Brupass' },
              { to: '/guide/schools', label: 'Schools', note: 'The four systems and the European Schools' },
              { to: '/guide/administration', label: 'Paperwork', note: 'The commune, in eight working days' },
            ].map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="group flex h-full flex-col rounded-xl border border-line bg-white/70 p-4 transition-colors hover:border-green-bright hover:bg-white"
                >
                  <span className="font-display text-base leading-snug text-ink group-hover:text-green">
                    {item.label}
                  </span>
                  <span className="mt-1 text-xs leading-relaxed text-ink-soft">{item.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* --------------------------------- cta ------------------------------ */}
      <section className="wrap py-16 md:py-20">
        <div className="card flex flex-col items-start gap-6 border-green-bright/40 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="max-w-xl">
            <p className="kicker">Share a project</p>
            <h2 className="mt-3 text-2xl leading-snug text-ink sm:text-3xl">
              Running a club, a class, a shop or a garage sale? Tell the neighbours.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Suggest a place, an activity or an event. We review everything by hand before it goes live.
            </p>
          </div>
          <Link to="/share" className="btn btn-primary shrink-0 px-6 py-3">Submit something</Link>
        </div>
      </section>
    </>
  );
}
