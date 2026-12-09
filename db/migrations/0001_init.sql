-- The EU Quarter — initial schema
-- One database serves the website, the mobile app and CSV/XLS imports & exports.
-- Relations use human-friendly slugs so exported spreadsheets can be edited by hand.

PRAGMA foreign_keys = ON;

-- ---------------------------------------------------------------------------
-- Reference tables
-- ---------------------------------------------------------------------------

CREATE TABLE categories (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  slug        TEXT NOT NULL UNIQUE,
  name        TEXT NOT NULL,
  name_fr     TEXT,
  name_nl     TEXT,
  description TEXT,
  icon        TEXT NOT NULL DEFAULT 'sparkles',
  color       TEXT NOT NULL DEFAULT '#1f4e79',
  sort_order  INTEGER NOT NULL DEFAULT 100,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE neighborhoods (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  slug        TEXT NOT NULL UNIQUE,
  name        TEXT NOT NULL,
  description TEXT,
  lat         REAL,
  lng         REAL,
  sort_order  INTEGER NOT NULL DEFAULT 100,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ---------------------------------------------------------------------------
-- Directory: bars, restaurants, real estate, wellbeing, finance, activities …
-- ---------------------------------------------------------------------------

CREATE TABLE listings (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  slug            TEXT NOT NULL UNIQUE,
  name            TEXT NOT NULL,
  category_slug   TEXT NOT NULL REFERENCES categories(slug) ON UPDATE CASCADE,
  neighborhood_slug TEXT REFERENCES neighborhoods(slug) ON UPDATE CASCADE,
  tagline         TEXT,
  description     TEXT,
  address         TEXT,
  postal_code     TEXT,
  municipality    TEXT,
  lat             REAL,
  lng             REAL,
  website         TEXT,
  email           TEXT,
  phone           TEXT,
  instagram       TEXT,
  facebook        TEXT,
  price_range     TEXT,
  hours           TEXT,           -- JSON object: {"mon":"12:00-23:00", …}
  languages       TEXT,           -- comma separated: "EN,FR,NL"
  tags            TEXT,           -- comma separated: "terrace,vegetarian,after-work"
  image_url       TEXT,
  status          TEXT NOT NULL DEFAULT 'draft'
                  CHECK (status IN ('published', 'draft', 'archived')),
  featured        INTEGER NOT NULL DEFAULT 0 CHECK (featured IN (0, 1)),
  is_sample       INTEGER NOT NULL DEFAULT 0,
  verified_at     TEXT,
  created_at      TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at      TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX idx_listings_category  ON listings (category_slug);
CREATE INDEX idx_listings_hood      ON listings (neighborhood_slug);
CREATE INDEX idx_listings_status    ON listings (status, featured DESC, name);
CREATE INDEX idx_listings_name      ON listings (name COLLATE NOCASE);

-- ---------------------------------------------------------------------------
-- What's on: events, clubs, classes, garage sales, rugby games …
-- ---------------------------------------------------------------------------

CREATE TABLE events (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  slug            TEXT NOT NULL UNIQUE,
  title           TEXT NOT NULL,
  description     TEXT,
  category_slug   TEXT REFERENCES categories(slug) ON UPDATE CASCADE,
  listing_slug    TEXT REFERENCES listings(slug) ON UPDATE CASCADE ON DELETE SET NULL,
  venue_name      TEXT,
  address         TEXT,
  municipality    TEXT,
  start_at        TEXT NOT NULL,  -- ISO 8601 UTC
  end_at          TEXT,
  all_day         INTEGER NOT NULL DEFAULT 0 CHECK (all_day IN (0, 1)),
  recurrence      TEXT,           -- 'weekly', 'monthly', 'every 2nd Thursday' …
  url             TEXT,
  ticket_url      TEXT,
  price           TEXT,
  organizer       TEXT,
  image_url       TEXT,
  status          TEXT NOT NULL DEFAULT 'draft'
                  CHECK (status IN ('published', 'draft', 'archived')),
  featured        INTEGER NOT NULL DEFAULT 0 CHECK (featured IN (0, 1)),
  is_sample       INTEGER NOT NULL DEFAULT 0,
  created_at      TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at      TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX idx_events_start   ON events (status, start_at);
CREATE INDEX idx_events_cat     ON events (category_slug);

-- ---------------------------------------------------------------------------
-- Inbox: everything visitors send through the forms
-- ---------------------------------------------------------------------------

CREATE TABLE submissions (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  kind        TEXT NOT NULL DEFAULT 'listing'
              CHECK (kind IN ('listing', 'event', 'contact', 'correction')),
  name        TEXT,
  email       TEXT,
  phone       TEXT,
  subject     TEXT,
  message     TEXT,
  payload     TEXT,              -- JSON: structured suggestion
  status      TEXT NOT NULL DEFAULT 'new'
              CHECK (status IN ('new', 'in_review', 'accepted', 'rejected', 'spam')),
  notes       TEXT,
  source      TEXT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  reviewed_at TEXT
);

CREATE INDEX idx_submissions_status ON submissions (status, created_at DESC);

-- ---------------------------------------------------------------------------
-- Newsletter / new-arrivals list
-- ---------------------------------------------------------------------------

CREATE TABLE subscribers (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  email           TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name            TEXT,
  municipality    TEXT,
  interests       TEXT,          -- comma separated category slugs
  consent         INTEGER NOT NULL DEFAULT 1 CHECK (consent IN (0, 1)),
  source          TEXT,
  created_at      TEXT NOT NULL DEFAULT (datetime('now')),
  unsubscribed_at TEXT
);

-- ---------------------------------------------------------------------------
-- Editable site copy & settings (key/value)
-- ---------------------------------------------------------------------------

CREATE TABLE settings (
  key        TEXT PRIMARY KEY,
  value      TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ---------------------------------------------------------------------------
-- Read-only convenience view used by listings queries & CSV export
-- ---------------------------------------------------------------------------

CREATE VIEW v_listings AS
SELECT
  l.id,
  l.slug,
  l.name,
  l.category_slug,
  c.name        AS category_name,
  l.neighborhood_slug,
  n.name        AS neighborhood_name,
  l.tagline,
  l.description,
  l.address,
  l.postal_code,
  l.municipality,
  l.lat,
  l.lng,
  l.website,
  l.email,
  l.phone,
  l.instagram,
  l.facebook,
  l.price_range,
  l.hours,
  l.languages,
  l.tags,
  l.image_url,
  l.status,
  l.featured,
  l.is_sample,
  l.verified_at,
  l.created_at,
  l.updated_at
FROM listings l
LEFT JOIN categories c     ON c.slug = l.category_slug
LEFT JOIN neighborhoods n  ON n.slug = l.neighborhood_slug;
