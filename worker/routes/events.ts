import { Hono } from 'hono';
import type { App } from '../env';
import { badRequest, intParam, json, notFound, safeEmail, str } from '../lib/http';
import { buildSubmissionMail, buildSubscriberMail, sendNotification } from '../lib/mail';

export const eventRoutes = new Hono<App>();

/* -------------------------------- events --------------------------------- */

eventRoutes.get('/events', async (c) => {
  const upcoming = c.req.query('upcoming') !== '0';
  const category = str(c.req.query('category'), 60);
  const limit = intParam(c.req.query('limit'), 40, 1, 200);

  const where: string[] = ["status = 'published'"];
  const binds: unknown[] = [];
  if (upcoming) {
    where.push("(start_at >= datetime('now', '-1 day') OR recurrence IS NOT NULL)");
  }
  if (category) {
    where.push('category_slug = ?');
    binds.push(category);
  }

  const rows = await c.env.DB.prepare(
    `SELECT e.*, c.name AS category_name
     FROM events e LEFT JOIN categories c ON c.slug = e.category_slug
     WHERE ${where.join(' AND ')}
     ORDER BY e.featured DESC, e.start_at ASC
     LIMIT ?`,
  ).bind(...binds, limit).all();

  return json(c, { data: rows.results ?? [] });
});

eventRoutes.get('/events/:slug', async (c) => {
  const row = await c.env.DB.prepare(
    `SELECT e.*, c.name AS category_name
     FROM events e LEFT JOIN categories c ON c.slug = e.category_slug
     WHERE e.slug = ? AND e.status = 'published'`,
  ).bind(c.req.param('slug')).first();
  if (!row) return notFound(c, 'Event not found');
  return json(c, { data: row });
});

/* ------------------------- public write endpoints ------------------------ */

export const formRoutes = new Hono<App>();

/** "Share a project": listing / event / plain message. */
formRoutes.post('/submissions', async (c) => {
  const body = (await c.req.json().catch(() => ({}))) as Record<string, unknown>;
  const kind = str(body.kind, 20) ?? 'contact';
  if (!['listing', 'event', 'contact', 'correction'].includes(kind)) {
    return badRequest(c, 'Unknown kind');
  }

  const message = str(body.message, 5000);
  const name = str(body.name, 120);
  const email = safeEmail(body.email);

  if (!message && !body.payload) return badRequest(c, 'Please tell us a little about it');
  if (email === null && str(body.email, 254)) {
    return badRequest(c, 'That email address does not look right');
  }

  // Simple anti-spam: honeypot field must stay empty.
  if (str(body.website_hp, 50)) {
    return json(c, { ok: true, status: 'new' }, 201);
  }

  const payload = body.payload ? JSON.stringify(body.payload).slice(0, 8000) : null;

  const result = await c.env.DB.prepare(
    `INSERT INTO submissions (kind, name, email, phone, subject, message, payload, source)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
  ).bind(
    kind, name, email, str(body.phone, 40), str(body.subject, 200),
    message, payload, str(body.source, 60),
  ).run();

  // Notify by mail, but never let a mail failure fail the submission: the row
  // above is the record, this is only the alert. Not awaited so the visitor is
  // not kept waiting on Cloudflare's mail queue, and so a throwing binding can
  // never turn a saved suggestion into a 500 in the browser.
  c.executionCtx.waitUntil(
    sendNotification(
      c.env.EMAIL,
      {
        ...buildSubmissionMail({
          kind,
          name,
          email,
          phone: str(body.phone, 40),
          subject: str(body.subject, 200),
          message,
          payload,
        }),
        // "Reply" in the inbox should reach the person who wrote in.
        replyTo: email,
      },
    ).then((result) => {
      if (!result.sent) console.error('[mail] submission notification not sent:', result.reason);
    }),
  );

  return json(c, { ok: true, id: result.meta.last_row_id, status: 'new' }, 201);
});

formRoutes.post('/subscribe', async (c) => {
  const body = (await c.req.json().catch(() => ({}))) as Record<string, unknown>;
  const email = safeEmail(body.email);
  if (!email) return badRequest(c, 'A valid email address is required');
  if (body.consent === false) return badRequest(c, 'Consent is required');

  await c.env.DB.prepare(
    `INSERT INTO subscribers (email, name, municipality, interests, consent, source)
     VALUES (?, ?, ?, ?, 1, ?)
     ON CONFLICT(email) DO UPDATE SET
       name = COALESCE(excluded.name, subscribers.name),
       municipality = COALESCE(excluded.municipality, subscribers.municipality),
       interests = COALESCE(excluded.interests, subscribers.interests),
       unsubscribed_at = NULL`,
  ).bind(
    email, str(body.name, 120), str(body.municipality, 100), str(body.interests, 500), str(body.source, 60) ?? 'website',
  ).run();

  c.executionCtx.waitUntil(
    sendNotification(
      c.env.EMAIL,
      buildSubscriberMail({
        email,
        name: str(body.name, 120),
        municipality: str(body.municipality, 100),
        interests: str(body.interests, 500),
      }),
    ).then((result) => {
      if (!result.sent) console.error('[mail] subscriber notification not sent:', result.reason);
    }),
  );

  return json(c, { ok: true });
});

/** Machine-readable index so the mobile app can discover endpoints. */
export const apiRoutes = new Hono<App>();

apiRoutes.get('/', (c) =>
  json(c, {
    name: 'The EU Quarter API',
    version: '1.0.0',
    endpoints: {
      meta: '/api/meta',
      listings: '/api/listings?q=&category=&neighborhood=&featured=1&limit=&offset=',
      listing: '/api/listings/:slug',
      events: '/api/events?upcoming=1&category=&limit=',
      event: '/api/events/:slug',
      submissions: 'POST /api/submissions',
      subscribe: 'POST /api/subscribe',
      admin: {
        stats: '/api/admin/stats',
        listings: '/api/admin/listings',
        events: '/api/admin/events',
        submissions: '/api/admin/submissions',
        settings: '/api/admin/settings',
        export: '/api/admin/export/:dataset?format=csv|json',
        import: 'POST /api/admin/import',
        template: '/api/admin/template/:dataset',
      },
    },
  }),
);
