/*
 * Ad slots.
 *
 * Nothing here loads a third-party script. A slot reserves its space with a
 * fixed min-height, so switching ads on later cannot cause a layout shift, and
 * it renders nothing at all until a placement id is configured.
 *
 * To go live, set VITE_ADSENSE_CLIENT (ca-pub-…) and drop the AdSense snippet
 * into index.html. Until then these render as labelled, empty placeholders in
 * development and as nothing at all in production.
 */

const CLIENT = (import.meta.env.VITE_ADSENSE_CLIENT as string | undefined) ?? '';

export type AdFormat = 'leaderboard' | 'inline' | 'sidebar';

const SIZES: Record<AdFormat, string> = {
  // 728×90-ish on desktop, 320×100 on mobile.
  leaderboard: 'min-h-[6.25rem] sm:min-h-[5.625rem]',
  // In-flow rectangle between sections.
  inline: 'min-h-[15.625rem]',
  // Skyscraper for the desktop sidebar.
  sidebar: 'min-h-[37.5rem]',
};

/**
 * Renders the ad unit when a client id is configured, and a quiet placeholder
 * in development so the reserved space is visible while laying out.
 */
export function AdSlot({
  format = 'inline',
  slot,
  className = '',
}: {
  format?: AdFormat;
  /** The AdSense ad unit id. */
  slot?: string;
  className?: string;
}) {
  const enabled = Boolean(CLIENT && slot);

  if (!enabled) {
    if (!import.meta.env.DEV) return null;
    return (
      <div
        className={`${SIZES[format]} grid place-items-center rounded-xl border border-dashed border-line bg-paper-dim/30 ${className}`}
        aria-hidden="true"
      >
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-soft/40">
          Ad slot · {format}
        </span>
      </div>
    );
  }

  return (
    <div className={className}>
      <ins
        className={`adsbygoogle block ${SIZES[format]}`}
        style={{ display: 'block' }}
        data-ad-client={CLIENT}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}

/**
 * Affiliate / partner card. Deliberately styled like editorial content but
 * always labelled, because an unlabelled commercial block on a guide people
 * trust is how a guide loses that trust.
 */
export function PartnerCard({
  title,
  text,
  href,
  label = 'Partner',
  action,
}: {
  title: string;
  text: string;
  href: string;
  label?: string;
  action?: string;
}) {
  return (
    <aside className="my-8 overflow-hidden rounded-xl border border-green-bright/40 bg-green-bright/[0.05]">
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="min-w-0">
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ink-soft/60">{label}</p>
          <p className="mt-1.5 font-display text-lg leading-snug text-ink">{title}</p>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">{text}</p>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="btn btn-primary shrink-0 self-start px-4 py-2.5 sm:self-auto"
        >
          {action ?? 'Learn more'}
        </a>
      </div>
    </aside>
  );
}
