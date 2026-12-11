import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useMeta } from '@/lib/meta';

const NAV = [
  { to: '/directory', label: 'Directory' },
  { to: '/events', label: "What's on" },
  { to: '/guide', label: 'Living here' },
  { to: '/about', label: 'About us' },
];

/* The guide has its own sub-navigation in the footer. */
const GUIDE_LINKS = [
  { to: '/guide/moving', label: 'Moving here' },
  { to: '/guide/administration', label: 'Commune & paperwork' },
  { to: '/guide/housing', label: 'Housing' },
  { to: '/guide/taxes', label: 'Taxes & EU staff' },
  { to: '/guide/public-transport', label: 'Getting around' },
  { to: '/guide/schools', label: 'Schools' },
];

/*
 * "Ring & Punt" mark, at the exact proportions of the brand sheet:
 * outer radius 33.1075, ring line 13.905 (= 0.42 × outer radius),
 * dot radius 9.932 (= 0.30 × outer radius) at 45° bottom-right.
 * Ring takes currentColor so it works on paper and on dark.
 */
export function Mark({ className = 'h-9 w-9', dot = true }: { className?: string; dot?: boolean }) {
  return (
    <svg viewBox="-33.108 -33.108 75.23 75.23" className={className} aria-hidden="true">
      <circle cx="0" cy="0" r="26.155" fill="none" stroke="currentColor" strokeWidth="13.905" />
      {dot && <circle cx="32.19" cy="32.19" r="9.932" className="fill-green-bright" />}
    </svg>
  );
}

/* The full lockup as delivered in public/images/logo. */
function Logo({ variant = 'positief', className = 'h-[26px] w-auto' }: { variant?: 'positief' | 'negatief'; className?: string }) {
  return (
    <img
      src={`/images/logo/01-logo/EQ-logo-horizontaal-${variant}.svg`}
      alt="EUQuarter"
      className={className}
      width={2600}
      height={387}
    />
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { siteName, settings } = useMeta();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);

    // A hash link (/about#partners) must land on its target, not the top of the
    // page. The element only exists after the route has rendered, so the jump
    // happens on the next frame. Everything else keeps the scroll-to-top.
    if (location.hash) {
      const frame = requestAnimationFrame(() => {
        const target = document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' as ScrollBehavior });
        else window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      });
      return () => cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname, location.hash]);

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
        <div className="wrap flex h-16 items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-3 text-ink" aria-label={`${siteName} — home`}>
            <span className="md:hidden">
              <Mark className="h-8 w-8" />
            </span>
            <Logo className="hidden h-[22px] w-auto md:block" />
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'bg-ink text-white' : 'text-ink-soft hover:bg-paper-dim hover:text-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/share" className="btn btn-primary hidden sm:inline-flex">
              Get involved
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="btn btn-ghost md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
            >
              <span className="sr-only">Menu</span>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-nav" className="border-t border-line bg-paper px-5 pb-4 pt-2 md:hidden" aria-label="Mobile">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive ? 'bg-ink text-white' : 'text-ink-soft hover:bg-paper-dim'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      <main id="main" className="flex-1">
        {children}
      </main>

      <footer className="mt-24 border-t border-line bg-paper-dim/60">
        <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo className="h-[22px] w-auto" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
              {settings.footer_note ?? 'A welcoming guide to the European Quarter.'} For neighbours, expats
              already here and anyone planning the move — Place du Luxembourg, Schuman, Jourdan,
              Marie-Louise and around.
            </p>
          </div>

          <div>
            <h2 className="kicker">Explore</h2>
            <ul className="mt-3 space-y-2 text-sm text-ink-soft">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/share" className="hover:text-ink">
                  Share a project
                </Link>
              </li>
              <li>
                <Link to="/advertise" className="hover:text-ink">
                  Partner with us
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-ink">
                  Editors
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="kicker">Living here</h2>
            <ul className="mt-3 space-y-2 text-sm text-ink-soft">
              {GUIDE_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/guide" className="font-medium text-green hover:text-ink">
                  All chapters
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-line">
          <div className="wrap grid gap-6 py-6 sm:grid-cols-2">
            <div className="space-y-1.5 text-sm text-ink-soft">
              <p className="kicker">Get in touch</p>
              <a
                href={`mailto:${settings.contact_email ?? 'info@live-communication.info'}`}
                className="block break-words hover:text-ink"
              >
                {settings.contact_email ?? 'info@live-communication.info'}
              </a>
              <Link to="/share" className="block hover:text-ink">
                Suggest a place or activity
              </Link>
              <Link to="/share#newsletter" className="block hover:text-ink">
                Join the newsletter
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-line">
          <div className="wrap flex flex-col gap-2 py-5 text-xs text-ink-soft/70 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} {siteName}. Built by volunteers in the neighbourhood.</p>
            <p>Website &amp; app · Cloudflare Workers · D1</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
