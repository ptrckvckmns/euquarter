import { Link } from 'react-router-dom';
import { useMeta } from '@/lib/meta';
import { useSeo } from '@/lib/seo';

/*
 * /advertise — the partner page.
 *
 * Rule that governs this page: we sell a POSITION, not reach. The platform is
 * new, so the honest numbers are printed at the top instead of buried. Never
 * replace these with projections, and never round them up.
 *
 * Figures below were checked against the live API on 11 December 2026:
 *   92 published listings, 18 published events. Re-check before editing.
 */
const LIVE = {
  places: 92,
  events: 18,
  subscribers: 0,
  partners: 0,
};

const NUMBERS_UPDATED = 'December 2026';
const OPEN_FROM = 'January 2027';

type Package = {
  name: string;
  price: string;
  period?: string;
  alternative?: string;
  items: string[];
  note?: string;
};

const PACKAGES: Package[] = [
  {
    name: 'Founding Partner',
    price: '€750',
    period: '/ year',
    items: [
      'A fixed, labelled place at the top of your category — one per category, six in total',
      'A full listing: photos, description, opening hours, direct link, phone',
      'Three mentions in the weekly mail over the year',
      'One sponsored article, written in our voice, permanently linkable',
      '"Founding Partner" on the partners page, for as long as we exist',
      'Out after three months if it is not working — no lock-in, no argument',
    ],
    note: 'Six places, and that is the whole founding offer. When they are gone, this price is gone.',
  },
  {
    name: 'Featured listing',
    price: '€29',
    period: '/ month',
    alternative: 'or €290 / year',
    items: [
      'Your listing moves into the labelled partner block of your category',
      'Photos, full description, direct link',
      'Cancel any month, no notice period',
    ],
  },
  {
    name: 'Category Exclusive',
    price: '€2,400',
    period: '/ year',
    items: [
      'Founding Partner, plus: no other partner is sold in your category for the year',
      'Your logo on every page of that category',
      'One mention per month in the weekly mail',
      `Only offered from ${OPEN_FROM}, and only in categories where we can already show the numbers working`,
    ],
  },
];

const ADDONS = [
  {
    name: 'Sponsored article',
    price: '€250 (launch €150)',
    note: 'Written by us in our voice, labelled, permanent URL, no word-for-word approval — we will not publish something we would not have written ourselves.',
  },
  {
    name: 'Weekly mail slot',
    price: '€75–150 / edition',
    note: 'One sponsor above the fold, one per edition. Available as soon as the list is worth reading.',
  },
  {
    name: 'Event host',
    price: '€250–500',
    note: 'You host the after-work drink; it appears in the calendar and in the mail. Best value on this page, if your room can hold forty people.',
  },
];

const FAQ = [
  {
    q: 'How much traffic do you get?',
    a: 'Not much yet — we are new, and the numbers are printed above. That is why this is a founding price and not an advertising rate. You are buying the position before someone else in your category does.',
  },
  {
    q: 'So my listing is free until I pay?',
    a: 'Yes. If you belong in the guide, you are in it, free, labelled or not. Paying changes how visible you are, never whether you are there.',
  },
  {
    q: 'I already have a website and Google.',
    a: 'Google finds you for people who already know your name. We are for the ones who arrived three weeks ago and know nobody.',
  },
  {
    q: 'Will you write nice things about me?',
    a: 'We will describe what you do, accurately. We will not invent praise, and we will not remove a fair criticism. That is exactly why a place here is worth something.',
  },
  {
    q: 'Can I see a contract?',
    a: 'One page. Price, period, what is included, how to leave. Sent before you pay anything.',
  },
  {
    q: 'Who else is in?',
    a: 'We will tell you which categories are taken and which are open. We will not tell you who is negotiating.',
  },
];

export default function Advertise() {
  const { settings } = useMeta();
  const contactEmail = settings.contact_email ?? 'info@live-communication.info';

  useSeo({
    title: 'Partner with us',
    description:
      'A small number of labelled partner places in the European Quarter guide. Honest numbers, no traffic guarantees, and editorial listings that stay free and untouched.',
    path: '/advertise',
  });

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-[radial-gradient(125%_100%_at_82%_0%,#ffffff_0%,#f5f5f0_50%,#e9e9e0_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-[20rem] w-[20rem] rounded-full border-[14px] border-green-bright/[0.07]"
        />
        <div className="wrap py-16 md:py-24">
          <p className="kicker">Partner with us</p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-[1.1] text-ink sm:text-5xl">
            The people who just moved in are looking for you.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
            Every month, someone in this neighbourhood signs a lease, changes their doctor, looks for a French
            course, finds a babysitter, or walks into a bar on Place du Luxembourg for the first time. They are
            looking for exactly one thing: a recommendation they can trust in a language they understand.
          </p>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">
            That is what this guide is. And there is room in it for a small number of local businesses who want
            to be the answer.
          </p>
        </div>
      </section>

      <div className="wrap grid gap-14 py-14 lg:grid-cols-[1.5fr_1fr]">
        <div className="prose-guide max-w-2xl text-[1.0625rem]">
          <h2 className="font-display text-2xl text-ink">First, the honest part</h2>
          <p>
            We are new. We are not going to wave a number at you that we cannot prove, and we are not going to
            promise you traffic we do not have. What we offer is a <strong>position</strong>: a marked, limited
            place in a guide that people use at the exact moment they are deciding — and which nobody else in
            this neighbourhood can sell them.
          </p>
          <p>Today&rsquo;s numbers, unedited, checked in {NUMBERS_UPDATED}:</p>

          <dl className="my-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { n: LIVE.places, l: 'places in the directory' },
              { n: LIVE.events, l: 'events on the calendar' },
              { n: LIVE.subscribers, l: 'people on the weekly mail' },
              { n: `${LIVE.partners} of 6`, l: 'partner places taken' },
            ].map((stat) => (
              <div key={stat.l} className="rounded-xl border border-line bg-white p-4">
                <dt className="font-display text-2xl leading-none text-ink">{stat.n}</dt>
                <dd className="mt-2 text-xs leading-snug text-ink-soft">{stat.l}</dd>
              </div>
            ))}
          </dl>

          <p className="text-sm text-ink-soft">
            If those numbers are small when you read them, good — that is the deal. You are early, and the
            price reflects it.
          </p>

          <h2 className="mt-10 font-display text-2xl text-ink">Who reads it</h2>
          <p>
            Around 65,000 people work in the institutions on our doorstep, and a good share of them live within
            walking distance of Schuman, Jourdan or Luxembourg. Add the lobbyists, the NGOs, the journalists,
            the diplomats and the families who came with them — and you have a neighbourhood full of people who
            are new, well paid, and completely without a local network.
          </p>
          <p>Three kinds of reader, all of them useful to you:</p>
          <ul className="not-prose mt-4 space-y-3">
            {[
              ['Just arrived (0–12 months).', 'Needs a doctor, a lease, a course, a plumber, a football team. Buying decisions, made fast, in English.'],
              ['Settled international (1–5 years).', 'Knows the basics, wants the good stuff: restaurants, culture, sport, weekends. Your repeat customers.'],
              ['Still planning (3–9 months out).', 'Has an offer, is choosing a commune, a school, a neighbourhood. Highest intent of all.'],
            ].map(([lead, text]) => (
              <li key={lead} className="text-sm leading-relaxed text-ink-soft">
                <strong className="text-ink">{lead}</strong> {text}
              </li>
            ))}
          </ul>

          <h2 className="mt-10 font-display text-2xl text-ink">What is for sale, and what never will be</h2>
          <p>
            This is the part we would like you to read twice, because it is the reason a place here is worth
            paying for.
          </p>

          <div className="not-prose my-6 overflow-hidden rounded-xl border border-line">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-line bg-paper-dim/60">
                  <th className="px-4 py-3 text-left font-semibold text-ink">Editorial</th>
                  <th className="px-4 py-3 text-left font-semibold text-ink">Partner</th>
                </tr>
              </thead>
              <tbody className="text-ink-soft">
                {[
                  ['Free to be in, always', 'A paid, labelled place'],
                  ['Chosen by us, checked by hand', 'Bought by you, marked as such'],
                  ["In the order we'd defend in person", 'Outside that order, in a separate block'],
                  ['Cannot be bought, moved or removed', 'Cannot change a single editorial line'],
                ].map(([left, right]) => (
                  <tr key={left} className="border-b border-line last:border-0">
                    <td className="px-4 py-3">{left}</td>
                    <td className="px-4 py-3">{right}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            We do not sell rankings, we do not sell reviews, and we do not take money to keep a competitor out
            of a category — with the one exception above, which is stated in plain language rather than hidden
            in a contract.
          </p>

          <h2 className="mt-10 font-display text-2xl text-ink">Three ways in</h2>

          <div className="not-prose mt-6 space-y-5">
            {PACKAGES.map((pkg) => (
              <div key={pkg.name} className="rounded-xl border border-line bg-white p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
                  <p className="font-display text-lg text-ink">{pkg.name}</p>
                  <p className="text-ink">
                    <span className="font-display text-xl">{pkg.price}</span>{' '}
                    <span className="text-xs text-ink-soft">{pkg.period}</span>
                    {pkg.alternative && <span className="ml-2 text-xs text-ink-soft">{pkg.alternative}</span>}
                  </p>
                </div>
                <ul className="mt-4 space-y-2">
                  {pkg.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
                      <span aria-hidden="true" className="mt-[0.45em] h-1 w-1 shrink-0 rounded-full bg-green" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {pkg.note && <p className="mt-4 text-xs italic text-ink-soft/80">{pkg.note}</p>}
              </div>
            ))}
          </div>

          <h2 className="mt-10 font-display text-2xl text-ink">Add-ons</h2>
          <div className="not-prose mt-5 space-y-4">
            {ADDONS.map((addon) => (
              <div key={addon.name} className="rounded-xl border border-line bg-white/60 p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-ink">{addon.name}</p>
                  <p className="text-sm text-ink-soft">{addon.price}</p>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink-soft">{addon.note}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-10 font-display text-2xl text-ink">What we need from you</h2>
          <p>
            One conversation, six or seven photographs, a description of what you actually do and who it is
            for, and your opening hours. We write the rest. If your photos are bad we will say so — a bad photo
            in a guide about a good neighbourhood reflects on both of us.
          </p>

          <h2 className="mt-10 font-display text-2xl text-ink">How it goes</h2>
          <ol className="mt-4 space-y-2 text-sm leading-relaxed text-ink-soft">
            <li>A call, ten minutes. You tell us who you are trying to reach; we tell you honestly whether this is the right place for it.</li>
            <li>We send one page with the place, the price and the end date. No deck, no retainer.</li>
            <li>You pay by invoice, we build the listing within three working days.</li>
            <li>After 60 days we look at the numbers together — and if you want out, you go, without a conversation about notice periods.</li>
          </ol>

          <h2 className="mt-10 font-display text-2xl text-ink">What we do not promise</h2>
          <p>
            We do not promise a number of visitors, clicks or customers. Anyone who does, on a site this young,
            is guessing. We promise what we control: that your place is visible, labelled, correctly described,
            and that it is the only one in your category at that level. If that is not enough for you, we would
            rather tell you now than take your money and let you find out in March.
          </p>

          <h2 className="mt-10 font-display text-2xl text-ink">Questions people actually ask</h2>
          <dl className="mt-5 divide-y divide-line border-y border-line">
            {FAQ.map((item) => (
              <div key={item.q} className="py-4">
                <dt className="text-sm font-semibold text-ink">{item.q}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <p className="kicker">Talk to us</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Ask for the editor. Ten minutes is enough to know whether this is right for you.
            </p>
            <a href={`mailto:${contactEmail}?subject=Partner%20place`} className="btn btn-primary mt-5 w-full">
              Email about a partner place
            </a>
            <a
              href={`mailto:${contactEmail}`}
              className="mt-3 block break-words text-center text-xs text-ink-soft hover:text-ink"
            >
              {contactEmail}
            </a>
            <p className="mt-3 text-center text-xs text-ink-soft/70">
              We answer within two working days, whether you buy something or not.
            </p>
          </div>

          <div className="rounded-xl border border-line bg-white/60 p-6">
            <p className="kicker">Before you ask</p>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-ink-soft">
              <li>Six founding places, one per category.</li>
              <li>Being listed stays free, forever.</li>
              <li>No traffic guarantees, ever.</li>
              <li>Out after three months, no argument.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-line bg-white/60 p-6">
            <p className="kicker">Read first</p>
            <p className="mt-3 text-xs leading-relaxed text-ink-soft">
              How we keep editorial and paid apart is written down on the about page, in public.
            </p>
            <Link to="/about#partners" className="mt-3 inline-block text-xs font-semibold text-green hover:underline">
              The two-track rule
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
