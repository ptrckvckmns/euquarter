import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, type EventItem } from '@/lib/api';
import { useMeta } from '@/lib/meta';
import { CategoryIcon } from '@/components/CategoryIcon';

type Row = EventItem & { category_name: string | null };

function groupByMonth(events: Row[]) {
  const groups = new Map<string, Row[]>();
  for (const event of events) {
    const date = new Date(event.start_at);
    const key = Number.isNaN(date.getTime())
      ? 'Undated'
      : date.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(event);
  }
  return [...groups.entries()];
}

export default function Events() {
  const { categories } = useMeta();
  const [events, setEvents] = useState<Row[]>([]);
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    api
      .events({ upcoming: 1, limit: 120, category: category || undefined })
      .then((response) => { if (!cancelled) setEvents(response.data); })
      .catch((err: Error) => { if (!cancelled) setError(err.message); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [category]);

  const grouped = useMemo(() => groupByMonth(events), [events]);

  return (
    <>
      <section className="border-b border-line bg-dark py-14 text-paper md:py-20">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="kicker text-green-light">What&rsquo;s on</p>
            <h1 className="mt-3 text-4xl leading-tight sm:text-5xl">The quarter&rsquo;s calendar</h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper/70">
              Club nights, language exchanges, garage sales, ballet classes, volleyball, rugby screenings and
              everything else organised in the quarter. Whether you have lived here for years or are still
              planning the move, all of it happens within walking distance of the squares.
            </p>
            <Link to="/share" className="btn btn-ghost mt-8 border-white/25 bg-transparent text-paper hover:border-green-light">
              Add an event
            </Link>
          </div>

          <figure className="overflow-hidden rounded-xl border border-white/15">
            <img
              src="/images/decorative/jubelpark-arch.jpg"
              alt="The triumphal arch of the Parc du Cinquantenaire seen from below, with the bronze quadriga on top and a large tree on the left."
              width={800}
              height={1000}
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="bg-white/[0.06] px-4 py-3 text-xs leading-relaxed text-paper/60">
              The Cinquantenaire arch at the top of the quarter — where a lot of the summer calendar happens.
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="wrap py-10">
        <div className="flex flex-wrap gap-2 border-b border-line pb-5">
          <button
            type="button"
            onClick={() => setCategory('')}
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              !category ? 'bg-ink text-white' : 'border border-line bg-white text-ink-soft hover:border-green'
            }`}
          >
            Everything
          </button>
          {categories.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => setCategory(category === item.slug ? '' : item.slug)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium ${
                category === item.slug ? 'bg-ink text-white' : 'border border-line bg-white text-ink-soft hover:border-green'
              }`}
            >
              <CategoryIcon name={item.icon} className="h-3.5 w-3.5" />
              {item.name}
            </button>
          ))}
        </div>

        {error && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">{error}</div>
        )}

        {loading ? (
          <div className="mt-8 space-y-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-20 animate-pulse rounded-xl bg-paper-dim" />
            ))}
          </div>
        ) : grouped.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed border-line bg-white/60 p-12 text-center">
            <p className="font-display text-2xl text-ink">The calendar is open</p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
              Nothing scheduled in this category yet. If you run a club, a class or a meet-up, this is exactly
              where it belongs.
            </p>
            <Link to="/share" className="btn btn-primary mt-6">Add the first event</Link>
          </div>
        ) : (
          <div className="mt-10 space-y-12">
            {grouped.map(([month, items]) => (
              <section key={month}>
                <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-green">{month}</h2>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {items.map((event) => {
                    const date = new Date(event.start_at);
                    const valid = !Number.isNaN(date.getTime());
                    return (
                      <li key={event.slug} className="py-5">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                          <div className="w-16 shrink-0 rounded-lg border border-line bg-white py-2 text-center">
                            <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-green">
                              {valid ? date.toLocaleDateString('en-GB', { month: 'short' }) : '---'}
                            </span>
                            <span className="block font-display text-2xl leading-none text-ink">
                              {valid ? date.getDate() : '--'}
                            </span>
                          </div>

                          <div className="min-w-0 flex-1">
                            <h3 className="font-display text-xl leading-snug text-ink">{event.title}</h3>
                            <p className="mt-1 text-sm text-ink-soft">
                              {[
                                valid && !event.all_day
                                  ? date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
                                  : 'All day',
                                event.venue_name,
                                event.municipality,
                              ].filter(Boolean).join(' · ')}
                            </p>
                            {event.description && (
                              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft/90 line-clamp-2">
                                {event.description}
                              </p>
                            )}
                            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-soft/70">
                              {event.recurrence && <span className="text-green">{event.recurrence}</span>}
                              {event.organizer && <span>Organised by {event.organizer}</span>}
                              {event.price && <span>{event.price}</span>}
                            </div>
                          </div>

                          <div className="flex shrink-0 flex-wrap gap-2 sm:flex-col">
                            {event.ticket_url && (
                              <a href={event.ticket_url} target="_blank" rel="noreferrer noopener" className="btn btn-primary">
                                Tickets
                              </a>
                            )}
                            {event.url && (
                              <a href={event.url} target="_blank" rel="noreferrer noopener" className="btn btn-ghost">
                                Details
                              </a>
                            )}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
