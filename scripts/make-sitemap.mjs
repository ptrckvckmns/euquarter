#!/usr/bin/env node
/**
 * Regenerate public/sitemap.xml from the route list and the guide chapters.
 *
 * Run after adding a guide chapter:  npm run sitemap
 * The guide is data-driven, so this keeps the sitemap honest instead of
 * letting a hand-written file drift.
 */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const ORIGIN = 'https://euquarter.eu';
const TODAY = new Date().toISOString().slice(0, 10);

// Kept in sync with src/content/guide/index.ts by the smoke test in build.
const CHAPTERS = [
  'moving',
  'administration',
  'housing',
  'insurance',
  'taxes',
  'money-and-daily-life',
  'public-transport',
  'cars-and-bikes',
  'schools',
  'languages',
  'links-and-news',
];

const staticPages = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/directory', priority: '0.9', changefreq: 'daily' },
  { path: '/events', priority: '0.8', changefreq: 'daily' },
  { path: '/guide', priority: '0.9', changefreq: 'monthly' },
  { path: '/about', priority: '0.5', changefreq: 'yearly' },
  { path: '/advertise', priority: '0.6', changefreq: 'monthly' },
  { path: '/share', priority: '0.6', changefreq: 'monthly' },
];

const entries = [
  ...staticPages.map((page) => ({ ...page, loc: `${ORIGIN}${page.path === '/' ? '' : page.path}` })),
  ...CHAPTERS.map((slug) => ({
    loc: `${ORIGIN}/guide/${slug}`,
    priority: '0.8',
    changefreq: 'monthly',
  })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

await writeFile(join(ROOT, 'public/sitemap.xml'), xml, 'utf8');
console.log(`Wrote ${entries.length} URLs to public/sitemap.xml`);
