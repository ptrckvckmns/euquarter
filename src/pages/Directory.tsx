import { Fragment, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api, type Listing } from '@/lib/api';
import { useMeta } from '@/lib/meta';
import { CategoryIcon } from '@/components/CategoryIcon';
import { ListingCard } from '@/components/Cards';

/**
 * Invitation tile that sits *inside* the results grid rather than only in the
 * empty state, so readers who already have something to suggest still see it
 * after scrolling a long list.
 */
function SuggestCard() {
  return (
    <li className="h-full">
      <a
        href="/share"
        className="card group flex h-full flex-col items-start justify-center border-2 border-dashed border-green-bright/45 bg-green-bright/[0.04] p-6 transition-colors hover:border-green hover:bg-green-bright/[0.08]"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-green text-white">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden="true">
            <path d="M12 5v14M5 12h14" strokeLinecap="round" />
          </svg>
        </span>
        <p className="mt-4 font-display text-lg leading-snug text-ink">Know a place we&rsquo;ve missed?</p>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
          Tell us about a bar, a club, a shop or an activity. We check every suggestion by hand
          before it goes live.
        </p>
        <span className="mt-4 text-xs font-semibold uppercase tracking-wider text-green group-hover:underline">
          Suggest a place
        </span>
      </a>
    </li>
  );
}

export default function Directory() {
  const { categories, neighborhoods, loading: metaLoading } = useMeta();
  const [params, setParams] = useSearchParams();

  const category = params.get('category') ?? '';
  const neighborhood = params.get('neighborhood') ?? '';
  const featured = params.get('featured') === '1';

  const [query, setQuery] = useState(params.get('q') ?? '');
  const [debounced, setDebounced] = useState(query);
  const [listings, setListings] = useState<Listing[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    api
      .listings({
        q: debounced || undefined,
        category: category || undefined,
        neighborhood: neighborhood || undefined,
        featured: featured ? 1 : undefined,
        limit: 120,
      })
      .then((response) => {
        if (cancelled) return;
        setListings(response.data);
        setTotal(response.total);
      })
      .catch((err: Error) => { if (!cancelled) setError(err.message); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [debounced, category, neighborhood, featured]);

  const activeCategory = useMemo(() => categories.find((c) => c.slug === category), [categories, category]);
  const activeHood = useMemo(() => neighborhoods.find((n) => n.slug === neighborhood), [neighborhoods, neighborhood]);

  /*
   * Two-track rule (see /about#partners): paid placements are rendered in their
   * own block above the grid, never mixed into the editorial list.
   */
  const partners = useMemo(() => listings.filter((listing) => Boolean(listing.partner_tier)), [listings]);
  const editorial = useMemo(() => listings.filter((listing) => !listing.partner_tier), [listings]);

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const clearAll = () => setParams(new URLSearchParams(), { replace: true });
  const hasFilters = Boolean(category || neighborhood || featured || query);

  return (
    <>
      <section className="border-b border-line bg-paper-dim/50">
        <div className="wrap py-12 md:py-16">
          <p className="kicker">The directory</p>
          <h1 className="mt-3 text-4xl leading-tight text-ink sm:text-5xl">
            {activeCategory ? activeCategory.name : activeHood ? activeHood.name : 'Everything in the quarter'}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
            {activeCategory?.description ??
              activeHood?.description ??
              'Activities, wellbeing, real estate, finance, shops and markets and community initiatives around Place du Luxembourg, Schuman and Jourdan — and, last on the list, the bars, pubs and restaurants. Extended to the city centre, Saint-Josse, Ixelles and Etterbeek.'}
          </p>
        </div>
      </section>

      <div className="wrap py-10">
        <div className="grid gap-10 lg:grid-cols-[15rem_1fr]">
          {/* ------------------------------ filters ------------------------------ */}
          <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="Filters">
            <label htmlFor="search" className="label">Search</label>
            <input
              id="search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Name, tag or description"
              className="field"
            />

            <div className="mt-6">
              <p className="label">Category</p>
              <ul className="space-y-1">
                <li>
                  <button
                    type="button"
                    onClick={() => update('category', '')}
                    className={`w-full rounded-lg px-3 py-2 text-left text-sm ${
                      !category ? 'bg-ink text-white' : 'text-ink-soft hover:bg-paper-dim'
                    }`}
                  >
                    All categories
                  </button>
                </li>
                {categories.map((item) => (
                  <li key={item.slug}>
                    <button
                      type="button"
                      onClick={() => update('category', category === item.slug ? '' : item.slug)}
                      className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm ${
                        category === item.slug ? 'bg-ink text-white' : 'text-ink-soft hover:bg-paper-dim'
                      }`}
                    >
                      <CategoryIcon name={item.icon} className="h-4 w-4 shrink-0" />
                      <span className="truncate">{item.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <p className="label">Neighbourhood</p>
              <select
                value={neighborhood}
                onChange={(event) => update('neighborhood', event.target.value)}
                className="field"
              >
                <option value="">Anywhere in Brussels</option>
                {neighborhoods.map((hood) => (
                  <option key={hood.slug} value={hood.slug}>{hood.name}</option>
                ))}
              </select>
            </div>

            <label className="mt-6 flex items-center gap-2.5 text-sm text-ink-soft">
              <input
                type="checkbox"
                checked={featured}
                onChange={(event) => update('featured', event.target.checked ? '1' : '')}
                className="h-4 w-4 rounded border-line accent-ink"
              />
              Neighbours&rsquo; picks only
            </label>

            {hasFilters && (
              <button type="button" onClick={clearAll} className="btn btn-ghost mt-6 w-full">
                Clear filters
              </button>
            )}
          </aside>

          {/* ------------------------------- results ----------------------------- */}
          <section aria-live="polite" aria-busy={loading}>
            <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
              <p className="text-sm text-ink-soft">
                {loading || metaLoading
                  ? 'Loading…'
                  : `${total} ${total === 1 ? 'place' : 'places'}${debounced ? ` for “${debounced}”` : ''}`}
              </p>
              {hasFilters && (
                <button type="button" onClick={clearAll} className="text-xs font-semibold uppercase tracking-wider text-green hover:underline">
                  Reset
                </button>
              )}
            </div>

            {error && (
              <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                {error}
              </div>
            )}

            {!loading && !error && listings.length > 0 && partners.length > 0 && (
              <section aria-labelledby="partners-heading" className="mt-6">
                <div className="rounded-xl border border-green-bright/40 bg-green-bright/[0.05] p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p id="partners-heading" className="kicker">Partners</p>
                    <a href="/about#partners" className="text-xs font-semibold text-green hover:underline">
                      How this works
                    </a>
                  </div>
                  <p className="mt-2 max-w-xl text-xs leading-relaxed text-ink-soft">
                    Paid placements. They sit outside the editorial list on purpose, and paying never changes how
                    a place is described.
                  </p>
                  <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                    {partners.map((listing) => (
                      <ListingCard key={listing.slug} listing={listing} />
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {!loading && !error && editorial.length === 0 && partners.length === 0 && (
              <div className="mt-8 rounded-xl border border-dashed border-line bg-white/60 p-10 text-center">
                <p className="font-display text-xl text-ink">Nothing here yet</p>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">
                  This corner of the directory is still being filled in. If you know a place that belongs
                  here, tell us about it.
                </p>
                <a href="/share" className="btn btn-primary mt-5">Suggest a place</a>
              </div>
            )}

            {loading && editorial.length === 0 ? (
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                  <li key={index} className="card animate-pulse overflow-hidden">
                    <div className="aspect-[16/10] bg-paper-dim" />
                    <div className="space-y-3 p-5">
                      <div className="h-3 w-24 rounded bg-paper-dim" />
                      <div className="h-5 w-40 rounded bg-paper-dim" />
                      <div className="h-3 w-full rounded bg-paper-dim" />
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {editorial.map((listing, index) => (
                  <Fragment key={listing.slug}>
                    <ListingCard listing={listing} />
                    {/* Drop the invitation into the grid every six cards, so it sits
                        among the results instead of only appearing when nothing is found. */}
                    {(index + 1) % 6 === 0 && <SuggestCard />}
                  </Fragment>
                ))}
                {editorial.length > 0 && editorial.length < 6 && <SuggestCard />}
              </ul>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
