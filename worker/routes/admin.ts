import { Hono } from 'hono';
import type { App } from '../env';
import { badRequest, intParam, json, notFound, num, str } from '../lib/http';
import {
  loadTaxonomy, normalizeEvent, normalizeListing, upsertEvents, upsertListings,
  validateEvent, validateListing, type Row,
} from '../lib/repo';
import { DATASET_COLUMNS, type DatasetName } from '../../shared/types';
import { toCsv, parseCsv, slugify } from '../../shared/csv';

export const adminRoutes = new Hono<App>();

const DATASETS: DatasetName[] = ['listings', 'events', 'submissions', 'subscribers'];

function isDataset(value: string): value is DatasetName {
  return (DATASETS as string[]).includes(value);
}

/* ------------------------------- dashboard ------------------------------- */

adminRoutes.get('/stats', async (c) => {
  const one = async (sql: string) =>
    (await c.env.DB.prepare(sql).first<{ c: number }>())?.c ?? 0;

  const [listings, published, events, newSubs, newMessages] = await Promise.all([
    one('SELECT COUNT(*) AS c FROM listings'),
    one("SELECT COUNT(*) AS c FROM listings WHERE status = 'published'"),
    one('SELECT COUNT(*) AS c FROM events'),
    one("SELECT COUNT(*) AS c FROM submissions WHERE status = 'new'"),
    one('SELECT COUNT(*) AS c FROM subscribers'),
  ]);

  return json(c, { listings, published, events, submissions_new: newSubs, subscribers: newMessages });
});

/* -------------------------------- listings ------------------------------- */

adminRoutes.get('/listings', async (c) => {
  const q = str(c.req.query('q'), 100);
  const status = str(c.req.query('status'), 20);
  const limit = intParam(c.req.query('limit'), 100, 1, 500);
  const offset = intParam(c.req.query('offset'), 0, 0, 100000);

  const where: string[] = ['1 = 1'];
  const binds: unknown[] = [];
  if (q) {
    where.push('(l.name LIKE ? OR l.slug LIKE ? OR l.tags LIKE ?)');
    const like = `%${q}%`;
    binds.push(like, like, like);
  }
  if (status && ['published', 'draft', 'archived'].includes(status)) {
    where.push('l.status = ?');
    binds.push(status);
  }

  const clause = where.join(' AND ');
  const rows = await c.env.DB.prepare(
    `SELECT l.*, c.name AS category_name, n.name AS neighborhood_name
     FROM listings l
     LEFT JOIN categories c ON c.slug = l.category_slug
     LEFT JOIN neighborhoods n ON n.slug = l.neighborhood_slug
     WHERE ${clause}
     ORDER BY l.updated_at DESC
     LIMIT ? OFFSET ?`,
  ).bind(...binds, limit, offset).all();

  return json(c, { data: rows.results ?? [] });
});

adminRoutes.post('/listings', async (c) => {
  const body = (await c.req.json().catch(() => ({}))) as Row;
  const listing = normalizeListing(body);
  const tax = await loadTaxonomy(c.env.DB);
  const errors = validateListing(listing, tax.categories, tax.hoods);
  if (errors.length) return badRequest(c, 'Validation failed', errors);

  const result = await upsertListings(c.env.DB, [listing]);
  const saved = await c.env.DB.prepare('SELECT * FROM listings WHERE slug = ?').bind(listing.slug).first();
  return json(c, { data: saved, ...result }, 201);
});

adminRoutes.patch('/listings/:slug', async (c) => {
  const slug = c.req.param('slug');
  const existing = await c.env.DB.prepare('SELECT * FROM listings WHERE slug = ?').bind(slug).first<Row>();
  if (!existing) return notFound(c, 'Listing not found');

  const body = (await c.req.json().catch(() => ({}))) as Row;
  const merged = { ...existing, ...body, slug };
  const listing = normalizeListing(merged);
  const tax = await loadTaxonomy(c.env.DB);
  const errors = validateListing(listing, tax.categories, tax.hoods);
  if (errors.length) return badRequest(c, 'Validation failed', errors);

  await upsertListings(c.env.DB, [listing]);
  const saved = await c.env.DB.prepare('SELECT * FROM listings WHERE slug = ?').bind(slug).first();
  return json(c, { data: saved });
});

adminRoutes.delete('/listings/:slug', async (c) => {
  const slug = c.req.param('slug');
  const result = await c.env.DB.prepare("UPDATE listings SET status = 'archived', updated_at = datetime('now') WHERE slug = ?")
    .bind(slug).run();
  if (!result.meta.changes) return notFound(c, 'Listing not found');
  return json(c, { archived: slug });
});

/* --------------------------------- events -------------------------------- */

adminRoutes.get('/events', async (c) => {
  const rows = await c.env.DB.prepare(
    `SELECT e.*, c.name AS category_name
     FROM events e LEFT JOIN categories c ON c.slug = e.category_slug
     ORDER BY e.start_at DESC LIMIT 500`,
  ).all();
  return json(c, { data: rows.results ?? [] });
});

adminRoutes.post('/events', async (c) => {
  const body = (await c.req.json().catch(() => ({}))) as Row;
  const event = normalizeEvent(body);
  const errors = validateEvent(event);
  if (errors.length) return badRequest(c, 'Validation failed', errors);

  await upsertEvents(c.env.DB, [event]);
  const saved = await c.env.DB.prepare('SELECT * FROM events WHERE slug = ?').bind(event.slug).first();
  return json(c, { data: saved }, 201);
});

adminRoutes.patch('/events/:slug', async (c) => {
  const slug = c.req.param('slug');
  const existing = await c.env.DB.prepare('SELECT * FROM events WHERE slug = ?').bind(slug).first<Row>();
  if (!existing) return notFound(c, 'Event not found');

  const body = (await c.req.json().catch(() => ({}))) as Row;
  const event = normalizeEvent({ ...existing, ...body, slug });
  const errors = validateEvent(event);
  if (errors.length) return badRequest(c, 'Validation failed', errors);

  await upsertEvents(c.env.DB, [event]);
  const saved = await c.env.DB.prepare('SELECT * FROM events WHERE slug = ?').bind(slug).first();
  return json(c, { data: saved });
});

adminRoutes.delete('/events/:slug', async (c) => {
  const slug = c.req.param('slug');
  const result = await c.env.DB.prepare("UPDATE events SET status = 'archived', updated_at = datetime('now') WHERE slug = ?")
    .bind(slug).run();
  if (!result.meta.changes) return notFound(c, 'Event not found');
  return json(c, { archived: slug });
});

/* ------------------------------ submissions ------------------------------ */

adminRoutes.get('/submissions', async (c) => {
  const status = str(c.req.query('status'), 20);
  const rows = status
    ? await c.env.DB.prepare('SELECT * FROM submissions WHERE status = ? ORDER BY created_at DESC LIMIT 500').bind(status).all()
    : await c.env.DB.prepare('SELECT * FROM submissions ORDER BY created_at DESC LIMIT 500').all();
  return json(c, { data: rows.results ?? [] });
});

adminRoutes.patch('/submissions/:id', async (c) => {
  const id = Number.parseInt(c.req.param('id'), 10);
  if (!Number.isFinite(id)) return badRequest(c, 'Invalid id');
  const body = (await c.req.json().catch(() => ({}))) as Row;
  const status = str(body.status, 20);
  if (!status || !['new', 'in_review', 'accepted', 'rejected', 'spam'].includes(status)) {
    return badRequest(c, 'Invalid status');
  }
  const result = await c.env.DB.prepare(
    "UPDATE submissions SET status = ?, notes = COALESCE(?, notes), reviewed_at = datetime('now') WHERE id = ?",
  ).bind(status, str(body.notes, 2000), id).run();
  if (!result.meta.changes) return notFound(c, 'Submission not found');
  return json(c, { updated: id, status });
});

/* -------------------------------- content -------------------------------- */

adminRoutes.get('/settings', async (c) => {
  const rows = await c.env.DB.prepare('SELECT key, value FROM settings ORDER BY key').all<{ key: string; value: string }>();
  return json(c, { data: rows.results ?? [] });
});

adminRoutes.put('/settings', async (c) => {
  const body = (await c.req.json().catch(() => ({}))) as Row;
  const entries = Object.entries(body).filter(([key]) => /^[a-z0-9_]{1,60}$/i.test(key));
  if (!entries.length) return badRequest(c, 'No settings provided');

  await c.env.DB.batch(
    entries.map(([key, value]) =>
      c.env.DB.prepare(
        `INSERT INTO settings (key, value, updated_at) VALUES (?, ?, datetime('now'))
         ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')`,
      ).bind(key, str(value, 20000) ?? ''),
    ),
  );
  return json(c, { updated: entries.length });
});

adminRoutes.post('/categories', async (c) => {
  const body = (await c.req.json().catch(() => ({}))) as Row;
  const name = str(body.name, 120);
  if (!name) return badRequest(c, 'name is required');
  const slug = str(body.slug, 60) || slugify(name);
  await c.env.DB.prepare(
    `INSERT INTO categories (slug, name, name_fr, name_nl, description, icon, color, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(slug) DO UPDATE SET name = excluded.name, description = excluded.description`,
  ).bind(
    slug, name, str(body.name_fr, 120), str(body.name_nl, 120), str(body.description, 1000),
    str(body.icon, 40) ?? 'sparkles', str(body.color, 20) ?? '#1f4e79', num(body.sort_order) ?? 100,
  ).run();
  return json(c, { slug }, 201);
});

adminRoutes.post('/neighborhoods', async (c) => {
  const body = (await c.req.json().catch(() => ({}))) as Row;
  const name = str(body.name, 120);
  if (!name) return badRequest(c, 'name is required');
  const slug = str(body.slug, 60) || slugify(name);
  await c.env.DB.prepare(
    `INSERT INTO neighborhoods (slug, name, description, lat, lng, sort_order)
     VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(slug) DO UPDATE SET name = excluded.name, description = excluded.description`,
  ).bind(slug, name, str(body.description, 1000), num(body.lat), num(body.lng), num(body.sort_order) ?? 100).run();
  return json(c, { slug }, 201);
});

/* --------------------------------- export -------------------------------- */

adminRoutes.get('/export/:dataset', async (c) => {
  const dataset = c.req.param('dataset');
  if (!isDataset(dataset)) return notFound(c, 'Unknown dataset');
  const format = (c.req.query('format') ?? 'csv').toLowerCase();

  const columns = DATASET_COLUMNS[dataset];
  const table = dataset === 'listings' ? 'listings' : dataset === 'events' ? 'events' : dataset;
  const rows = await c.env.DB.prepare(`SELECT ${columns.join(', ')} FROM ${table} ORDER BY 1`).all<Row>();
  const data = rows.results ?? [];

  if (format === 'json') {
    return json(c, { dataset, count: data.length, data });
  }

  const csv = toCsv(data, columns);
  const stamp = new Date().toISOString().slice(0, 10);
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="euquarter-${dataset}-${stamp}.csv"`,
      'Cache-Control': 'no-store',
    },
  });
});

/* --------------------------------- import -------------------------------- */

/**
 * Import CSV text (or rows already parsed from XLS in the browser).
 * Body: { dataset, csv?: string, rows?: object[], dryRun?: boolean }
 */
adminRoutes.post('/import', async (c) => {
  const body = (await c.req.json().catch(() => ({}))) as {
    dataset?: string; csv?: string; rows?: Row[]; dryRun?: boolean;
  };
  const dataset = body.dataset ?? '';
  if (!isDataset(dataset)) return badRequest(c, 'Unknown dataset');
  if (dataset === 'submissions' || dataset === 'subscribers') {
    return badRequest(c, 'Only listings and events can be imported');
  }

  let rows: Row[] = Array.isArray(body.rows) ? body.rows : [];
  if (!rows.length && typeof body.csv === 'string') rows = parseCsv(body.csv);
  if (!rows.length) return badRequest(c, 'No rows found in the uploaded file');
  if (rows.length > 2000) return badRequest(c, 'Import limited to 2000 rows per request');

  const tax = await loadTaxonomy(c.env.DB);
  const report: { row: number; slug: string; errors: string[]; action: 'create' | 'update' }[] = [];

  if (dataset === 'listings') {
    const normalized = rows.map((row) => normalizeListing(row));
    normalized.forEach((listing, index) => {
      const errors = validateListing(listing, tax.categories, tax.hoods);
      report.push({ row: index + 2, slug: listing.slug, errors, action: 'create' });
    });

    if (body.dryRun) {
      return json(c, { dryRun: true, total: rows.length, errors: report.filter((r) => r.errors.length) });
    }

    const valid = normalized.filter((_, i) => report[i].errors.length === 0);
    const existing = new Set(
      (await c.env.DB.prepare('SELECT slug FROM listings').all<{ slug: string }>()).results?.map((r) => r.slug) ?? [],
    );
    report.forEach((r) => { r.action = existing.has(r.slug) ? 'update' : 'create'; });

    const result = valid.length ? await upsertListings(c.env.DB, valid) : { inserted: 0, updated: 0 };
    return json(c, {
      dataset, total: rows.length, imported: valid.length, skipped: rows.length - valid.length,
      ...result, report,
    });
  }

  const normalized = rows.map((row) => normalizeEvent(row));
  normalized.forEach((event, index) => {
    const errors = validateEvent(event);
    if (event.category_slug && !tax.categories.has(event.category_slug)) {
      errors.push(`unknown category_slug "${event.category_slug}"`);
    }
    report.push({ row: index + 2, slug: event.slug, errors, action: 'create' });
  });

  if (body.dryRun) {
    return json(c, { dryRun: true, total: rows.length, errors: report.filter((r) => r.errors.length) });
  }

  const valid = normalized.filter((_, i) => report[i].errors.length === 0);
  const existing = new Set(
    (await c.env.DB.prepare('SELECT slug FROM events').all<{ slug: string }>()).results?.map((r) => r.slug) ?? [],
  );
  report.forEach((r) => { r.action = existing.has(r.slug) ? 'update' : 'create'; });

  const result = valid.length ? await upsertEvents(c.env.DB, valid) : { inserted: 0, updated: 0 };
  return json(c, {
    dataset, total: rows.length, imported: valid.length, skipped: rows.length - valid.length,
    ...result, report,
  });
});

/** Blank spreadsheet for editors, with one example row per dataset. */
adminRoutes.get('/template/:dataset', async (c) => {
  const dataset = c.req.param('dataset');
  if (!isDataset(dataset)) return notFound(c, 'Unknown dataset');
  const columns = DATASET_COLUMNS[dataset];

  const sample: Record<DatasetName, Row> = {
    listings: {
      slug: 'example-cafe', name: 'Example Café', category_slug: 'food-drink',
      neighborhood_slug: 'place-luxembourg', tagline: 'One-line summary', description: 'Longer description',
      address: 'Place du Luxembourg 1', postal_code: '1050', municipality: 'Ixelles',
      lat: 50.8395, lng: 4.3737, website: 'https://example.com', email: 'hello@example.com',
      phone: '+32 2 000 00 00', instagram: '@example', facebook: '', price_range: '€€',
      hours: 'mon=08:00-23:00; tue=08:00-23:00', languages: 'EN,FR,NL', tags: 'terrace,after-work',
      image_url: '/images/placeholders/food-drink.svg', status: 'draft', featured: 0, verified_at: '',
    },
    events: {
      slug: 'example-event', title: 'Example Evening', description: 'What happens, who it is for',
      category_slug: 'activities', listing_slug: '', venue_name: 'Somewhere', address: 'Rue X 1',
      municipality: 'Brussels', start_at: '2026-03-05T19:00:00Z', end_at: '2026-03-05T21:00:00Z',
      all_day: 0, recurrence: 'weekly on Thursday', url: '', ticket_url: '', price: 'Free',
      organizer: 'Neighbours', image_url: '/images/placeholders/activities.svg', status: 'draft', featured: 0,
    },
    submissions: { id: '', kind: 'contact', name: '', email: '', phone: '', subject: '', message: '', status: 'new', source: '', created_at: '' },
    subscribers: { email: 'someone@example.com', name: '', municipality: '', interests: '', consent: 1, source: '', created_at: '' },
  };

  const csv = toCsv([sample[dataset]], columns);
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="euquarter-${dataset}-template.csv"`,
    },
  });
});
