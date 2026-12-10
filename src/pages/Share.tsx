import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '@/lib/api';
import { useMeta } from '@/lib/meta';

type Kind = 'listing' | 'event' | 'contact' | 'correction';

const KINDS: { value: Kind; label: string; hint: string }[] = [
  { value: 'listing', label: 'A place or service', hint: 'A bar, shop, studio, agency, doctor…' },
  { value: 'event', label: 'An event or club', hint: 'A class, team, meet-up, garage sale…' },
  { value: 'correction', label: 'A correction', hint: 'Something on the site is out of date' },
  { value: 'contact', label: 'Just say hello', hint: 'Ideas, questions, volunteering' },
];

export default function Share() {
  const { categories, neighborhoods } = useMeta();
  const [kind, setKind] = useState<Kind>('listing');
  const [form, setForm] = useState({
    name: '', email: '', phone: '', subject: '', message: '',
    category_slug: '', neighborhood_slug: '', website_hp: '',
  });
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (window.location.hash === '#newsletter') {
      document.getElementById('newsletter')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const update = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setState('sending');
    setError(null);

    try {
      await api.submit({
        kind,
        name: form.name,
        email: form.email,
        phone: form.phone,
        subject: form.subject,
        message: form.message,
        website_hp: form.website_hp,
        payload: {
          category_slug: form.category_slug || null,
          neighborhood_slug: form.neighborhood_slug || null,
        },
        source: 'website',
      });
      setState('sent');
      setForm({ name: '', email: '', phone: '', subject: '', message: '', category_slug: '', neighborhood_slug: '', website_hp: '' });
    } catch (err) {
      setState('error');
      setError((err as Error).message);
    }
  };

  return (
    <>
      <section className="border-b border-line bg-paper-dim/50">
        <div className="wrap py-14 md:py-20">
          <p className="kicker">Share a project</p>
          <h1 className="mt-3 max-w-2xl text-4xl leading-tight text-ink sm:text-5xl">
            The guide only works if neighbours fill it in.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft">
            Suggest a place, an activity or an event — or send us a correction. Everything is read by a human
            before it appears on the site.
          </p>
        </div>
      </section>

      <div className="wrap grid gap-12 py-12 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          {state === 'sent' ? (
            <div className="card p-8 text-center">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-green/10 text-green">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m5 13 4 4L19 7" />
                </svg>
              </div>
              <h2 className="mt-4 font-display text-2xl text-ink">Thank you — it is in the queue</h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
                We go through suggestions by hand. If it is a good fit for the quarter, it will show up in the
                directory or the calendar shortly.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link to="/directory" className="btn btn-ghost">Browse the directory</Link>
                <button type="button" onClick={() => setState('idle')} className="btn btn-primary">
                  Send another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="card p-6 sm:p-8">
              <fieldset>
                <legend className="label">What are you sharing?</legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {KINDS.map((option) => (
                    <label
                      key={option.value}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                        kind === option.value ? 'border-green bg-green/5' : 'border-line hover:border-green/60'
                      }`}
                    >
                      <input
                        type="radio"
                        name="kind"
                        value={option.value}
                        checked={kind === option.value}
                        onChange={() => setKind(option.value)}
                        className="mt-0.5 h-4 w-4 accent-ink"
                      />
                      <span>
                        <span className="block text-sm font-semibold text-ink">{option.label}</span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-ink-soft/80">{option.hint}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="label">Your name</label>
                  <input id="name" value={form.name} onChange={update('name')} className="field" autoComplete="name" />
                </div>
                <div>
                  <label htmlFor="email" className="label">Email</label>
                  <input id="email" type="email" value={form.email} onChange={update('email')} className="field" autoComplete="email" />
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="category_slug" className="label">Category</label>
                  <select id="category_slug" value={form.category_slug} onChange={update('category_slug')} className="field">
                    <option value="">Not sure / other</option>
                    {categories.map((category) => (
                      <option key={category.slug} value={category.slug}>{category.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="neighborhood_slug" className="label">Neighbourhood</label>
                  <select id="neighborhood_slug" value={form.neighborhood_slug} onChange={update('neighborhood_slug')} className="field">
                    <option value="">Anywhere in the quarter</option>
                    {neighborhoods.map((hood) => (
                      <option key={hood.slug} value={hood.slug}>{hood.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="subject" className="label">Name of the place or event</label>
                <input id="subject" value={form.subject} onChange={update('subject')} className="field" />
              </div>

              <div className="mt-4">
                <label htmlFor="message" className="label">Tell us about it</label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={update('message')}
                  className="field resize-y"
                  placeholder="What is it, where is it, and why should the neighbours know?"
                />
              </div>

              {/* Honeypot — hidden from people, filled by bots. */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website_hp">Website</label>
                <input id="website_hp" tabIndex={-1} value={form.website_hp} onChange={update('website_hp')} autoComplete="off" />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button type="submit" disabled={state === 'sending'} className="btn btn-primary px-6 py-3 disabled:opacity-60">
                  {state === 'sending' ? 'Sending…' : 'Send suggestion'}
                </button>
                <p className="text-xs text-ink-soft/70">
                  We only use your email to follow up. No lists, no spam.
                </p>
              </div>

              {error && (
                <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</div>
              )}
            </form>
          )}
        </div>

        <aside className="space-y-6">
          <div id="newsletter" className="card scroll-mt-24 p-6">
            <p className="kicker">Newsletter</p>
            <h2 className="mt-2 font-display text-xl text-ink">New arrivals, new activities</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              One short email a month: what opened, what is happening, what is worth your Thursday evening.
            </p>
            <Newsletter />
          </div>

          <div className="rounded-xl border border-dashed border-line p-6">
            <p className="kicker">Prefer email?</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Write to us directly and we will pick it up from there.
            </p>
            <a href="mailto:hello@euquarter.example" className="mt-3 block text-sm font-medium text-green hover:underline">
              hello@euquarter.example
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}

function Newsletter() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setState('sending');
    setError(null);
    try {
      await api.subscribe({ email, consent: true, source: 'website' });
      setState('done');
      setEmail('');
    } catch (err) {
      setState('error');
      setError((err as Error).message);
    }
  };

  if (state === 'done') {
    return <p className="mt-4 rounded-lg bg-green/10 p-3 text-sm text-green">You are on the list. Welcome to the quarter.</p>;
  }

  return (
    <form onSubmit={submit} className="mt-4 space-y-2">
      <label htmlFor="newsletter-email" className="sr-only">Email address</label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="you@example.com"
        className="field"
        autoComplete="email"
      />
      <button type="submit" disabled={state === 'sending'} className="btn btn-primary w-full disabled:opacity-60">
        {state === 'sending' ? 'Signing up…' : 'Subscribe'}
      </button>
      {error && <p className="text-xs text-red-700">{error}</p>}
    </form>
  );
}
