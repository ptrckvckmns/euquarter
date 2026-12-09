import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, type Listing } from '@/lib/api';
import { useMeta } from '@/lib/meta';
import { CategoryIcon } from '@/components/CategoryIcon';
import { ListingCard } from '@/components/Cards';

type Detail = Listing & { category_name: string | null; neighborhood_name: string | null };

const DAYS: { key: string; label: string }[] = [
  { key: 'mon', label: 'Monday' },
  { key: 'tue', label: 'Tuesday' },
  { key: 'wed', label: 'Wednesday' },
  { key: 'thu', label: 'Thursday' },
  { key: 'fri', label: 'Friday' },
  { key: 'sat', label: 'Saturday' },
  { key: 'sun', label: 'Sunday' },
];

function parseHours(raw: string | null): Record<string, string> | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Record<string, string>;
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

export default function ListingDetail() {
  const { slug = '' } = useParams();
  const { categoryBySlug } = useMeta();
  const [data, setData] = useState<Detail | null>(null);
  const [related, setRelated] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    api
      .listing(slug)
      .then((response) => {
        if (cancelled) return;
        setData(response.data);
        setRelated(response.related ?? []);
      })
      .catch((err: Error) => { if (!cancelled) setError(err.message); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [slug]);

  if (loading) {
    return (
      <div className="wrap py-16">
        <div className="h-4 w-40 animate-pulse rounded bg-paper-dim" />
        <div className="mt-6 h-12 w-2/3 animate-pulse rounded bg-paper-dim" />
        <div className="mt-4 h-4 w-1/2 animate-pulse rounded bg-paper-dim" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="wrap py-24 text-center">
        <p className="kicker">Not found</p>
        <h1 className="mt-3 font-display text-3xl text-ink">We could not find that place</h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-ink-soft">
          It may have been removed, or the link may be out of date. {error}
        </p>
        <Link to="/directory" className="btn btn-primary mt-6">Back to the directory</Link>
      </div>
    );
  }

  const category = categoryBySlug(data.category_slug);
  const hours = parseHours(data.hours);
  const languages = data.languages?.split(',').map((l) => l.trim()).filter(Boolean) ?? [];
  const tags = data.tags?.split(',').map((t) => t.trim()).filter(Boolean) ?? [];
  const mapUrl =
    data.lat !== null && data.lng !== null
      ? `https://www.openstreetmap.org/?mlat=${data.lat}&mlon=${data.lng}#map=17/${data.lat}/${data.lng}`
      : data.address
        ? `https://www.openstreetmap.org/search?query=${encodeURIComponent(`${data.address} ${data.postal_code ?? ''} Brussels`)}`
        : null;

  return (
    <article>
      <div className="border-b border-line bg-paper-dim/50">
        <div className="wrap py-8">
          <nav aria-label="Breadcrumb" className="text-xs text-ink-soft/70">
            <Link to="/directory" className="hover:text-ink">Directory</Link>
            {category && (
              <>
                <span aria-hidden="true"> / </span>
                <Link to={`/directory?category=${category.slug}`} className="hover:text-ink">{category.name}</Link>
              </>
            )}
          </nav>

          <div className="mt-5 flex flex-wrap items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-brass">
            {category && <CategoryIcon name={category.icon} className="h-3.5 w-3.5" />}
            <span>{category?.name ?? data.category_slug}</span>
            {data.neighborhood_name && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-ink-soft/70">{data.neighborhood_name}</span>
              </>
            )}
          </div>

          <h1 className="mt-3 text-4xl leading-[1.1] text-ink sm:text-5xl">{data.name}</h1>
          {data.tagline && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">{data.tagline}</p>}
        </div>
      </div>

      <div className="wrap grid gap-12 py-12 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <img
            src={data.image_url || '/images/placeholders/generic.svg'}
            alt=""
            className="aspect-[16/9] w-full rounded-xl border border-line object-cover"
            onError={(event) => { event.currentTarget.src = '/images/placeholders/generic.svg'; }}
          />

          {data.description && (
            <div className="prose-guide mt-8 max-w-2xl">
              {data.description.split(/\n{2,}/).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          )}

          {tags.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li key={tag}>
                  <Link
                    to={`/directory?q=${encodeURIComponent(tag)}`}
                    className="inline-flex rounded-full border border-line bg-white px-3 py-1.5 text-xs text-ink-soft hover:border-brass hover:text-ink"
                  >
                    {tag}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <aside className="space-y-6">
          <div className="card p-6">
            <h2 className="kicker">Practical</h2>
            <dl className="mt-4 space-y-3 text-sm">
              {(data.address || data.municipality) && (
                <div>
                  <dt className="text-xs uppercase tracking-wider text-ink-soft/60">Address</dt>
                  <dd className="mt-0.5 text-ink">
                    {[data.address, data.postal_code, data.municipality].filter(Boolean).join(', ')}
                  </dd>
                </div>
              )}
              {data.price_range && (
                <div>
                  <dt className="text-xs uppercase tracking-wider text-ink-soft/60">Price</dt>
                  <dd className="mt-0.5 text-ink">{data.price_range}</dd>
                </div>
              )}
              {languages.length > 0 && (
                <div>
                  <dt className="text-xs uppercase tracking-wider text-ink-soft/60">Languages</dt>
                  <dd className="mt-0.5 text-ink">{languages.join(' · ')}</dd>
                </div>
              )}
            </dl>

            <div className="mt-5 space-y-2">
              {data.website && (
                <a href={data.website} target="_blank" rel="noreferrer noopener" className="btn btn-primary w-full">
                  Visit website
                </a>
              )}
              {mapUrl && (
                <a href={mapUrl} target="_blank" rel="noreferrer noopener" className="btn btn-ghost w-full">
                  Open in maps
                </a>
              )}
              {data.email && (
                <a href={`mailto:${data.email}`} className="btn btn-ghost w-full">{data.email}</a>
              )}
              {data.phone && (
                <a href={`tel:${data.phone.replace(/\s/g, '')}`} className="btn btn-ghost w-full">{data.phone}</a>
              )}
            </div>
          </div>

          {hours && (
            <div className="card p-6">
              <h2 className="kicker">Opening hours</h2>
              <table className="mt-4 w-full text-sm">
                <tbody>
                  {DAYS.map((day) => (
                    <tr key={day.key} className="border-b border-line/70 last:border-0">
                      <th scope="row" className="py-1.5 text-left font-normal text-ink-soft">{day.label}</th>
                      <td className="py-1.5 text-right text-ink">{hours[day.key] || 'Closed'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="rounded-xl border border-dashed border-line p-5">
            <p className="text-sm leading-relaxed text-ink-soft">
              Something changed? <Link to="/share" className="font-semibold text-brass hover:underline">Let us know</Link> and
              we will update this page.
            </p>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="border-t border-line bg-paper-dim/40 py-14">
          <div className="wrap">
            <h2 className="font-display text-2xl text-ink">Also in {category?.name ?? 'this category'}</h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ListingCard key={item.slug} listing={item} />
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
