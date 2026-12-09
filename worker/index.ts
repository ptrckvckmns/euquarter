import { Hono } from 'hono';
import type { App } from './env';
import { corsHeaders } from './lib/auth';
import { metaRoutes, listingRoutes } from './routes/public';
import { eventRoutes, formRoutes, apiRoutes } from './routes/events';
import { adminRoutes } from './routes/admin';
import { requireAdmin } from './lib/http';

const app = new Hono<App>();

/* ------------------------------ middleware ------------------------------- */

app.use('/api/*', async (c, next) => {
  const headers = corsHeaders(c.req.raw, c.env.ALLOWED_ORIGINS);
  if (c.req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }
  await next();
  for (const [key, value] of Object.entries(headers)) {
    // Don't clobber a Content-Disposition set by a download handler.
    if (!(key === 'Access-Control-Allow-Origin' && c.res.headers.has('Access-Control-Allow-Origin'))) {
      c.res.headers.set(key, value);
    }
  }
});

/* --------------------------------- routes -------------------------------- */

app.route('/api', apiRoutes);
app.route('/api', metaRoutes);
app.route('/api', listingRoutes);
app.route('/api', eventRoutes);
app.route('/api', formRoutes);

app.use('/api/admin/*', requireAdmin);
app.route('/api/admin', adminRoutes);

app.get('/api/health', (c) => c.json({ ok: true, ts: new Date().toISOString() }));

/* ------------------------- images (optional R2) -------------------------- */

/**
 * Optional image hosting. Bind an R2 bucket named IMAGES to enable uploads from
 * the admin panel; without it, editors drop files into public/images/ instead.
 */
app.put('/api/admin/images/:key', async (c) => {
  if (!c.env.IMAGES) {
    return c.json({ error: 'Image bucket not configured. Add an R2 binding named IMAGES in wrangler.jsonc.' }, 501);
  }
  const key = c.req.param('key').replace(/[^a-zA-Z0-9._-]/g, '');
  const contentType = c.req.header('Content-Type') ?? '';
  if (!/^image\/(png|jpe?g|webp|avif|svg\+xml)$/.test(contentType)) {
    return c.json({ error: 'Only PNG, JPEG, WebP, AVIF or SVG images are accepted' }, 415);
  }
  const body = await c.req.arrayBuffer();
  if (body.byteLength > 8 * 1024 * 1024) {
    return c.json({ error: 'Image must be smaller than 8 MB' }, 413);
  }
  await c.env.IMAGES.put(key, body, { httpMetadata: { contentType } });
  return c.json({ url: `/images/${key}` });
});

app.get('/images/*', async (c) => {
  if (!c.env.IMAGES) return c.notFound();
  const key = c.req.path.replace('/images/', '');
  const object = await c.env.IMAGES.get(key);
  if (!object) return c.notFound();
  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set('ETag', object.httpEtag);
  headers.set('Cache-Control', 'public, max-age=604800');
  return new Response(object.body, { headers });
});

/* ------------------------------ error handling ---------------------------- */

app.onError((err, c) => {
  console.error('Unhandled error', err);
  return c.json({ error: 'Something went wrong on our side' }, 500);
});

app.notFound((c) => c.json({ error: 'Not found' }, 404));

export default app;
