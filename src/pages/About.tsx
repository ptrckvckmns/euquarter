import { Link } from 'react-router-dom';
import { useMeta } from '@/lib/meta';

export default function About() {
  const { settings } = useMeta();

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-[radial-gradient(125%_100%_at_82%_0%,#ffffff_0%,#f5f5f0_50%,#e9e9e0_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-[20rem] w-[20rem] rounded-full border-[14px] border-green-bright/[0.07]"
        />
        <div className="wrap py-16 md:py-24">
          <p className="kicker">About us</p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-[1.1] text-ink sm:text-5xl">
            A couple of friends, one neighbourhood, and a very long to-do list.
          </h1>
        </div>
      </section>

      <div className="wrap grid gap-14 py-14 lg:grid-cols-[1.5fr_1fr]">
        <div className="prose-guide max-w-2xl text-[1.0625rem]">
          <p>{settings.about_body}</p>
          <p>{settings.about_body_2}</p>

          <h2 className="mt-10 font-display text-2xl text-ink">What this guide is for</h2>
          <p>
            If you have just arrived, or you have been here for years and still do not know where to play
            volleyball on a Thursday, this site is meant to answer the question before you have to ask it.
            Everything is tagged by category and by square, so you can start from where you live.
          </p>

          <h2 className="mt-10 font-display text-2xl text-ink">Where we cover</h2>
          <p>
            Square Luxembourg, Square Schuman and Square Jourdan, Place du Luxembourg — extended to the city
            centre, Saint-Josse, Ixelles, Etterbeek and beyond. If something is worth twenty minutes on a tram,
            it belongs here too.
          </p>

          <h2 className="mt-10 font-display text-2xl text-ink">How places get listed</h2>
          <p>
            Every suggestion comes from a neighbour and is checked by hand before it is published. Nobody pays
            to be featured. If something changes — a bar closes, a class moves — tell us and we will update it.
          </p>
        </div>

        <aside className="space-y-6">
          <figure className="overflow-hidden rounded-xl border border-line bg-white">
            <img
              src="/images/decorative/rue-franklin-sunset.jpg"
              alt="Rue Franklin at sunset, looking down the street towards the city, with the Spicy Grill and Restaurant neon signs lit on the right."
              width={800}
              height={1000}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
            <figcaption className="px-4 py-3 text-xs leading-relaxed text-ink-soft">
              Rue Franklin, a few minutes uphill from Schuman, at the end of a summer day.
            </figcaption>
          </figure>

          <div className="card p-6">
            <p className="kicker">Contribute</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Run a club? Teach a class? Know a shop everybody should visit? Add it to the guide.
            </p>
            <Link to="/share" className="btn btn-primary mt-5 w-full">Share a project</Link>
          </div>

          <div className="card p-6">
            <p className="kicker">Get in touch</p>
            <a
              href={`mailto:${settings.contact_email ?? 'info@live-communication.info'}`}
              className="mt-3 block break-words text-sm font-medium text-ink hover:text-green"
            >
              {settings.contact_email ?? 'info@live-communication.info'}
            </a>
            <p className="mt-3 text-xs leading-relaxed text-ink-soft/80">
              For corrections, partnerships, or if you would like to help keep the directory accurate.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-white/60 p-6">
            <p className="kicker">Since 2019</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              This guide began as a side project in 2019 and is being rebuilt for the website and the app —
              same idea, better plumbing.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
