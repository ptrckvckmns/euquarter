import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useMeta } from '@/lib/meta';

const NAV = [
  { to: '/directory', label: 'Directory' },
  { to: '/events', label: "What's on" },
  { to: '/about', label: 'About us' },
  { to: '/share', label: 'Share a project' },
];

function Monogram() {
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
      <circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.35" />
      <circle cx="20" cy="20" r="12" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
      {Array.from({ length: 12 }).map((_, index) => {
        const angle = (index * Math.PI) / 6;
        return (
          <circle
            key={index}
            cx={20 + Math.cos(angle) * 12}
            cy={20 + Math.sin(angle) * 12}
            r="1.35"
            fill="currentColor"
          />
        );
      })}
      <circle cx="20" cy="20" r="2.6" fill="currentColor" />
    </svg>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { siteName, settings } = useMeta();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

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
          <Link to="/" className="flex items-center gap-3 text-ink">
            <Monogram />
            <span className="leading-tight">
              <span className="block font-display text-[1.05rem] tracking-tight">{siteName}</span>
              <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ink-soft/70">
                Brussels · since 2019
              </span>
            </span>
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
            <div className="flex items-center gap-3 text-ink">
              <Monogram />
              <span className="font-display text-lg">{siteName}</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-soft">
              {settings.footer_note ?? 'Made by neighbours, for neighbours.'} A welcoming guide to the
              European Quarter — Place du Luxembourg, Schuman, Jourdan and around.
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
                <Link to="/admin" className="hover:text-ink">
                  Editors
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="kicker">Get in touch</h2>
            <ul className="mt-3 space-y-2 text-sm text-ink-soft">
              <li>
                <a href={`mailto:${settings.contact_email ?? 'hello@euquarter.example'}`} className="hover:text-ink">
                  {settings.contact_email ?? 'hello@euquarter.example'}
                </a>
              </li>
              <li>
                <Link to="/share" className="hover:text-ink">
                  Suggest a place or activity
                </Link>
              </li>
              <li>
                <Link to="/share#newsletter" className="hover:text-ink">
                  Join the newsletter
                </Link>
              </li>
            </ul>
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
