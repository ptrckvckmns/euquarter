-- Partner placements.
--
-- The two-track rule (see /about#partners): a listing is either editorial or
-- paid, and a paid tier NEVER affects the editorial sort order. The API keeps
-- paid listings in a separate query, and the UI renders them in their own
-- labelled block.
--
-- A NULL partner_tier means a plain editorial listing — which is what almost
-- every row will be, and what will stay true forever.

ALTER TABLE listings ADD COLUMN partner_tier TEXT
  CHECK (partner_tier IS NULL OR partner_tier IN ('featured', 'founding', 'exclusive'));

ALTER TABLE listings ADD COLUMN partner_since TEXT;

CREATE INDEX IF NOT EXISTS idx_listings_partner_tier ON listings (partner_tier);

-- Editorial listings must never be sorted by partner_tier. Verify after any
-- query change:
--   SELECT slug FROM listings WHERE partner_tier IS NOT NULL;
