import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  admin, downloadExport, saveBlob, tokenStore, ApiError,
  type EventItem, type Listing, type Submission,
} from '@/lib/api';
import { useMeta } from '@/lib/meta';

type Tab = 'overview' | 'listings' | 'events' | 'submissions' | 'data' | 'content';

const TABS: { id: Tab; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'listings', label: 'Listings' },
  { id: 'events', label: 'Events' },
  { id: 'submissions', label: 'Inbox' },
  { id: 'data', label: 'Import / export' },
  { id: 'content', label: 'Site copy' },
];

export default function Admin() {
  const [token, setToken] = useState(tokenStore.get());
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>('overview');

  useEffect(() => {
    if (!token) { setChecking(false); return; }
    admin
      .verify()
      .then(() => setAuthed(true))
      .catch(() => { setAuthed(false); tokenStore.clear(); })
      .finally(() => setChecking(false));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const signIn = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    tokenStore.set(token.trim());
    try {
      await admin.verify();
      setAuthed(true);
    } catch (err) {
      tokenStore.clear();
      const failure = err as ApiError;
      setError(failure.status === 401 ? 'That token was not accepted.' : failure.message);
      setAuthed(false);
    }
  };

  if (checking) {
    return <div className="wrap py-24 text-center text-sm text-ink-soft">Checking your session…</div>;
  }

  if (!authed) {
    return (
      <div className="wrap flex min-h-[60vh] items-center justify-center py-16">
        <form onSubmit={signIn} className="card w-full max-w-sm p-8">
          <p className="kicker">Editors only</p>
          <h1 className="mt-2 font-display text-2xl text-ink">Sign in</h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            Paste the admin token you were given. It is stored in this browser only.
          </p>
          <label htmlFor="token" className="label mt-6">Admin token</label>
          <input
            id="token"
            type="password"
            value={token}
            onChange={(event) => setToken(event.target.value)}
            className="field"
            autoComplete="current-password"
            required
          />
          {error && <p className="mt-3 text-xs text-red-700">{error}</p>}
          <button type="submit" className="btn btn-primary mt-5 w-full">Continue</button>
          <p className="mt-4 text-[0.7rem] leading-relaxed text-ink-soft/70">
            Locally this is the <code className="rounded bg-paper-dim px-1">ADMIN_TOKEN</code> from
            <code className="rounded bg-paper-dim px-1"> .dev.vars</code>. In production it is a Worker secret.
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="wrap py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="kicker">Editorial dashboard</p>
          <h1 className="mt-2 font-display text-3xl text-ink">The EU Quarter</h1>
        </div>
        <button
          type="button"
          onClick={() => { tokenStore.clear(); setAuthed(false); setToken(''); }}
          className="btn btn-ghost"
        >
          Sign out
        </button>
      </div>

      <nav className="mt-8 flex gap-1 overflow-x-auto border-b border-line pb-px" aria-label="Admin sections">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`whitespace-nowrap rounded-t-lg px-4 py-2.5 text-sm font-medium transition-colors ${
              tab === item.id ? 'border-b-2 border-ink text-ink' : 'text-ink-soft hover:text-ink'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-8">
        {tab === 'overview' && <Overview />}
        {tab === 'listings' && <Listings />}
        {tab === 'events' && <EventsTab />}
        {tab === 'submissions' && <Submissions />}
        {tab === 'data' && <DataTab />}
        {tab === 'content' && <ContentTab />}
      </div>
    </div>
  );
}

/* -------------------------------- overview -------------------------------- */

function Overview() {
  const [stats, setStats] = useState<{ listings: number; published: number; events: number; submissions_new: number; subscribers: number } | null>(null);

  useEffect(() => { admin.stats().then(setStats).catch(() => {}); }, []);

  const cards = [
    { label: 'Listings', value: stats?.listings, hint: `${stats?.published ?? 0} published` },
    { label: 'Events', value: stats?.events, hint: 'all statuses' },
    { label: 'New messages', value: stats?.submissions_new, hint: 'waiting for review' },
    { label: 'Subscribers', value: stats?.subscribers, hint: 'newsletter' },
  ];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="card p-5">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink-soft/70">{card.label}</p>
            <p className="mt-2 font-display text-3xl text-ink">{card.value ?? '–'}</p>
            <p className="mt-1 text-xs text-ink-soft/70">{card.hint}</p>
          </div>
        ))}
      </div>

      <div className="card mt-6 p-6">
        <h2 className="font-display text-xl text-ink">Everyday workflow</h2>
        <ol className="mt-4 space-y-3 text-sm leading-relaxed text-ink-soft">
          <li><span className="font-semibold text-ink">1.</span> Open <em>Inbox</em> and review what neighbours sent.</li>
          <li><span className="font-semibold text-ink">2.</span> Add or edit the entry under <em>Listings</em> or <em>Events</em>.</li>
          <li><span className="font-semibold text-ink">3.</span> Use <em>Import / export</em> to bulk-edit in Excel and re-upload.</li>
          <li><span className="font-semibold text-ink">4.</span> Update the welcome text under <em>Site copy</em>.</li>
        </ol>
      </div>
    </>
  );
}

/* -------------------------------- listings ------------------------------- */

const EMPTY_LISTING: Partial<Listing> = {
  slug: '', name: '', category_slug: 'activities', neighborhood_slug: '', tagline: '', description: '',
  address: '', postal_code: '', municipality: '', website: '', email: '', phone: '', price_range: '',
  hours: '', languages: '', tags: '', image_url: '', status: 'draft', featured: 0,
};

function Listings() {
  const { categories, neighborhoods } = useMeta();
  const [rows, setRows] = useState<(Listing & { category_name?: string })[]>([]);
  const [query, setQuery] = useState('');
  const [draft, setDraft] = useState<Partial<Listing> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    admin.listings({ q: query || undefined, limit: 300 }).then((r) => setRows(r.data)).catch(() => {});
  }, [query]);

  useEffect(() => { load(); }, [load]);

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft) return;
    setSaving(true);
    setError(null);
    try {
      await admin.saveListing(draft, isNew);
      setDraft(null);
      load();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const archive = async (slug: string) => {
    if (!window.confirm(`Archive “${slug}”? It will disappear from the public site.`)) return;
    await admin.archiveListing(slug).catch(() => {});
    load();
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_minmax(0,26rem)]">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search listings"
            className="field max-w-xs"
            aria-label="Search listings"
          />
          <button
            type="button"
            onClick={() => { setDraft({ ...EMPTY_LISTING }); setIsNew(true); setError(null); }}
            className="btn btn-primary ml-auto"
          >
            New listing
          </button>
        </div>

        <div className="mt-4 overflow-x-auto rounded-xl border border-line bg-white">
          <table className="w-full min-w-[38rem] text-sm">
            <thead className="bg-paper-dim/60 text-left text-[0.65rem] uppercase tracking-[0.1em] text-ink-soft/70">
              <tr>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.slug} className="border-t border-line/70">
                  <td className="px-4 py-2.5">
                    <span className="block font-medium text-ink">{row.name}</span>
                    <span className="block text-xs text-ink-soft/60">{row.slug}</span>
                  </td>
                  <td className="px-4 py-2.5 text-ink-soft">{row.category_name ?? row.category_slug}</td>
                  <td className="px-4 py-2.5">
                    <StatusPill status={row.status} />
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <button type="button" onClick={() => { setDraft(row); setIsNew(false); setError(null); }} className="text-xs font-semibold text-green hover:underline">
                      Edit
                    </button>
                    <button type="button" onClick={() => archive(row.slug)} className="ml-3 text-xs text-ink-soft/60 hover:text-red-700">
                      Archive
                    </button>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={4} className="px-4 py-10 text-center text-sm text-ink-soft/70">No listings yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {draft && (
        <form onSubmit={save} className="card h-fit p-6 xl:sticky xl:top-24">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg text-ink">{isNew ? 'New listing' : 'Edit listing'}</h2>
            <button type="button" onClick={() => setDraft(null)} className="text-xs text-ink-soft hover:text-ink">Close</button>
          </div>

          <div className="mt-4 space-y-3">
            <Field label="Name" value={draft.name} onChange={(v) => setDraft({ ...draft, name: v })} required />
            <Field label="Slug" value={draft.slug} onChange={(v) => setDraft({ ...draft, slug: v })} hint="Leave blank to generate from the name" />

            <div>
              <label className="label">Category</label>
              <select
                value={draft.category_slug ?? ''}
                onChange={(event) => setDraft({ ...draft, category_slug: event.target.value })}
                className="field"
              >
                {categories.map((category) => (
                  <option key={category.slug} value={category.slug}>{category.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="label">Neighbourhood</label>
              <select
                value={draft.neighborhood_slug ?? ''}
                onChange={(event) => setDraft({ ...draft, neighborhood_slug: event.target.value })}
                className="field"
              >
                <option value="">—</option>
                {neighborhoods.map((hood) => (
                  <option key={hood.slug} value={hood.slug}>{hood.name}</option>
                ))}
              </select>
            </div>

            <Field label="Tagline" value={draft.tagline} onChange={(v) => setDraft({ ...draft, tagline: v })} />
            <Area label="Description" value={draft.description} onChange={(v) => setDraft({ ...draft, description: v })} />
            <Field label="Address" value={draft.address} onChange={(v) => setDraft({ ...draft, address: v })} />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Postcode" value={draft.postal_code} onChange={(v) => setDraft({ ...draft, postal_code: v })} />
              <Field label="Municipality" value={draft.municipality} onChange={(v) => setDraft({ ...draft, municipality: v })} />
            </div>
            <Field label="Website" value={draft.website} onChange={(v) => setDraft({ ...draft, website: v })} />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Email" value={draft.email} onChange={(v) => setDraft({ ...draft, email: v })} />
              <Field label="Phone" value={draft.phone} onChange={(v) => setDraft({ ...draft, phone: v })} />
            </div>
            <Field label="Tags" value={draft.tags} onChange={(v) => setDraft({ ...draft, tags: v })} hint="Comma separated" />
            <Field label="Languages" value={draft.languages} onChange={(v) => setDraft({ ...draft, languages: v })} hint="EN,FR,NL" />
            <Field label="Image URL" value={draft.image_url} onChange={(v) => setDraft({ ...draft, image_url: v })} hint="/images/… or https://…" />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Status</label>
                <select
                  value={draft.status ?? 'draft'}
                  onChange={(event) => setDraft({ ...draft, status: event.target.value as Listing['status'] })}
                  className="field"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <label className="flex items-end gap-2 pb-2 text-sm text-ink-soft">
                <input
                  type="checkbox"
                  checked={draft.featured === 1}
                  onChange={(event) => setDraft({ ...draft, featured: event.target.checked ? 1 : 0 })}
                  className="h-4 w-4 accent-ink"
                />
                Featured
              </label>
            </div>
          </div>

          {error && <p className="mt-3 text-xs text-red-700">{error}</p>}

          <button type="submit" disabled={saving} className="btn btn-primary mt-5 w-full disabled:opacity-60">
            {saving ? 'Saving…' : 'Save listing'}
          </button>
        </form>
      )}
    </div>
  );
}

/* --------------------------------- events -------------------------------- */

const EMPTY_EVENT: Partial<EventItem> = {
  slug: '', title: '', description: '', category_slug: '', venue_name: '', address: '', municipality: '',
  start_at: '', end_at: '', all_day: 0, recurrence: '', url: '', ticket_url: '', price: '', organizer: '',
  image_url: '', status: 'draft', featured: 0,
};

function EventsTab() {
  const { categories } = useMeta();
  const [rows, setRows] = useState<(EventItem & { category_name?: string })[]>([]);
  const [draft, setDraft] = useState<Partial<EventItem> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(() => {
    admin.events().then((r) => setRows(r.data)).catch(() => {});
  }, []);

  useEffect(() => { load(); }, [load]);

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft) return;
    setError(null);
    try {
      await admin.saveEvent(draft, isNew);
      setDraft(null);
      load();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_minmax(0,26rem)]">
      <div>
        <button
          type="button"
          onClick={() => { setDraft({ ...EMPTY_EVENT }); setIsNew(true); setError(null); }}
          className="btn btn-primary"
        >
          New event
        </button>

        <div className="mt-4 overflow-x-auto rounded-xl border border-line bg-white">
          <table className="w-full min-w-[34rem] text-sm">
            <thead className="bg-paper-dim/60 text-left text-[0.65rem] uppercase tracking-[0.1em] text-ink-soft/70">
              <tr>
                <th className="px-4 py-3 font-semibold">Title</th>
                <th className="px-4 py-3 font-semibold">Starts</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.slug} className="border-t border-line/70">
                  <td className="px-4 py-2.5 font-medium text-ink">{row.title}</td>
                  <td className="px-4 py-2.5 text-ink-soft">
                    {row.start_at ? new Date(row.start_at).toLocaleDateString('en-GB') : '—'}
                  </td>
                  <td className="px-4 py-2.5"><StatusPill status={row.status} /></td>
                  <td className="px-4 py-2.5 text-right">
                    <button type="button" onClick={() => { setDraft(row); setIsNew(false); setError(null); }} className="text-xs font-semibold text-green hover:underline">Edit</button>
                    <button
                      type="button"
                      onClick={async () => { await admin.archiveEvent(row.slug).catch(() => {}); load(); }}
                      className="ml-3 text-xs text-ink-soft/60 hover:text-red-700"
                    >
                      Archive
                    </button>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={4} className="px-4 py-10 text-center text-sm text-ink-soft/70">No events yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {draft && (
        <form onSubmit={save} className="card h-fit p-6 xl:sticky xl:top-24">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg text-ink">{isNew ? 'New event' : 'Edit event'}</h2>
            <button type="button" onClick={() => setDraft(null)} className="text-xs text-ink-soft hover:text-ink">Close</button>
          </div>

          <div className="mt-4 space-y-3">
            <Field label="Title" value={draft.title} onChange={(v) => setDraft({ ...draft, title: v })} required />
            <Field label="Slug" value={draft.slug} onChange={(v) => setDraft({ ...draft, slug: v })} hint="Optional" />
            <div>
              <label className="label">Category</label>
              <select value={draft.category_slug ?? ''} onChange={(event) => setDraft({ ...draft, category_slug: event.target.value })} className="field">
                <option value="">—</option>
                {categories.map((category) => (
                  <option key={category.slug} value={category.slug}>{category.name}</option>
                ))}
              </select>
            </div>
            <Area label="Description" value={draft.description} onChange={(v) => setDraft({ ...draft, description: v })} />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Starts (ISO)" value={draft.start_at} onChange={(v) => setDraft({ ...draft, start_at: v })} hint="2026-03-05T19:00:00Z" required />
              <Field label="Ends (ISO)" value={draft.end_at} onChange={(v) => setDraft({ ...draft, end_at: v })} />
            </div>
            <Field label="Venue" value={draft.venue_name} onChange={(v) => setDraft({ ...draft, venue_name: v })} />
            <Field label="Address" value={draft.address} onChange={(v) => setDraft({ ...draft, address: v })} />
            <Field label="Recurrence" value={draft.recurrence} onChange={(v) => setDraft({ ...draft, recurrence: v })} hint="weekly on Thursday" />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Price" value={draft.price} onChange={(v) => setDraft({ ...draft, price: v })} />
              <Field label="Organiser" value={draft.organizer} onChange={(v) => setDraft({ ...draft, organizer: v })} />
            </div>
            <Field label="Details URL" value={draft.url} onChange={(v) => setDraft({ ...draft, url: v })} />
            <Field label="Ticket URL" value={draft.ticket_url} onChange={(v) => setDraft({ ...draft, ticket_url: v })} />
            <div>
              <label className="label">Status</label>
              <select value={draft.status ?? 'draft'} onChange={(event) => setDraft({ ...draft, status: event.target.value as EventItem['status'] })} className="field">
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>

          {error && <p className="mt-3 text-xs text-red-700">{error}</p>}
          <button type="submit" className="btn btn-primary mt-5 w-full">Save event</button>
        </form>
      )}
    </div>
  );
}

/* ------------------------------- submissions ------------------------------ */

function Submissions() {
  const [rows, setRows] = useState<Submission[]>([]);
  const [status, setStatus] = useState('new');

  useEffect(() => { admin.submissions(status || undefined).then((r) => setRows(r.data)).catch(() => {}); }, [status]);

  const review = async (id: number, next: string) => {
    await admin.reviewSubmission(id, next).catch(() => {});
    admin.submissions(status || undefined).then((r) => setRows(r.data)).catch(() => {});
  };

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        {['new', 'in_review', 'accepted', 'rejected', 'spam', ''].map((value) => (
          <button
            key={value || 'all'}
            type="button"
            onClick={() => setStatus(value)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider ${
              status === value ? 'bg-ink text-white' : 'border border-line bg-white text-ink-soft hover:border-green'
            }`}
          >
            {value || 'all'}
          </button>
        ))}
      </div>

      <ul className="mt-5 space-y-3">
        {rows.map((row) => (
          <li key={row.id} className="card p-5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-paper-dim px-2 py-0.5 font-semibold uppercase tracking-wider text-ink-soft">{row.kind}</span>
              <StatusPill status={row.status} />
              <span className="text-ink-soft/60">{row.created_at}</span>
            </div>
            <h3 className="mt-2 font-display text-lg text-ink">{row.subject ?? '(no subject)'}</h3>
            <p className="mt-1 text-sm leading-relaxed text-ink-soft">{row.message}</p>
            <p className="mt-2 text-xs text-ink-soft/70">
              {[row.name, row.email, row.phone].filter(Boolean).join(' · ') || 'Anonymous'}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={() => row.id && review(row.id, 'accepted')} className="btn btn-ghost text-xs">Accept</button>
              <button type="button" onClick={() => row.id && review(row.id, 'in_review')} className="btn btn-ghost text-xs">In review</button>
              <button type="button" onClick={() => row.id && review(row.id, 'rejected')} className="btn btn-ghost text-xs">Reject</button>
            </div>
          </li>
        ))}
        {rows.length === 0 && (
          <li className="rounded-xl border border-dashed border-line p-10 text-center text-sm text-ink-soft/70">
            Nothing in this folder.
          </li>
        )}
      </ul>
    </>
  );
}

/* ------------------------------ import/export ----------------------------- */

type ImportReport = { total: number; imported?: number; skipped?: number; inserted?: number; updated?: number; report?: { row: number; slug: string; errors: string[] }[] };

function DataTab() {
  const [dataset, setDataset] = useState<'listings' | 'events'>('listings');
  const [report, setReport] = useState<ImportReport | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const exportAs = async (format: 'csv' | 'xlsx') => {
    setBusy(true);
    setMessage(null);
    try {
      await downloadExport(dataset, format);
      setMessage(`Exported ${dataset}.${format}`);
    } catch (err) {
      setMessage((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const template = async () => {
    const token = tokenStore.get();
    const response = await fetch(`/api/admin/template/${dataset}`, { headers: { Authorization: `Bearer ${token}` } });
    if (!response.ok) { setMessage('Could not download the template'); return; }
    saveBlob(await response.blob(), `euquarter-${dataset}-template.csv`);
  };

  const handleFile = async (file: File) => {
    setBusy(true);
    setMessage(null);
    setReport(null);
    try {
      let rows: Record<string, unknown>[];

      if (/\.(xlsx|xls)$/i.test(file.name)) {
        const XLSX = await import('xlsx');
        const book = XLSX.read(await file.arrayBuffer(), { type: 'array', cellDates: false });
        const sheet = book.Sheets[book.SheetNames[0]];
        rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, { defval: '', raw: false });
      } else {
        const { parseCsvClient } = await import('@/lib/csv-client');
        rows = parseCsvClient(await file.text());
      }

      if (!rows.length) { setMessage('That file looks empty.'); return; }

      const dry = await admin.importRows(dataset, rows, true);
      if (dry.errors?.length) {
        setReport(dry as ImportReport);
        setMessage('Fix the rows below, then upload again. Nothing was saved.');
        return;
      }

      const result = await admin.importRows(dataset, rows, false);
      setReport(result);
      setMessage(`Imported ${result.imported ?? 0} of ${result.total} rows (${result.inserted ?? 0} new, ${result.updated ?? 0} updated).`);
    } catch (err) {
      setMessage((err as Error).message);
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const failures = useMemo(() => (report?.report ?? []).filter((row) => row.errors.length > 0), [report]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section className="card p-6">
        <h2 className="font-display text-xl text-ink">Export</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Download the whole table. CSV opens in Excel, Numbers, LibreOffice and Google Sheets; XLSX is a real
          spreadsheet.
        </p>

        <div className="mt-4">
          <label className="label">Dataset</label>
          <div className="flex gap-2">
            {(['listings', 'events'] as const).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setDataset(value)}
                className={`rounded-full px-4 py-2 text-sm font-medium ${
                  dataset === value ? 'bg-ink text-white' : 'border border-line bg-white text-ink-soft hover:border-green'
                }`}
              >
                {value}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <button type="button" onClick={() => exportAs('csv')} disabled={busy} className="btn btn-primary">Download CSV</button>
          <button type="button" onClick={() => exportAs('xlsx')} disabled={busy} className="btn btn-ghost">Download XLSX</button>
          <button type="button" onClick={template} className="btn btn-ghost">Blank template</button>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-ink-soft/70">
          Subscribers and inbox messages can be exported too — by the newsletter tool from the same endpoints
          (<code className="rounded bg-paper-dim px-1">/api/admin/export/subscribers</code>).
        </p>
      </section>

      <section className="card p-6">
        <h2 className="font-display text-xl text-ink">Import</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          Upload a CSV or XLSX with the same columns as the export. Rows are matched on <code className="rounded bg-paper-dim px-1">slug</code>:
          existing entries are updated, new ones are created. You get a preview of problems before anything is written.
        </p>

        <label
          className="mt-5 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-line bg-paper-dim/30 px-6 py-10 text-center transition-colors hover:border-green"
        >
          <span className="text-sm font-medium text-ink">{busy ? 'Working…' : 'Choose a .csv, .xlsx or .xls file'}</span>
          <span className="mt-1 text-xs text-ink-soft/70">Up to 2000 rows per upload</span>
          <input
            ref={fileRef}
            type="file"
            accept=".csv,.xlsx,.xls,text/csv"
            className="sr-only"
            onChange={(event) => { const file = event.target.files?.[0]; if (file) handleFile(file); }}
          />
        </label>

        {message && (
          <p className={`mt-4 rounded-lg p-3 text-sm ${failures.length ? 'bg-amber-50 text-amber-900' : 'bg-green/10 text-green'}`}>
            {message}
          </p>
        )}

        {failures.length > 0 && (
          <div className="mt-4 max-h-56 overflow-y-auto rounded-lg border border-line">
            <table className="w-full text-xs">
              <thead className="bg-paper-dim/60 text-left uppercase tracking-wider text-ink-soft/70">
                <tr><th className="px-3 py-2">Row</th><th className="px-3 py-2">Slug</th><th className="px-3 py-2">Problem</th></tr>
              </thead>
              <tbody>
                {failures.slice(0, 100).map((row) => (
                  <tr key={`${row.row}-${row.slug}`} className="border-t border-line/60">
                    <td className="px-3 py-1.5">{row.row}</td>
                    <td className="px-3 py-1.5">{row.slug}</td>
                    <td className="px-3 py-1.5 text-red-700">{row.errors.join('; ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

/* ------------------------------- site copy -------------------------------- */

const COPY_KEYS = ['hero_kicker', 'hero_title', 'hero_subtitle', 'intro_body', 'about_body', 'about_body_2', 'contact_email', 'footer_note'];

function ContentTab() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    admin.settings().then((r) => {
      const next: Record<string, string> = {};
      for (const row of r.data) next[row.key] = row.value;
      setValues(next);
    }).catch(() => {});
  }, []);

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    try {
      await admin.saveSettings(values);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <form onSubmit={save} className="card max-w-3xl p-6">
      <h2 className="font-display text-xl text-ink">Welcome text</h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        These lines appear on the home and about pages. Changes go live immediately.
      </p>

      <div className="mt-5 space-y-4">
        {COPY_KEYS.map((key) => {
          const long = /body/.test(key);
          return (
            <div key={key}>
              <label htmlFor={key} className="label">{key.replace(/_/g, ' ')}</label>
              {long ? (
                <textarea
                  id={key}
                  rows={5}
                  value={values[key] ?? ''}
                  onChange={(event) => setValues({ ...values, [key]: event.target.value })}
                  className="field resize-y"
                />
              ) : (
                <input
                  id={key}
                  value={values[key] ?? ''}
                  onChange={(event) => setValues({ ...values, [key]: event.target.value })}
                  className="field"
                />
              )}
            </div>
          );
        })}
      </div>

      {error && <p className="mt-3 text-xs text-red-700">{error}</p>}
      <div className="mt-5 flex items-center gap-3">
        <button type="submit" className="btn btn-primary">Save copy</button>
        {saved && <span className="text-xs font-medium text-green">Saved</span>}
      </div>
    </form>
  );
}

/* --------------------------------- shared -------------------------------- */

function StatusPill({ status }: { status: string }) {
  const tone =
    status === 'published' || status === 'accepted'
      ? 'bg-green/10 text-green'
      : status === 'archived' || status === 'rejected' || status === 'spam'
        ? 'bg-ink/5 text-ink-soft/60'
        : 'bg-amber-100 text-amber-900';
  return <span className={`inline-flex rounded-full px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider ${tone}`}>{status}</span>;
}

function Field({
  label, value, onChange, hint, required,
}: {
  label: string; value: string | null | undefined; onChange: (value: string) => void; hint?: string; required?: boolean;
}) {
  const id = `f-${label.toLowerCase().replace(/[^a-z]+/g, '-')}`;
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <input
        id={id}
        value={value ?? ''}
        onChange={(event) => onChange(event.target.value)}
        className="field"
        required={required}
      />
      {hint && <p className="mt-1 text-[0.68rem] text-ink-soft/60">{hint}</p>}
    </div>
  );
}

function Area({ label, value, onChange }: { label: string; value: string | null | undefined; onChange: (value: string) => void }) {
  const id = `a-${label.toLowerCase().replace(/[^a-z]+/g, '-')}`;
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <textarea id={id} rows={4} value={value ?? ''} onChange={(event) => onChange(event.target.value)} className="field resize-y" />
    </div>
  );
}
