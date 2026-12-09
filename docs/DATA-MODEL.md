# Data model

One D1 database serves the website, the app and the spreadsheet round-trips. Schema source of truth:
`db/migrations/0001_init.sql`.

## Core tables

### `listings` — the directory
Bars, restaurants, wellbeing, real estate, finance & insurance, shops, family, culture, community.

| Column | Notes |
| --- | --- |
| `slug` | **Stable primary key for humans and spreadsheets.** Unique. Used for upserts, URLs and relations |
| `category_slug` → `categories.slug` | Required. Validated on import |
| `neighborhood_slug` → `neighborhoods.slug` | Optional. Validated on import |
| `name`, `tagline`, `description` | Content |
| `address`, `postal_code`, `municipality` | Location text |
| `lat`, `lng` | Optional, range-checked (-90..90 / -180..180) |
| `website`, `email`, `phone`, `instagram`, `facebook` | Contact. URLs must be http(s) or `/images/…`; `javascript:` is stripped |
| `price_range` | `€`, `€€`, `€€€` |
| `hours` | JSON object keyed by `mon`…`sun`. Import also accepts `mon=12:00-23:00; tue=…` and normalises it |
| `languages` | Comma separated, e.g. `EN,FR,NL` |
| `tags` | Comma separated, searchable |
| `image_url` | `/images/…` or absolute URL |
| `status` | `published` \| `draft` \| `archived`. Only `published` appears publicly |
| `featured` | `0`/`1` — shows as a "neighbour's pick" |
| `is_sample` | `1` for seeded placeholders; purge with `DELETE FROM listings WHERE is_sample = 1` |

### `events` — what's on
Clubs, classes, garage sales, rugby screenings, language exchanges.

| Column | Notes |
| --- | --- |
| `slug` | Unique, used for upserts |
| `start_at`, `end_at` | ISO 8601 UTC. Spreadsheet formats like `2026-03-05 19:30` are converted |
| `recurrence` | Free text: `weekly on Thursday`, `every third Thursday` |
| `listing_slug` → `listings.slug` | Optional link to a venue (set to NULL if the listing is removed) |
| `status`, `featured`, `is_sample` | As above |

### `submissions` — the inbox
Everything sent from the "Share a project" form: `kind` is `listing` \| `event` \| `contact` \| `correction`.
`status`: `new` → `in_review` → `accepted` \| `rejected` \| `spam`. `payload` holds structured suggestions as JSON.
Spam protection is a honeypot field (`website_hp`) plus server-side email validation.

### `subscribers` — newsletter
`email` is unique and case-insensitive; re-subscribing after an unsubscribe clears `unsubscribed_at`.
`interests` stores category slugs as a comma-separated list. `consent` is recorded explicitly (GDPR-friendly).

## Reference & configuration

- **`categories`** — 9 seeded rows with EN/FR/NL names, icon key and brand colour. Editable via `POST /api/admin/categories`.
- **`neighborhoods`** — 8 seeded rows (Place du Luxembourg, Schuman, Jourdan, Ixelles, Etterbeek, Saint-Josse,
  City Centre, elsewhere), each with approximate lat/lng.
- **`settings`** — key/value store for the editable welcome copy (`hero_title`, `intro_body`, `about_body`,
  `contact_email`, …). Edited under **Admin → Site copy**.

## View

`v_listings` joins listings with category and neighbourhood names — convenient for ad-hoc SQL and reporting.

## Integrity rules

- Relations use `slug` with `ON UPDATE CASCADE`, so a renamed slug propagates instead of orphaning rows.
- `PRAGMA foreign_keys = ON` is set in the migration.
- Imports validate every row against the live taxonomy **before** writing; unknown category/neighbourhood slugs
  are errors, not silent inserts.

## Export/import contract

`shared/types.ts` → `DATASET_COLUMNS` defines column order for `listings`, `events`, `submissions`, `subscribers`.
The same list drives CSV export, XLSX export, the blank template and the import parser, so a spreadsheet edited
by an editor will always round-trip. `created_at` and `id` are never overwritten by an import.
