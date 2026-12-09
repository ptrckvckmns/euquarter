import { Hono } from 'hono';
import type { App } from '../env';
import { json, intParam, str } from '../lib/http';

export const metaRoutes = new Hono<App>();

/** Everything the app/site needs to boot: taxonomy + editable copy. */
metaRoutes.get('/meta', async (c) => {
  const [categories, neighborhoods, settingsRows] = await Promise.all([
    c.env.DB.prepare(
      'SELECT slug, name, name_fr, name_nl, description, icon, color, sort_order FROM categories ORDER BY sort_order, name',
    ).all(),
    c.env.DB.prepare(
      'SELECT slug, name, description, lat, lng, sort_order FROM neighborhoods ORDER BY sort_order, name',
    ).all(),
    c.env.DB.prepare('SELECT key, value FROM settings').all(),
  ]);

  const settings: Record<string, string> = {};
  for (const row of (settingsRows.results ?? []) as { key: string; value: string }[]) {
    settings[row.key] = row.value;
  }

  return json(c, {
    site_name: c.env.SITE_NAME ?? 'The EU Quarter',
    categories: categories.results ?? [],
    neighborhoods: neighborhoods.results ?? [],
    settings,
  });
});

export const listingRoutes = new Hono<App>();

listingRoutes.get('/listings', async (c) => {
  const q = str(c.req.query('q'), 100);
  const category = str(c.req.query('category'), 60);
  const neighborhood = str(c.req.query('neighborhood'), 60);
  const featured = c.req.query('featured');
  const limit = intParam(c.req.query('limit'), 60, 1, 200);
  const offset = intParam(c.req.query('offset'), 0, 0, 100000);

  const where: string[] = ["l.status = 'published'"];
  const binds: unknown[] = [];

  if (category) {
    where.push('l.category_slug = ?');
    binds.push(category);
  }
  if (neighborhood) {
    where.push('l.neighborhood_slug = ?');
    binds.push(neighborhood);
  }
  if (featured === '1' || featured === 'true') {
    where.push('l.featured = 1');
  }
  if (q) {
    where.push('(l.name LIKE ? OR l.tagline LIKE ? OR l.description LIKE ? OR l.tags LIKE ?)');
    const like = `%${q}%`;
    binds.push(like, like, like, like);
  }

  const clause = where.join(' AND ');
  const [rows, total] = await Promise.all([
    c.env.DB.prepare(
      `SELECT l.*, c.name AS category_name, n.name AS neighborhood_name
       FROM listings l
       LEFT JOIN categories c ON c.slug = l.category_slug
       LEFT JOIN neighborhoods n ON n.slug = l.neighborhood_slug
       WHERE ${clause}
       ORDER BY l.featured DESC, l.name COLLATE NOCASE
       LIMIT ? OFFSET ?`,
    ).bind(...binds, limit, offset).all(),
    c.env.DB.prepare(`SELECT COUNT(*) AS count FROM listings l WHERE ${clause}`)
      .bind(...binds).first<{ count: number }>(),
  ]);

  return json(c, { data: rows.results ?? [], total: total?.count ?? 0, limit, offset });
});

listingRoutes.get('/listings/:slug', async (c) => {
  const slug = c.req.param('slug');
  const row = await c.env.DB.prepare(
    `SELECT l.*, c.name AS category_name, n.name AS neighborhood_name
     FROM listings l
     LEFT JOIN categories c ON c.slug = l.category_slug
     LEFT JOIN neighborhoods n ON n.slug = l.neighborhood_slug
     WHERE l.slug = ? AND l.status = 'published'`,
  ).bind(slug).first();

  if (!row) return c.json({ error: 'Not found' } as never, 404 as never);

  const nearby = await c.env.DB.prepare(
    `SELECT slug, name, category_slug, neighborhood_slug, tagline, image_url
     FROM listings
     WHERE status = 'published' AND category_slug = ? AND slug != ?
     ORDER BY featured DESC, name LIMIT 3`,
  ).bind((row as { category_slug: string }).category_slug, slug).all();

  return json(c, { data: row, related: nearby.results ?? [] });
});
