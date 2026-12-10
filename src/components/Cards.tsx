import { Link } from 'react-router-dom';
import type { EventItem, Listing } from '@/lib/api';
import { useMeta } from '@/lib/meta';
import { CategoryIcon } from '@/components/CategoryIcon';

const FALLBACK = '/images/placeholders/generic.svg';

export function ListingCard({ listing }: { listing: Listing }) {
  const { categoryBySlug, neighborhoodBySlug } = useMeta();
  const category = categoryBySlug(listing.category_slug);
  const hood = neighborhoodBySlug(listing.neighborhood_slug);

  return (
    <li className="h-full">
      <Link to={`/directory/${listing.slug}`} className="card group flex h-full flex-col overflow-hidden">
        <div className="relative aspect-[16/10] overflow-hidden bg-paper-dim">
          <img
            src={listing.image_url || FALLBACK}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            onError={(event) => { event.currentTarget.src = FALLBACK; }}
          />
          {listing.featured === 1 && (
            <span className="absolute left-3 top-3 rounded-full bg-dark/85 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-paper backdrop-blur">
              Neighbour&rsquo;s pick
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-green">
            {category && <CategoryIcon name={category.icon} className="h-3.5 w-3.5" />}
            <span>{category?.name ?? listing.category_slug}</span>
          </div>

          <h3 className="mt-2 font-display text-xl leading-snug text-ink">{listing.name}</h3>
          {listing.tagline && (
            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-soft">{listing.tagline}</p>
          )}

          <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-4 text-xs text-ink-soft/80">
            {hood && <span>{hood.name}</span>}
            {hood && listing.price_range && <span aria-hidden="true">·</span>}
            {listing.price_range && <span>{listing.price_range}</span>}
            {listing.languages && (
              <>
                <span aria-hidden="true">·</span>
                <span>{listing.languages.split(',').join(' / ')}</span>
              </>
            )}
          </div>
        </div>
      </Link>
    </li>
  );
}

export function EventRow({ event, dark = false }: { event: EventItem; dark?: boolean }) {
  const date = new Date(event.start_at);
  const valid = !Number.isNaN(date.getTime());
  const day = valid ? date.toLocaleDateString('en-GB', { day: '2-digit' }) : '--';
  const month = valid ? date.toLocaleDateString('en-GB', { month: 'short' }).toUpperCase() : '---';
  const time = valid && !event.all_day
    ? date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
    : 'All day';

  return (
    <li className="py-5">
      <div className="flex items-start gap-5">
        <div
          className={`grid w-14 shrink-0 place-items-center rounded-xl border py-2 ${
            dark ? 'border-white/15 bg-white/5' : 'border-line bg-paper'
          }`}
        >
          <span className={`text-[0.6rem] font-semibold tracking-[0.1em] ${dark ? 'text-green-light' : 'text-green'}`}>
            {month}
          </span>
          <span className={`font-display text-xl leading-none ${dark ? 'text-paper' : 'text-ink'}`}>{day}</span>
        </div>

        <div className="min-w-0 flex-1">
          <h3 className={`font-display text-lg leading-snug ${dark ? 'text-paper' : 'text-ink'}`}>
            {event.title}
          </h3>
          <p className={`mt-1 text-sm ${dark ? 'text-paper/65' : 'text-ink-soft'}`}>
            {[time, event.venue_name, event.municipality].filter(Boolean).join(' · ')}
          </p>
          {event.recurrence && (
            <p className={`mt-1 text-xs ${dark ? 'text-green-light/80' : 'text-green'}`}>{event.recurrence}</p>
          )}
        </div>

        {event.price && (
          <span
            className={`hidden shrink-0 rounded-full border px-3 py-1 text-xs font-medium sm:block ${
              dark ? 'border-white/15 text-paper/80' : 'border-line text-ink-soft'
            }`}
          >
            {event.price}
          </span>
        )}
      </div>
    </li>
  );
}
