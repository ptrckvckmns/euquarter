-- Seed data for The EU Quarter.
-- Reference data (categories/neighborhoods/settings) is real.
-- Sample listings and events are marked is_sample = 1 so they can be purged
-- in one command once editors add genuine content:
--   DELETE FROM listings WHERE is_sample = 1;

PRAGMA foreign_keys = ON;

DELETE FROM listings;
DELETE FROM events;
DELETE FROM categories;
DELETE FROM neighborhoods;
DELETE FROM settings;

-- ---------------------------------------------------------------------------
-- Categories
-- ---------------------------------------------------------------------------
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
 'Neighbourhood groups, charity initiatives and ways to give something back.', 'hands', '#0f766e', 90);

-- ---------------------------------------------------------------------------
-- Neighborhoods
-- ---------------------------------------------------------------------------
INSERT INTO neighborhoods (slug, name, description, lat, lng, sort_order) VALUES
('place-luxembourg', 'Place du Luxembourg', 'Terrace central of the quarter, ringed by bars and the European Parliament''s Esplanade.', 50.8395, 4.3737, 10),
('square-schuman', 'Square Schuman', 'Around Berlaymont, the Commission and Schuman metro.', 50.8436, 4.3841, 20),
('square-jourdan', 'Square Jourdan', 'Quiet residential squares around Place Jourdan and its Sunday market.', 50.8380, 4.3820, 30),
('square-marie-louise', 'Square Marie-Louise', 'The pond and its weeping willows, between Rue de la Loi and the Squares district — five minutes from Schuman.', 50.8455, 4.3830, 35),
('ixelles', 'Ixelles', 'From Leopold Park down to Flagey, a short walk from the institutions.', 50.8300, 4.3660, 40),
('etterbeek', 'Etterbeek', 'Leafy avenues behind the Parliament, very popular with families.', 50.8350, 4.3900, 50),
('saint-josse', 'Saint-Josse-ten-Noode', 'Dense, lively and affordable, just north of the Commission.', 50.8520, 4.3740, 60),
('city-centre', 'City Centre', 'Grand-Place, Sablon and the historic heart, twenty minutes on foot or one metro stop.', 50.8467, 4.3525, 70),
('brussels-other', 'Elsewhere in Brussels', 'Worth the detour: Schaerbeek, Molenbeek, Uccle and beyond.', 50.8503, 4.3517, 80);

-- ---------------------------------------------------------------------------
-- Editable site copy
-- ---------------------------------------------------------------------------
INSERT INTO settings (key, value) VALUES
('hero_kicker', 'Welcome to the EU Quarter in Brussels'),
('hero_title', 'The EU Quarter'),
('hero_subtitle', 'A welcoming guide to the European Quarter — for neighbours, for expats who already live here, and for anyone planning the move. Around Luxembourg, Schuman, Jourdan and Marie-Louise.'),
('intro_body', 'On this portal you will find a listing of the best activities, finance & insurance tips, real estate, wellbeing, bars, pubs and restaurants in the neighbourhood — and especially around Square Luxembourg, Square Schuman, Square Jourdan and Square Marie-Louise, extended to the city centre, Saint-Josse, Ixelles, Etterbeek, and beyond. This guide is written for three kinds of people: those who live here and want to know their neighbourhood better, expats who have already arrived and are looking for activities, friends and the practical things nobody tells you, and anyone still planning their move who wants to know what life here actually looks like. For all of you, we post anything that is organised in the European Quarter — from garage sales to ballet classes, volleyball teams and just watching a game of rugby. We invite you to share any projects you might have in mind.'),
('about_body', 'We are a couple of friends born and raised in the European Quarter and loving the neighbourhood, enjoying the good life. Over the years, you can imagine, you meet some of the +65,000 EU employees, tourists from all over the world, locals and never-ending "new arrivals" — whom we welcome, of course.'),
('about_body_2', 'We realised many of you have a hard time connecting to the neighbourhood: finding activities like you were used to back home, or you are only staying a short period but still want to keep busy after hours. Today we start bringing a change to the European Quarter — and let''s find out what activities are organised in the EU Quarter.'),
('contact_email', 'info@live-communication.info'),
('footer_note', 'A welcoming guide to the European Quarter, made by people who live here.');

-- ---------------------------------------------------------------------------
-- Sample listings (fictional placeholders — delete before launch)
-- ---------------------------------------------------------------------------
INSERT INTO listings (slug, name, category_slug, neighborhood_slug, tagline, description, address, postal_code, municipality, lat, lng, website, email, phone, price_range, hours, languages, tags, image_url, status, featured, is_sample) VALUES
('cafe-de-la-place', 'Café de la Place', 'food-drink', 'place-luxembourg',
 'The after-work terrace everyone ends up on.',
 'A wide terrace facing the European Parliament, busy from 17:00 on Thursdays. Kitchen serves Belgian classics until late, and the staff switch between English, French and Dutch without blinking.',
 'Place du Luxembourg 12', '1050', 'Ixelles', 50.8392, 4.3733, 'https://example.com', 'hello@example.com', '+32 2 000 00 00',
 '€€', '{"mon":"08:00-23:00","tue":"08:00-23:00","wed":"08:00-23:00","thu":"08:00-01:00","fri":"08:00-01:00","sat":"10:00-01:00","sun":"10:00-22:00"}',
 'EN,FR,NL', 'terrace,after-work,belgian', '/images/placeholders/food-drink.svg', 'published', 1, 1),

('schuman-coffee-lab', 'Schuman Coffee Lab', 'food-drink', 'square-schuman',
 'Specialty coffee two minutes from Berlaymont.',
 'Small roastery with filter coffee, pastries and a quiet back room that works well for early meetings.',
 'Rue de la Loi 88', '1040', 'Brussels', 50.8433, 4.3835, 'https://example.com', 'hello@example.com', '+32 2 000 00 01',
 '€', '{"mon":"07:30-17:00","tue":"07:30-17:00","wed":"07:30-17:00","thu":"07:30-17:00","fri":"07:30-16:00","sat":"09:00-15:00","sun":""}',
 'EN,FR', 'coffee,breakfast,quiet', '/images/placeholders/food-drink.svg', 'published', 0, 1),

('jourdan-sunday-market', 'Marché Jourdan', 'shopping', 'square-jourdan',
 'Sunday morning market with the best rotisserie chicken in town.',
 'Weekly food market on Place Jourdan: produce, cheese, flowers and a legendary chicken stand. Come before 11:00 on sunny Sundays.',
 'Place Jourdan', '1040', 'Etterbeek', 50.8376, 4.3822, NULL, NULL, NULL,
 '€', '{"sun":"07:00-14:00"}', 'FR,NL,EN', 'market,food,family,sunday', '/images/placeholders/shopping.svg', 'published', 1, 1),

('parc-leopold-running-club', 'Leopold Park Run Club', 'activities', 'ixelles',
 'Free 5–10K runs every Tuesday evening.',
 'Informal running crew that meets at the entrance of Leopold Park. Two pace groups, all levels, coffee afterwards. No membership, just show up.',
 'Leopold Park entrance, Rue Belliard', '1040', 'Brussels', 50.8385, 4.3790, 'https://example.com', 'run@example.com', NULL,
 'Free', '{"tue":"19:00-20:15"}', 'EN,FR', 'running,free,sport,weekly', '/images/placeholders/activities.svg', 'published', 1, 1),

('eu-quarter-volleyball', 'EU Quarter Volleyball', 'activities', 'etterbeek',
 'Mixed volleyball, Thursday nights, all levels welcome.',
 'A friendly mixed team playing indoor volleyball in a school gym near Merode. Looking for two more players for the autumn season.',
 'Avenue de Tervueren 200', '1040', 'Etterbeek', 50.8395, 4.3960, 'https://example.com', 'volley@example.com', NULL,
 '€€', '{"thu":"20:00-22:00"}', 'EN,FR,NL', 'volleyball,sport,team,thursday', '/images/placeholders/activities.svg', 'published', 0, 1),

('yoga-shuman-studio', 'Shuman Yoga Studio', 'wellbeing', 'square-schuman',
 'Vinyasa and yin classes in English, before and after work.',
 'Bright studio with morning classes at 07:00 and evening classes at 19:00. Monthly passes, drop-ins welcome, mats provided.',
 'Rue Archimède 24', '1000', 'Brussels', 50.8451, 4.3812, 'https://example.com', 'yoga@example.com', '+32 2 000 00 02',
 '€€', '{"mon":"07:00-09:00,18:00-21:00","wed":"07:00-09:00,18:00-21:00","fri":"07:00-09:00"}', 'EN,FR', 'yoga,wellbeing,english', '/images/placeholders/wellbeing.svg', 'published', 0, 1),

('english-speaking-gp', 'Belliard Medical Practice', 'wellbeing', 'place-luxembourg',
 'English-speaking GP practice taking new patients.',
 'General practice with three doctors, appointments by phone or online. Steps from Place du Luxembourg, tram and metro nearby.',
 'Rue Belliard 120', '1040', 'Brussels', 50.8400, 4.3760, 'https://example.com', 'clinic@example.com', '+32 2 000 00 03',
 NULL, '{"mon":"08:00-18:00","tue":"08:00-18:00","wed":"08:00-18:00","thu":"08:00-18:00","fri":"08:00-16:00"}', 'EN,FR,NL', 'doctor,medical,health', '/images/placeholders/wellbeing.svg', 'published', 0, 1),

('quartier-real-estate', 'Quartier Real Estate', 'real-estate', 'etterbeek',
 'Lettings and sales for people arriving on a two-year posting.',
 'Small agency specialising in furnished rentals between the Parliament and Merode. Used to EU staff contracts, diplomatic clauses and short notice moves.',
 'Avenue des Gaulois 9', '1040', 'Etterbeek', 50.8372, 4.3955, 'https://example.com', 'homes@example.com', '+32 2 000 00 04',
 '€€€', '{"mon":"09:00-18:00","tue":"09:00-18:00","wed":"09:00-18:00","thu":"09:00-18:00","fri":"09:00-17:00"}', 'EN,FR,NL', 'rental,furnished,expat', '/images/placeholders/real-estate.svg', 'published', 0, 1),

('expat-tax-partners', 'Expat Tax Partners', 'finance-insurance', 'square-schuman',
 'Tax returns for EU officials, diplomats and their families.',
 'Accountants handling Belgian personal tax, expat special regimes, rental income and cross-border situations. English-first service, fixed fees.',
 'Rue de Trèves 45', '1040', 'Brussels', 50.8420, 4.3850, 'https://example.com', 'tax@example.com', '+32 2 000 00 05',
 '€€', '{"mon":"09:00-17:30","tue":"09:00-17:30","wed":"09:00-17:30","thu":"09:00-17:30","fri":"09:00-16:00"}', 'EN,FR', 'tax,accounting,insurance,expat', '/images/placeholders/finance-insurance.svg', 'published', 0, 1),

('childrens-library', 'Bibliothèque des Enfants', 'family', 'ixelles',
 'Multilingual children''s library with Saturday story time.',
 'Picture books in eight languages, a cosy reading corner and a free Saturday morning story hour at 10:30.',
 'Rue du Trône 60', '1050', 'Ixelles', 50.8377, 4.3699, 'https://example.com', 'library@example.com', NULL,
 'Free', '{"tue":"14:00-18:00","wed":"14:00-18:00","sat":"10:00-13:00"}', 'FR,NL,EN', 'kids,library,story-time,free', '/images/placeholders/family.svg', 'published', 0, 1),

('maison-culturelle', 'Maison Culturelle du Quartier', 'culture', 'city-centre',
 'Concerts, film nights and a very good café.',
 'Neighbourhood cultural centre: small concert hall, weekly film screenings and French conversation evenings on Wednesdays.',
 'Rue de la Loi 150', '1040', 'Brussels', 50.8438, 4.3791, 'https://example.com', 'culture@example.com', '+32 2 000 00 06',
 '€', '{"wed":"18:00-22:00","sat":"14:00-22:00"}', 'FR,EN', 'concerts,film,french,evening', '/images/placeholders/culture.svg', 'published', 0, 1),

('quarter-clean-up', 'Quarter Clean-Up Crew', 'community', 'saint-josse',
 'Monthly litter-pick, followed by breakfast.',
 'Volunteers meet on the first Saturday of the month at 09:30, pick for an hour and a half, then share breakfast on the square.',
 'Place Saint-Josse', '1210', 'Saint-Josse-ten-Noode', 50.8515, 4.3737, 'https://example.com', 'cleanup@example.com', NULL,
 'Free', '{"sat":"09:30-11:30"}', 'EN,FR,NL', 'volunteer,community,monthly', '/images/placeholders/community.svg', 'published', 0, 1);

-- ---------------------------------------------------------------------------
-- Sample events (fictional placeholders — delete before launch)
-- ---------------------------------------------------------------------------
INSERT INTO events (slug, title, description, category_slug, venue_name, address, municipality, start_at, end_at, all_day, recurrence, price, organizer, image_url, status, featured, is_sample) VALUES
('thursday-afterwork-place-lux', 'Thursday Afterwork on Place du Luxembourg', 'The weekly institution: terraces fill from 17:00. Look for the group with the small blue flag and say hello.', 'food-drink', 'Place du Luxembourg', 'Place du Luxembourg', 'Ixelles', '2026-01-08T17:00:00Z', '2026-01-08T22:00:00Z', 0, 'weekly on Thursday', 'Free entry', 'The EU Quarter', '/images/placeholders/food-drink.svg', 'published', 1, 1),
('jourdan-market-sunday', 'Marché Jourdan', 'Weekly Sunday food market on Place Jourdan.', 'shopping', 'Place Jourdan', 'Place Jourdan', 'Etterbeek', '2026-01-11T07:00:00Z', '2026-01-11T14:00:00Z', 0, 'weekly on Sunday', 'Free entry', 'City of Brussels', '/images/placeholders/shopping.svg', 'published', 0, 1),
('beginner-ballet-class', 'Beginner Ballet for Adults', 'Twelve-week intro course, Tuesday evenings. No previous experience needed.', 'activities', 'Studio Quartier', 'Rue Washington 40', 'Ixelles', '2026-01-13T19:00:00Z', '2026-01-13T20:15:00Z', 0, 'weekly on Tuesday', '€12 per class', 'Studio Quartier', '/images/placeholders/activities.svg', 'published', 0, 1),
('rugby-six-nations-screening', 'Six Nations Screening', 'Big screen, Belgian beer, and a crowd that knows the offside rule.', 'activities', 'The Half Way Line', 'Rue Froissart 12', 'Brussels', '2026-02-07T15:00:00Z', '2026-02-07T18:00:00Z', 0, NULL, 'Free entry', 'The Half Way Line', '/images/placeholders/activities.svg', 'published', 0, 1),
('garage-sale-jourdan', 'Neighbourhood Garage Sale', 'Fifty households, one street. Bring a table, sell your spare bicycles.', 'community', 'Rue Général Leman', 'Rue Général Leman', 'Etterbeek', '2026-04-18T08:00:00Z', '2026-04-18T16:00:00Z', 0, 'annual', 'Free entry', 'Quarter Clean-Up Crew', '/images/placeholders/community.svg', 'published', 0, 1),
('language-exchange-night', 'Language Exchange Night', 'English, French and Dutch tables. Twenty minutes per language, then rotate.', 'culture', 'Café de la Place', 'Place du Luxembourg 12', 'Ixelles', '2026-01-15T19:30:00Z', '2026-01-15T22:30:00Z', 0, 'every third Thursday', 'Free entry', 'The EU Quarter', '/images/placeholders/culture.svg', 'published', 0, 1);
