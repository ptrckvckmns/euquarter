# The EU Quarter

A welcoming guide to the European Quarter in Brussels — the best activities, finance & insurance tips, real
estate, wellbeing, bars, pubs and restaurants around **Place du Luxembourg, Square Schuman and Square Jourdan**,
extended to the city centre, Saint-Josse, Ixelles, Etterbeek and beyond.

Built as one codebase that serves **both the website and the app**, backed by a database that is
**exportable and importable as CSV or XLSX**, hosted on **Cloudflare**.

---

## What is in the repo

| Path | What it holds |
| --- | --- |
| `src/` | React + TypeScript frontend (home, directory, listing detail, events, about, share, admin) |
| `worker/` | Cloudflare Worker API (Hono) — public reads, form intake, admin CRUD, CSV/XLS import-export |
| `shared/` | Types + CSV helpers shared by the Worker, the browser and the CLI scripts |
| `db/migrations/` | D1 schema (`0001_init.sql`) — listings, events, submissions, subscribers, taxonomy, settings |
| `db/seed.sql` | Reference data (9 categories, 8 neighbourhoods, your welcome copy) + clearly-flagged sample rows |
| `public/images/` | **The images folder.** `hero.svg`, `favicon.svg`, `icons/`, `placeholders/` — all original line art, no stock licensing risk |
| `scripts/` | `make-placeholders.mjs` (regenerate artwork), `sync.mjs` (CLI export/import in CSV & XLSX) |
| `.github/workflows/` | CI (typecheck + build) and Cloudflare deploy |

## Quick start

```bash
npm install
cp .dev.vars.example .dev.vars       # then set ADMIN_TOKEN (min 16 chars)

npm run db:migrate:local             # create the local D1 database
npm run db:seed:local                # taxonomy + welcome copy + sample entries

npm run build && npm run worker      # http://localhost:8787
```

For hot-reload frontend development, run `npm run worker` in one terminal and `npm run dev` in another
(Vite proxies `/api` to port 8787).

- Site → `/`
- Admin → `/admin` (paste the token from `.dev.vars`)
- API index → `/api`

## The two interfaces

**Website & app are the same build.** The SPA is served by the Worker, so it works identically in a browser and
inside a native shell (Capacitor/Cordova). For a native build, set `VITE_API_BASE_URL` to the deployed Worker URL
and point the shell at `dist/`. `public/manifest.webmanifest` makes it installable as a PWA immediately.

**Data model** (see `docs/DATA-MODEL.md`): `listings` (the directory), `events` (what's on), `submissions`
(the inbox from the "Share a project" form), `subscribers` (newsletter), plus `categories` / `neighborhoods`
as editable taxonomy and `settings` for the welcome copy.

## Import / export — the spreadsheet workflow

Every table round-trips through CSV and XLSX. Editors can work in Excel and push changes back.

```bash
# Pull the current directory into a spreadsheet
node scripts/sync.mjs export listings --out listings.xlsx
node scripts/sync.mjs export subscribers --out subscribers.csv

# Validate, then write an edited file back
node scripts/sync.mjs import listings --file listings.xlsx --dry-run
node scripts/sync.mjs import listings --file listings.xlsx
```

In the browser: **/admin → Import / export**. Upload CSV/XLSX, get a row-by-row error preview before anything is
written. Rows are matched on `slug` — existing entries update, new ones are created. Unknown category or
neighbourhood slugs are rejected rather than silently invented.

Column order is defined once in `shared/types.ts` (`DATASET_COLUMNS`) and shared by export, import and templates.

## Deploying to Cloudflare

See `docs/DEPLOY.md`. In short:

```bash
npx wrangler login
npx wrangler d1 create euquarter-db        # paste database_id into wrangler.jsonc
npx wrangler d1 migrations apply euquarter-db --remote
npx wrangler d1 execute euquarter-db --remote --file=./db/seed.sql
npx wrangler secret put ADMIN_TOKEN
npm run deploy
```

## Before launch

The seeded listings and events are **fictional placeholders** (`is_sample = 1`) so the layout has something to
show. Replace them with real entries, then clear the samples:

```bash
npx wrangler d1 execute euquarter-db --remote --command="DELETE FROM events WHERE is_sample=1; DELETE FROM listings WHERE is_sample=1;"
```

Also: set a real `contact_email` under **Admin → Site copy**, and put genuine photography in `public/images/`.
