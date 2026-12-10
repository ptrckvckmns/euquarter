-- Square Marie-Louise joins the neighbourhood list, the contact address moves
-- to the real mailbox, and the site copy broadens from "neighbours only" to
-- everyone the guide is actually for: neighbours, expats already here, and
-- people still planning the move.
--
-- Migrations 0001/0002 have already run on existing databases and are marked
-- applied, so their contents cannot be edited in place. Everything here is
-- therefore idempotent and safe to re-run.

PRAGMA foreign_keys = ON;

INSERT INTO neighborhoods (slug, name, description, lat, lng, sort_order) VALUES
('square-marie-louise', 'Square Marie-Louise',
 'The pond and its weeping willows, between Rue de la Loi and the Squares district — five minutes from Schuman.',
 50.8455, 4.3830, 35)
ON CONFLICT(slug) DO NOTHING;

-- ---------------------------------------------------------------------------
-- Editable copy: upsert so existing databases pick up the new wording
-- ---------------------------------------------------------------------------
INSERT INTO settings (key, value) VALUES
('hero_subtitle', 'A welcoming guide to the European Quarter — for neighbours, for expats who already live here, and for anyone planning the move. Around Luxembourg, Schuman, Jourdan and Marie-Louise.'),
('intro_body', 'On this portal you will find a listing of the best activities, finance & insurance tips, real estate, wellbeing, bars, pubs and restaurants in the neighbourhood — and especially around Square Luxembourg, Square Schuman, Square Jourdan and Square Marie-Louise, extended to the city centre, Saint-Josse, Ixelles, Etterbeek, and beyond. This guide is written for three kinds of people: those who live here and want to know their neighbourhood better, expats who have already arrived and are looking for activities, friends and the practical things nobody tells you, and anyone still planning their move who wants to know what life here actually looks like. For all of you, we post anything that is organised in the European Quarter — from garage sales to ballet classes, volleyball teams and just watching a game of rugby. We invite you to share any projects you might have in mind.'),
('contact_email', 'info@live-communication.info'),
('footer_note', 'A welcoming guide to the European Quarter, made by people who live here.')
ON CONFLICT(key) DO UPDATE SET value = excluded.value;
