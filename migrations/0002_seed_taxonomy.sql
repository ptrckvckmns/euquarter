-- Taxonomie + editable copy for a fresh database.
-- Idempotent: every statement is ON CONFLICT DO NOTHING, so re-running is safe.
-- The fictional sample listings/events live in db/seed.sql and are NOT applied here.

PRAGMA foreign_keys = ON;

INSERT INTO categories (slug, name, name_fr, name_nl, description, icon, color, sort_order) VALUES
('food-drink', 'Bars, Pubs & Restaurants', 'Bars, pubs et restaurants', 'Bars, pubs en restaurants',
 'After-work terraces on Place du Luxembourg, lunch spots near Schuman, and the neighbourhood classics.', 'utensils', '#b45309', 10),
('activities', 'Activities & Clubs', 'Activités et clubs', 'Activiteiten en clubs',
 'Volleyball teams, ballet classes, running crews, rugby games and everything in between.', 'activity', '#0e7490', 20),
('wellbeing', 'Wellbeing & Health', 'Bien-être et santé', 'Welzijn en gezondheid',
 'Gyms, yoga studios, physios, therapists and English-speaking doctors.', 'heart', '#be185d', 30),
('real-estate', 'Real Estate', 'Immobilier', 'Vastgoed',
 'Agencies and specialists who know the streets around Luxembourg, Schuman and Jourdan squares.', 'home', '#1f4e79', 40),
('finance-insurance', 'Finance & Insurance', 'Finance et assurances', 'Financiën en verzekeringen',
 'Accountants, tax advisers and insurers used to expat and EU-institution paperwork.', 'shield', '#065f46', 50),
('shopping', 'Shops & Markets', 'Commerces et marchés', 'Winkels en markten',
 'Bakers, bookshops, florists, markets and the smaller everyday stops.', 'shopping-bag', '#7c3aed', 60),
('family', 'Family & Kids', 'Famille et enfants', 'Gezin en kinderen',
 'Crèches, schools, playgrounds and weekend activities for children.', 'users', '#c2410c', 70),
('culture', 'Culture & Learning', 'Culture et apprentissage', 'Cultuur en leren',
 'Language courses, libraries, museums, lectures and evening classes.', 'book', '#4338ca', 80),
('community', 'Community & Volunteering', 'Communauté et bénévolat', 'Gemeenschap en vrijwilligerswerk',
 'Neighbourhood groups, charity initiatives and ways to give something back.', 'hands', '#0f766e', 90)
ON CONFLICT(slug) DO NOTHING;

INSERT INTO neighborhoods (slug, name, description, lat, lng, sort_order) VALUES
('place-luxembourg', 'Place du Luxembourg', 'Terrace central of the quarter, ringed by bars and the European Parliament''s Esplanade.', 50.8395, 4.3737, 10),
('square-schuman', 'Square Schuman', 'Around Berlaymont, the Commission and Schuman metro.', 50.8436, 4.3841, 20),
('square-jourdan', 'Square Jourdan', 'Quiet residential squares around Place Jourdan and its Sunday market.', 50.8380, 4.3820, 30),
('square-marie-louise', 'Square Marie-Louise', 'The pond and its weeping willows, between Rue de la Loi and the Squares district — five minutes from Schuman.', 50.8455, 4.3830, 35),
('ixelles', 'Ixelles', 'From Leopold Park down to Flagey, a short walk from the institutions.', 50.8300, 4.3660, 40),
('etterbeek', 'Etterbeek', 'Leafy avenues behind the Parliament, very popular with families.', 50.8350, 4.3900, 50),
('saint-josse', 'Saint-Josse-ten-Noode', 'Dense, lively and affordable, just north of the Commission.', 50.8520, 4.3740, 60),
('city-centre', 'City Centre', 'Grand-Place, Sablon and the historic heart, twenty minutes on foot or one metro stop.', 50.8467, 4.3525, 70),
('brussels-other', 'Elsewhere in Brussels', 'Worth the detour: Schaerbeek, Molenbeek, Uccle and beyond.', 50.8503, 4.3517, 80)
ON CONFLICT(slug) DO NOTHING;

INSERT INTO settings (key, value) VALUES
('hero_kicker', 'Welcome to the EU Quarter in Brussels'),
('hero_title', 'The EU Quarter'),
('hero_subtitle', 'A welcoming guide to the European Quarter — for neighbours, for expats who already live here, and for anyone planning the move. Around Luxembourg, Schuman, Jourdan and Marie-Louise.'),
('intro_body', 'On this portal you will find a listing of the best activities, finance & insurance tips, real estate, wellbeing, bars, pubs and restaurants in the neighbourhood — and especially around Square Luxembourg, Square Schuman, Square Jourdan and Square Marie-Louise, extended to the city centre, Saint-Josse, Ixelles, Etterbeek, and beyond. This guide is written for three kinds of people: those who live here and want to know their neighbourhood better, expats who have already arrived and are looking for activities, friends and the practical things nobody tells you, and anyone still planning their move who wants to know what life here actually looks like. For all of you, we post anything that is organised in the European Quarter — from garage sales to ballet classes, volleyball teams and just watching a game of rugby. We invite you to share any projects you might have in mind.'),
('about_body', 'We are a couple of friends born and raised in the European Quarter and loving the neighbourhood, enjoying the good life. Over the years, you can imagine, you meet some of the +65,000 EU employees, tourists from all over the world, locals and never-ending "new arrivals" — whom we welcome, of course.'),
('about_body_2', 'We realised many of you have a hard time connecting to the neighbourhood: finding activities like you were used to back home, or you are only staying a short period but still want to keep busy after hours. Today we start bringing a change to the European Quarter — and let''s find out what activities are organised in the EU Quarter.'),
('contact_email', 'info@live-communication.info'),
('footer_note', 'A welcoming guide to the European Quarter, made by people who live here.')
ON CONFLICT(key) DO NOTHING;
