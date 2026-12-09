import type { Listing, EventItem } from '../../shared/types';
import { parseStatus, bool01, num, safeEmail, safeUrl, str } from './http';
import { slugify } from '../../shared/csv';

const LISTING_COLUMNS = [
  'slug', 'name', 'category_slug', 'neighborhood_slug', 'tagline', 'description',
  'address', 'postal_code', 'municipality', 'lat', 'lng', 'website', 'email', 'phone',
  'instagram', 'facebook', 'price_range', 'hours', 'languages', 'tags', 'image_url',
  'status', 'featured', 'verified_at',
] as const;

const EVENT_COLUMNS = [
  'slug', 'title', 'description', 'category_slug', 'listing_slug', 'venue_name', 'address',
  'municipality', 'start_at', 'end_at', 'all_day', 'recurrence', 'url', 'ticket_url',
  'price', 'organizer', 'image_url', 'status', 'featured',
] as const;

export type Row = Record<string, unknown>;

export function normalizeListing(input: Row): Listing {
  const name = str(input.name, 200) ?? 'Untitled';
  return {
    slug: str(input.slug, 120) || slugify(name),
    name,
    category_slug: str(input.category_slug, 60) ?? 'activities',
    neighborhood_slug: str(input.neighborhood_slug, 60),
    tagline: str(input.tagline, 300),
    description: str(input.description, 8000),
    address: str(input.address, 300),
    postal_code: str(input.postal_code, 20),
    municipality: str(input.municipality, 100),
    lat: num(input.lat),
    lng: num(input.lng),
    website: safeUrl(input.website),
    email: safeEmail(input.email),
    phone: str(input.phone, 40),
    instagram: str(input.instagram, 200),
    facebook: str(input.facebook, 200),
    price_range: str(input.price_range, 10),
    hours: normalizeHours(input.hours),
    languages: str(input.languages, 200),
    tags: str(input.tags, 500),
    image_url: safeUrl(input.image_url),
    status: parseStatus(input.status, 'draft'),
    featured: bool01(input.featured),
    verified_at: str(input.verified_at, 40),
  };
}

export function normalizeEvent(input: Row): EventItem {
  const title = str(input.title, 240) ?? 'Untitled event';
  const start = str(input.start_at, 40);
  return {
    slug: str(input.slug, 120) || slugify(title),
    title,
    description: str(input.description, 8000),
    category_slug: str(input.category_slug, 60),
    listing_slug: str(input.listing_slug, 120),
    venue_name: str(input.venue_name, 200),
    address: str(input.address, 300),
    municipality: str(input.municipality, 100),
    start_at: start ? toIso(start) : '',
    end_at: input.end_at ? toIso(String(input.end_at)) : null,
    all_day: bool01(input.all_day),
    recurrence: str(input.recurrence, 120),
    url: safeUrl(input.url),
    ticket_url: safeUrl(input.ticket_url),
    price: str(input.price, 60),
    organizer: str(input.organizer, 200),
    image_url: safeUrl(input.image_url),
    status: parseStatus(input.status, 'draft'),
    featured: bool01(input.featured),
  };
}

/** Accepts an ISO string or a spreadsheet date-ish string ("2026-03-04 19:30"). */
function toIso(value: string): string {
  const cleaned = value.trim().replace(' ', 'T');
  const withZone = /Z$|[+-]\d{2}:?\d{2}$/.test(cleaned) ? cleaned : `${cleaned}:00Z`.replace(':00:00Z', ':00Z');
  const date = new Date(withZone);
  if (!Number.isNaN(date.getTime())) return date.toISOString();
  const fallback = new Date(`${cleaned}T00:00:00Z`);
  return Number.isNaN(fallback.getTime()) ? '' : fallback.toISOString();
}

/** Hours may arrive as JSON, or as "mon=12:00-23:00; tue=..." from a spreadsheet. */
function normalizeHours(value: unknown): string | null {
  const raw = str(value, 2000);
  if (!raw) return null;
  if (raw.startsWith('{')) return raw;
  const out: Record<string, string> = {};
  for (const part of raw.split(/[;\n]/)) {
    const [day, ...rest] = part.split(/[=:]/);
    const key = (day ?? '').trim().toLowerCase().slice(0, 3);
    const val = rest.join(':').trim();
    if (key && val) out[key] = val;
  }
  return Object.keys(out).length ? JSON.stringify(out) : null;
}

export function validateListing(row: Listing, categories: Set<string>, hoods: Set<string>): string[] {
  const errors: string[] = [];
  if (!row.name) errors.push('name is required');
  if (!row.slug) errors.push('slug is required');
  if (!categories.has(row.category_slug)) errors.push(`unknown category_slug "${row.category_slug}"`);
  if (row.neighborhood_slug && !hoods.has(row.neighborhood_slug)) {
    errors.push(`unknown neighborhood_slug "${row.neighborhood_slug}"`);
  }
  if (row.lat !== null && (row.lat < -90 || row.lat > 90)) errors.push('lat out of range');
  if (row.lng !== null && (row.lng < -180 || row.lng > 180)) errors.push('lng out of range');
  return errors;
}

export function validateEvent(row: EventItem): string[] {
  const errors: string[] = [];
  if (!row.title) errors.push('title is required');
  if (!row.slug) errors.push('slug is required');
  if (!row.start_at) errors.push('start_at must be a valid date/time');
  if (row.end_at && row.start_at && row.end_at < row.start_at) errors.push('end_at is before start_at');
  return errors;
}

export async function upsertListings(db: D1Database, rows: Listing[]): Promise<{ inserted: number; updated: number }> {
  const placeholders = LISTING_COLUMNS.map(() => '?').join(', ');
  const updates = LISTING_COLUMNS.filter((c) => c !== 'slug')
    .map((c) => `${c} = excluded.${c}`)
    .join(', ');

  const statements = rows.map((row) =>
    db.prepare(
      `INSERT INTO listings (${LISTING_COLUMNS.join(', ')}, created_at, updated_at)
       VALUES (${placeholders}, datetime('now'), datetime('now'))
       ON CONFLICT(slug) DO UPDATE SET ${updates}, updated_at = datetime('now')`,
    ).bind(...LISTING_COLUMNS.map((column) => row[column as keyof Listing] ?? null)),
  );

  const before = await db.prepare('SELECT COUNT(*) AS c FROM listings').first<{ c: number }>();
  if (statements.length) await db.batch(statements);
  const after = await db.prepare('SELECT COUNT(*) AS c FROM listings').first<{ c: number }>();

  const inserted = Math.max(0, (after?.c ?? 0) - (before?.c ?? 0));
  return { inserted, updated: rows.length - inserted };
}

export async function upsertEvents(db: D1Database, rows: EventItem[]): Promise<{ inserted: number; updated: number }> {
  const placeholders = EVENT_COLUMNS.map(() => '?').join(', ');
  const updates = EVENT_COLUMNS.filter((c) => c !== 'slug')
    .map((c) => `${c} = excluded.${c}`)
    .join(', ');

  const statements = rows.map((row) =>
    db.prepare(
      `INSERT INTO events (${EVENT_COLUMNS.join(', ')}, created_at, updated_at)
       VALUES (${placeholders}, datetime('now'), datetime('now'))
       ON CONFLICT(slug) DO UPDATE SET ${updates}, updated_at = datetime('now')`,
    ).bind(...EVENT_COLUMNS.map((column) => row[column as keyof EventItem] ?? null)),
  );

  const before = await db.prepare('SELECT COUNT(*) AS c FROM events').first<{ c: number }>();
  if (statements.length) await db.batch(statements);
  const after = await db.prepare('SELECT COUNT(*) AS c FROM events').first<{ c: number }>();

  const inserted = Math.max(0, (after?.c ?? 0) - (before?.c ?? 0));
  return { inserted, updated: rows.length - inserted };
}

export async function loadTaxonomy(db: D1Database) {
  const [cats, hoods] = await Promise.all([
    db.prepare('SELECT slug FROM categories').all<{ slug: string }>(),
    db.prepare('SELECT slug FROM neighborhoods').all<{ slug: string }>(),
  ]);
  return {
    categories: new Set((cats.results ?? []).map((r) => r.slug)),
    hoods: new Set((hoods.results ?? []).map((r) => r.slug)),
  };
}
