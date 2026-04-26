-- Bihari Platform — local development seed data.
-- Order: places (generated, loaded first via config.toml [db.seed]) → cultures →
--        auth users + profiles → communities + members → symbols → events → rsvps →
--        journeys → profile stamps + featured.
-- Places come from seed-places.generated.sql (emitted by scripts/seed-places.ts).

-- ──────────────────────────────────────────────────────────────
-- 12 cultures
-- ──────────────────────────────────────────────────────────────
insert into cultures (slug, category, name_en, name_native, region, period, tagline, body_md, theme_color) values
  ('madhubani', 'art', 'Madhubani', 'मधुबनी', 'Mithila',
    'c. 7th century → present',
    'A wall, a wedding, a goddess remembered.',
    'Madhubani painting (also called Mithila art) is a folk art tradition from the Mithila region. Originally painted on the walls of homes for weddings and religious occasions, it survives today on cloth and paper.',
    '#C9933C'),
  ('sujani', 'craft', 'Sujani', 'सुजनी', 'Bhusura, Muzaffarpur',
    'c. 18th century → present',
    'Quilts that remember.',
    'Sujani embroidery uses old saris layered together, stitched with narrative scenes — birth, harvest, protest. Traditionally a women''s tradition.',
    '#C9933C'),
  ('manjusha', 'art', 'Manjusha', 'मंजूषा', 'Bhagalpur',
    'c. 7th century → present',
    'A box that tells a story.',
    'Manjusha is a serial-narrative folk art on temple boxes (manjusha = box) telling the story of Bihula and Bishahari.',
    '#C9933C'),
  ('thekua', 'cuisine', 'Thekua', 'ठेकुआ', 'Statewide',
    'centuries → present',
    'A wheat biscuit folded with jaggery and the names of mothers.',
    'Thekua is a deep-fried wheat-and-jaggery biscuit, central to Chhath puja offerings. Each district has its variation.',
    '#A85438'),
  ('litti-chokha', 'cuisine', 'Litti-Chokha', 'लिट्टी-चोखा', 'Magadh',
    'centuries → present',
    'A meal that travels.',
    'Litti is a roasted wheat ball stuffed with sattu (roasted chickpea flour); served with chokha (mashed roasted vegetables).',
    '#A85438'),
  ('chhath', 'festival', 'Chhath', 'छठ', 'Statewide + diaspora',
    'four days, twice a year',
    'Four days of sun, water, and the daughters of Bihar.',
    'Chhath is a four-day festival devoted to Surya (the sun) and Chhathi Maiya. Observed primarily in Bihar, eastern UP, and the global Bihari diaspora.',
    '#B03A2E'),
  ('holi', 'festival', 'Holi', 'होली', 'Statewide',
    'spring, annual',
    'Spring set on fire with colour.',
    'Holi in Bihar carries distinct musical traditions — the Phaguwa, the chaita.',
    '#B03A2E'),
  ('sama-chakeva', 'festival', 'Sama-Chakeva', 'सामा-चकेवा', 'Mithila',
    'autumn, annual',
    'Sisters making birds out of clay.',
    'A Mithila autumn festival celebrating the bond between sisters and brothers, observed with clay bird figurines.',
    '#B03A2E'),
  ('maithili', 'language', 'Maithili', 'मैथिली', 'Mithila',
    'c. 8th century → present',
    'Not a language I learned. A language that learned me.',
    'Maithili is one of the 22 scheduled languages of India, primarily spoken in north Bihar and parts of Nepal.',
    '#2C3E6B'),
  ('bhojpuri', 'language', 'Bhojpuri', 'भोजपुरी', 'Bhojpur, Saran, Champaran',
    'c. 8th century → present',
    'A tongue that walked across oceans.',
    'Bhojpuri is spoken across western Bihar, eastern UP, and the global indentured-labour diaspora — Mauritius, Trinidad, Suriname, Fiji.',
    '#2C3E6B'),
  ('magahi', 'language', 'Magahi', 'मगही', 'Magadh',
    'c. 8th century → present',
    'The voice of Magadh.',
    'Magahi (or Magadhi) is spoken across central Bihar, the historical Magadh region.',
    '#2C3E6B'),
  ('sohar', 'music', 'Sohar', 'सोहर', 'Statewide',
    'centuries → present',
    'Songs sung when a child is born.',
    'Sohar is a folk-song genre sung at birth, especially of a son in traditional contexts. Female-led.',
    '#5D7F4C')
on conflict (slug) do nothing;

-- ──────────────────────────────────────────────────────────────
-- 5 profiles (auth users + profile rows)
-- IDs are stable UUIDs so RLS / RPC tests can target known rows.
-- ──────────────────────────────────────────────────────────────
insert into auth.users (id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data, is_super_admin, confirmation_token, recovery_token, email_change_token_new, email_change)
values
  ('11111111-1111-1111-1111-111111111111', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'sita@example.test', crypt('seedpassword', gen_salt('bf')), now(), now(), now(), '{"provider":"email","providers":["email"]}', '{}', false, '', '', '', ''),
  ('22222222-2222-2222-2222-222222222222', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'ravi@example.test',  crypt('seedpassword', gen_salt('bf')), now(), now(), now(), '{"provider":"email","providers":["email"]}', '{}', false, '', '', '', ''),
  ('33333333-3333-3333-3333-333333333333', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'asha@example.test',  crypt('seedpassword', gen_salt('bf')), now(), now(), now(), '{"provider":"email","providers":["email"]}', '{}', false, '', '', '', ''),
  ('44444444-4444-4444-4444-444444444444', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'vikram@example.test',crypt('seedpassword', gen_salt('bf')), now(), now(), now(), '{"provider":"email","providers":["email"]}', '{}', false, '', '', '', ''),
  ('55555555-5555-5555-5555-555555555555', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'mira@example.test',  crypt('seedpassword', gen_salt('bf')), now(), now(), now(), '{"provider":"email","providers":["email"]}', '{}', false, '', '', '', '')
on conflict (id) do nothing;

insert into profiles (id, handle, name_en, name_native, tagline, bio_md, origin_place_id, current_place_id, languages, theme_color, external_links)
select '11111111-1111-1111-1111-111111111111', 'sita', 'Sita Jha', 'सीता झा',
       'Madhubani painter, Jitwarpur',
       'Painter of weddings and walls.',
       (select id from places where slug='madhubani'),
       (select id from places where slug='madhubani'),
       '["Maithili","Hindi","English"]'::jsonb, '#C9933C',
       '[{"label":"Instagram","url":"https://instagram.com/sita"}]'::jsonb
on conflict (id) do nothing;
insert into profiles (id, handle, name_en, name_native, tagline, bio_md, origin_place_id, current_place_id, languages, theme_color)
select '22222222-2222-2222-2222-222222222222', 'ravi', 'Ravi Kumar', 'रवि कुमार',
       'Folk musician · Toronto',
       'My grandmother''s dholak still sounds the same — even on a frozen morning in Scarborough.',
       (select id from places where slug='samastipur'),
       (select id from places where slug='samastipur'),
       '["Maithili","Hindi","English"]'::jsonb, '#5D7F4C'
on conflict (id) do nothing;
insert into profiles (id, handle, name_en, name_native, tagline, bio_md, origin_place_id, current_place_id, languages, theme_color)
select '33333333-3333-3333-3333-333333333333', 'asha', 'Asha Devi', 'आशा देवी',
       'Cook & writer · Gaya',
       'The thekua is not a recipe; it is a way of counting one''s mothers.',
       (select id from places where slug='gaya'),
       (select id from places where slug='gaya'),
       '["Magahi","Hindi","English"]'::jsonb, '#A85438'
on conflict (id) do nothing;
insert into profiles (id, handle, name_en, name_native, tagline, bio_md, origin_place_id, current_place_id, languages, theme_color)
select '44444444-4444-4444-4444-444444444444', 'vikram', 'Vikram P.', 'विक्रम',
       'Historian · NYC',
       'Walking to Nalanda, every weekend on the page.',
       (select id from places where slug='nalanda'),
       (select id from places where slug='nalanda'),
       '["Hindi","English"]'::jsonb, '#2C3E6B'
on conflict (id) do nothing;
insert into profiles (id, handle, name_en, name_native, tagline, bio_md, origin_place_id, current_place_id, languages, theme_color)
select '55555555-5555-5555-5555-555555555555', 'mira', 'Mira Singh', 'मीरा सिंह',
       'Linguist · Berlin',
       'Maithili is not a language I learned. It is a language that learned me.',
       (select id from places where slug='darbhanga'),
       (select id from places where slug='darbhanga'),
       '["Maithili","German","English"]'::jsonb, '#2C3E6B'
on conflict (id) do nothing;

-- ──────────────────────────────────────────────────────────────
-- 6 communities + memberships
-- ──────────────────────────────────────────────────────────────
insert into communities (slug, name_en, name_native, tagline, manifesto_md, culture_id, place_id, founded_at)
select 'mithila-painters', 'Mithila Painters Circle', 'मिथिला चित्रकार मंडल',
       'A circle of painters from Jitwarpur and beyond.',
       'We are painters who carry the brush from our mothers and grandmothers.',
       (select id from cultures where slug='madhubani'),
       (select id from places where slug='madhubani'),
       date '2023-04-01'
on conflict (slug) do nothing;
insert into communities (slug, name_en, name_native, tagline, manifesto_md, culture_id, place_id, founded_at)
select 'bhojpuri-poets', 'Bhojpuri Poets', 'भोजपुरी कवि मंडल',
       'A weekly online circle for Bhojpuri verse — old and new.',
       'A tongue that walked across oceans deserves a circle of voices.',
       (select id from cultures where slug='bhojpuri'),
       (select id from places where slug='bhojpur'),
       date '2024-01-15'
on conflict (slug) do nothing;
insert into communities (slug, name_en, name_native, tagline, manifesto_md, culture_id, place_id, founded_at)
select 'biharis-of-bangalore', 'Biharis of Bangalore', 'बेंगलुरु के बिहारी',
       'A diaspora gathering — Chhath, Litti-Chokha, Maithili meetups.',
       'Far from home, near each other.',
       null, null, date '2022-08-10'
on conflict (slug) do nothing;
insert into communities (slug, name_en, name_native, tagline, manifesto_md, culture_id, place_id, founded_at)
select 'chhath-volunteers', 'Chhath Volunteers Global', 'छठ स्वयंसेवक',
       'Volunteers organising ghats, prasad, and logistics — Patna to Queens.',
       'Every ghat needs hands.',
       (select id from cultures where slug='chhath'),
       null, date '2021-10-01'
on conflict (slug) do nothing;
insert into communities (slug, name_en, name_native, tagline, manifesto_md, culture_id, place_id, founded_at)
select 'maithili-readers', 'Maithili Readers', 'मैथिली पाठक',
       'A reading circle for Maithili literature, classical and modern.',
       'A language is read into existence each generation.',
       (select id from cultures where slug='maithili'),
       (select id from places where slug='darbhanga'),
       date '2023-09-01'
on conflict (slug) do nothing;
insert into communities (slug, name_en, name_native, tagline, manifesto_md, culture_id, place_id, founded_at)
select 'sujani-stitchers', 'Sujani Stitchers', 'सुजनी कारीगर',
       'A women-led collective of Sujani embroiderers from Bhusura.',
       'Each quilt remembers a story.',
       (select id from cultures where slug='sujani'),
       (select id from places where slug='muzaffarpur'),
       date '2024-03-20'
on conflict (slug) do nothing;

insert into community_members (community_id, profile_id, role) values
  ((select id from communities where slug='mithila-painters'),  '11111111-1111-1111-1111-111111111111', 'founder'),
  ((select id from communities where slug='mithila-painters'),  '44444444-4444-4444-4444-444444444444', 'member'),
  ((select id from communities where slug='bhojpuri-poets'),    '22222222-2222-2222-2222-222222222222', 'mod'),
  ((select id from communities where slug='biharis-of-bangalore'),'22222222-2222-2222-2222-222222222222', 'member'),
  ((select id from communities where slug='chhath-volunteers'), '33333333-3333-3333-3333-333333333333', 'founder'),
  ((select id from communities where slug='chhath-volunteers'), '22222222-2222-2222-2222-222222222222', 'member'),
  ((select id from communities where slug='maithili-readers'),  '55555555-5555-5555-5555-555555555555', 'founder'),
  ((select id from communities where slug='maithili-readers'),  '11111111-1111-1111-1111-111111111111', 'member'),
  ((select id from communities where slug='sujani-stitchers'),  '11111111-1111-1111-1111-111111111111', 'mod')
on conflict do nothing;

-- ──────────────────────────────────────────────────────────────
-- Symbols — connect cultures to places on the map
-- ──────────────────────────────────────────────────────────────
insert into symbols (place_id, culture_id, type, name_en, name_native, importance, body_md)
select pl.id, c.id, t::text, n_en, n_na, imp, b
from (values
  ('madhubani',   'madhubani',  'folk_art',     'Mithila painting workshops', 'मिथिला चित्रकला', 9,  'Workshops in Jitwarpur and Ranti villages.'),
  ('muzaffarpur', 'sujani',     'folk_art',     'Sujani embroidery in Bhusura', 'सुजनी कढ़ाई',     7,  'Bhusura village hosts the Sujani Stitchers.'),
  ('bhagalpur',   'manjusha',   'folk_art',     'Manjusha box art', 'मंजूषा कला',                 7,  'Bhagalpur and surrounding districts.'),
  ('gaya',        'thekua',     'cuisine',      'Thekua of Gaya', 'गया का ठेकुआ',              7,  'Centre of the thekua tradition.'),
  ('patna',       'litti-chokha','cuisine',     'Litti-chokha at Patna ghats', 'पटना की लिट्टी चोखा', 8, 'Street and home cuisine.'),
  ('patna',       'chhath',     'festival',     'Chhath at Ganga ghat', 'गंगा घाट पर छठ',          10, 'The principal Chhath ghat.'),
  ('darbhanga',   'maithili',   'history',      'Maithili literary centre', 'मैथिली साहित्य',     8,  'Historical seat of Maithili letters.'),
  ('bhojpur',     'bhojpuri',   'history',      'Bhojpuri heartland', 'भोजपुरी क्षेत्र',           8,  'Bhojpur, Saran, Champaran.'),
  ('nalanda',     null,         'history',      'Nalanda Mahavihara', 'नालंदा महाविहार',         10, 'Ancient monastic university.'),
  ('vaishali',    null,         'history',      'Vaishali — first republic', 'वैशाली',             9,  'Birthplace of Mahavira and seat of an early republic.'),
  ('rohtas',      null,         'attraction',   'Rohtasgarh fort', 'रोहतासगढ़ किला',              7,  'Hilltop fort.'),
  ('samastipur',  'sohar',      'folk_art',     'Sohar singers of Samastipur', 'सोहर गायिकाएँ', 6,  'Field-recorded sohar.')
) as v(place_slug, culture_slug, t, n_en, n_na, imp, b)
join places pl on pl.slug = v.place_slug
left join cultures c on c.slug = v.culture_slug
on conflict do nothing;

-- ──────────────────────────────────────────────────────────────
-- 8 events (one parent festival with 4 sub-events for Chhath)
-- ──────────────────────────────────────────────────────────────
insert into events (slug, name_en, name_native, body_md, host_community_id, linked_culture_id, place_id, starts_at, ends_at, what_to_bring)
select 'chhath-2026', 'Chhath 2026', 'छठ २०२६',
       'Four days of sun, water, and the daughters of Bihar.',
       (select id from communities where slug='chhath-volunteers'),
       (select id from cultures where slug='chhath'),
       (select id from places where slug='patna'),
       timestamptz '2026-10-25 04:00:00+05:30',
       timestamptz '2026-10-28 18:00:00+05:30',
       '[{"en":"Bamboo soop","native":"बांस का सूप"},{"en":"Sugarcane","native":"गन्ना"},{"en":"Thekua","native":"ठेकुआ"},{"en":"Coconut","native":"नारियल"}]'::jsonb
on conflict (slug) do nothing;

insert into events (slug, name_en, name_native, body_md, host_community_id, linked_culture_id, place_id, starts_at, ends_at, parent_event_id)
select s, en, na, body,
       (select id from communities where slug='chhath-volunteers'),
       (select id from cultures where slug='chhath'),
       (select id from places where slug='patna'),
       starts, ends,
       (select id from events where slug='chhath-2026')
from (values
  ('chhath-2026-day-1', 'Day 1 · Nahay-Khay', 'दिन १ · नहाय-खाय', 'Bath and food.',
    timestamptz '2026-10-25 04:00:00+05:30', timestamptz '2026-10-25 22:00:00+05:30'),
  ('chhath-2026-day-2', 'Day 2 · Kharna', 'दिन २ · खरना', 'A day of fasting; evening prasad.',
    timestamptz '2026-10-26 04:00:00+05:30', timestamptz '2026-10-26 22:00:00+05:30'),
  ('chhath-2026-day-3', 'Day 3 · Sandhya Arghya', 'दिन ३ · संध्या अर्घ्य', 'Sunset offering.',
    timestamptz '2026-10-27 04:00:00+05:30', timestamptz '2026-10-27 19:00:00+05:30'),
  ('chhath-2026-day-4', 'Day 4 · Usha Arghya', 'दिन ४ · उषा अर्घ्य', 'Sunrise offering, the parana.',
    timestamptz '2026-10-28 04:00:00+05:30', timestamptz '2026-10-28 12:00:00+05:30')
) as v(s, en, na, body, starts, ends)
on conflict (slug) do nothing;

insert into events (slug, name_en, name_native, body_md, host_community_id, linked_culture_id, place_id, starts_at, ends_at)
select 'mithila-circle-may', 'Mithila Painters circle · May', 'मिथिला चित्रकार मई',
       'Monthly working session.',
       (select id from communities where slug='mithila-painters'),
       (select id from cultures where slug='madhubani'),
       (select id from places where slug='madhubani'),
       timestamptz '2026-05-03 11:00:00+05:30', timestamptz '2026-05-03 16:00:00+05:30'
on conflict (slug) do nothing;
insert into events (slug, name_en, name_native, body_md, host_community_id, linked_culture_id, place_id, starts_at, ends_at)
select 'bhojpuri-poets-online', 'Bhojpuri poets · online', 'भोजपुरी कवि · ऑनलाइन',
       'Monthly Zoom — bring one poem.',
       (select id from communities where slug='bhojpuri-poets'),
       (select id from cultures where slug='bhojpuri'),
       null,
       timestamptz '2026-05-12 19:00:00+05:30', timestamptz '2026-05-12 21:00:00+05:30'
on conflict (slug) do nothing;
insert into events (slug, name_en, name_native, body_md, host_community_id, linked_culture_id, place_id, starts_at, ends_at)
select 'sujani-bhusura', 'Sujani embroidery · Bhusura', 'सुजनी कढ़ाई · भुसुरा',
       'A working day with the Sujani Stitchers.',
       (select id from communities where slug='sujani-stitchers'),
       (select id from cultures where slug='sujani'),
       (select id from places where slug='muzaffarpur'),
       timestamptz '2026-06-08 09:00:00+05:30', timestamptz '2026-06-08 17:00:00+05:30'
on conflict (slug) do nothing;

insert into event_rsvps (event_id, profile_id, status) values
  ((select id from events where slug='chhath-2026'),         '22222222-2222-2222-2222-222222222222', 'going'),
  ((select id from events where slug='chhath-2026'),         '33333333-3333-3333-3333-333333333333', 'going'),
  ((select id from events where slug='chhath-2026'),         '44444444-4444-4444-4444-444444444444', 'interested'),
  ((select id from events where slug='mithila-circle-may'),  '11111111-1111-1111-1111-111111111111', 'going'),
  ((select id from events where slug='bhojpuri-poets-online'),'22222222-2222-2222-2222-222222222222', 'going')
on conflict do nothing;

-- ──────────────────────────────────────────────────────────────
-- Journeys (Map V3) — 4 curated paths
-- ──────────────────────────────────────────────────────────────
insert into journeys (slug, title_en, title_native, theme_color, summary) values
  ('folk-painters',   'Folk painters', 'लोक चित्रकार', '#C9933C', 'Madhubani · Sujani · Manjusha — three folk traditions, three districts.'),
  ('chhath-route',    'The Chhath route', 'छठ यात्रा', '#B03A2E', 'Seven Chhath ghats, from Patna to the diaspora.'),
  ('monastic-bihar',  'Monastic Bihar', 'मठीय बिहार', '#2C3E6B', 'Five monastic and pilgrimage sites — Nalanda, Bodh Gaya, Vaishali, Rajgir, Vikramshila.'),
  ('bhojpuri-tongue', 'Bhojpuri tongue', 'भोजपुरी जिह्वा', '#5D7F4C', 'Nine stops across the Bhojpuri-speaking belt of west Bihar.')
on conflict (slug) do nothing;

insert into journey_stops (journey_id, position, place_id, label_en, label_native, body_md)
select j.id, v.pos, p.id, v.label_en, v.label_native, v.body
from (values
  ('folk-painters',   1, 'madhubani',   'Jitwarpur',  'जितवारपुर', 'The Mithila painters of Jitwarpur.'),
  ('folk-painters',   2, 'muzaffarpur', 'Bhusura',    'भुसुरा',     'The Sujani stitchers of Bhusura.'),
  ('folk-painters',   3, 'bhagalpur',   'Manjusha',   'मंजूषा',    'Manjusha box artists of Bhagalpur.'),
  ('chhath-route',    1, 'patna',       'Ganga ghat', 'गंगा घाट',  'The principal Chhath ghat at Patna.'),
  ('chhath-route',    2, 'bhagalpur',   'Bhagalpur',  'भागलपुर',   'Eastern Bihar Chhath observance.'),
  ('chhath-route',    3, 'saran',       'Chhapra',    'छपरा',     'Saran district (Chhapra) Chhath.'),
  ('monastic-bihar',  1, 'nalanda',     'Nalanda',    'नालंदा',    'Mahavihara ruins.'),
  ('monastic-bihar',  2, 'gaya',        'Bodh Gaya',  'बोधगया',    'Mahabodhi temple.'),
  ('monastic-bihar',  3, 'vaishali',    'Vaishali',   'वैशाली',     'First republic.'),
  ('bhojpuri-tongue', 1, 'bhojpur',     'Bhojpur',    'भोजपुर',     'The heartland.'),
  ('bhojpuri-tongue', 2, 'buxar',       'Buxar',      'बक्सर',      'Bhojpuri border.'),
  ('bhojpuri-tongue', 3, 'saran',       'Saran',      'सारन',       'Bhojpuri verse.')
) as v(j_slug, pos, p_slug, label_en, label_native, body)
join journeys j on j.slug = v.j_slug
join places p on p.slug = v.p_slug
on conflict do nothing;

-- ──────────────────────────────────────────────────────────────
-- Profile cultures (stamps) + featured (Profile V3 + V1 merge)
-- ──────────────────────────────────────────────────────────────
insert into profile_cultures (profile_id, culture_id, kind)
select pr.id, c.id, kind
from (values
  ('11111111-1111-1111-1111-111111111111', 'madhubani',  'stamped'),
  ('11111111-1111-1111-1111-111111111111', 'maithili',   'carried'),
  ('11111111-1111-1111-1111-111111111111', 'sama-chakeva','stamped'),
  ('22222222-2222-2222-2222-222222222222', 'sohar',      'stamped'),
  ('22222222-2222-2222-2222-222222222222', 'bhojpuri',   'carried'),
  ('22222222-2222-2222-2222-222222222222', 'chhath',     'stamped'),
  ('33333333-3333-3333-3333-333333333333', 'thekua',     'stamped'),
  ('33333333-3333-3333-3333-333333333333', 'chhath',     'stamped'),
  ('33333333-3333-3333-3333-333333333333', 'magahi',     'carried'),
  ('44444444-4444-4444-4444-444444444444', 'magahi',     'carried'),
  ('55555555-5555-5555-5555-555555555555', 'maithili',   'carried'),
  ('55555555-5555-5555-5555-555555555555', 'sama-chakeva','stamped')
) as v(profile_id, culture_slug, kind)
join cultures c on c.slug = v.culture_slug
join profiles pr on pr.id::text = v.profile_id
on conflict do nothing;

-- Featured items: a couple of placeholder pinned references per profile
insert into profile_featured (profile_id, position, target_type, target_id)
select v.profile_id::uuid, v.position, v.target_type, c.id
from (values
  ('11111111-1111-1111-1111-111111111111', 1, 'culture', 'madhubani'),
  ('22222222-2222-2222-2222-222222222222', 1, 'culture', 'sohar'),
  ('33333333-3333-3333-3333-333333333333', 1, 'culture', 'thekua')
) as v(profile_id, position, target_type, c_slug)
join cultures c on c.slug = v.c_slug
on conflict do nothing;

-- ──────────────────────────────────────────────────────────────
-- Culture timeline entries + tags (Phase 5 follow-up)
-- ──────────────────────────────────────────────────────────────
insert into culture_timeline_entries (culture_id, position, year_label, body_md)
select c.id, v.pos, v.year_label, v.body
from (values
  ('madhubani', 1, 'c. 7th century', 'Wall paintings at weddings in Mithila — the kohbar ghar tradition.'),
  ('madhubani', 2, '1934',           'A devastating earthquake exposes the murals; outsiders see them for the first time.'),
  ('madhubani', 3, '1960s',          'Paper migration — Pupul Jayakar''s patronage moves the form onto cloth and paper.'),
  ('madhubani', 4, '1970',           'Sita Devi receives the Padma Shri — the first Mithila painter to be nationally honoured.'),
  ('madhubani', 5, '2007',           'Geographical Indication tag granted, recognising Madhubani as a regional craft.'),
  ('madhubani', 6, 'Today',          'Practised across 12 districts of Bihar and revived in the diaspora.'),
  ('chhath',    1, 'Vedic period',   'Sun-worship hymns to Surya in the Rigveda anchor the festival''s oldest layer.'),
  ('chhath',    2, 'Medieval Mithila','Chhath becomes the dominant household festival across north Bihar.'),
  ('chhath',    3, '20th century',   'Migration to Patna ghats and Kolkata establishes urban Chhath traditions.'),
  ('chhath',    4, 'Today',          'Observed across the global Bihari diaspora — Queens, Toronto, Mauritius, Trinidad.'),
  ('bhojpuri',  1, 'c. 8th century', 'Bhojpuri emerges from Apabhraṃśa across western Bihar and eastern Uttar Pradesh.'),
  ('bhojpuri',  2, '1830s onward',   'Indentured-labour migration carries Bhojpuri to Mauritius, Fiji, Suriname, Trinidad.'),
  ('bhojpuri',  3, '20th century',   'Bhojpuri cinema and folk music build a transregional popular culture.'),
  ('bhojpuri',  4, 'Today',          'Spoken by an estimated 50+ million people across India and the diaspora.')
) as v(culture_slug, pos, year_label, body)
join cultures c on c.slug = v.culture_slug
on conflict (culture_id, position) do nothing;

update cultures set tags = '["Durga","Sita","fish","peacock","lotus","kohbar","aripana"]'::jsonb where slug = 'madhubani';
update cultures set tags = '["Surya","ghat","thekua","sugarcane","soop","arghya"]'::jsonb where slug = 'chhath';
update cultures set tags = '["sattu","ghee","baati","baigan","aloo","dehati"]'::jsonb where slug = 'litti-chokha';
update cultures set tags = '["jaggery","wheat","ghee","prasad","fasting"]'::jsonb where slug = 'thekua';
update cultures set tags = '["Mithila","Vidyapati","Maithil","script","verse"]'::jsonb where slug = 'maithili';
update cultures set tags = '["birth","mother","dholak","female-led","domestic"]'::jsonb where slug = 'sohar';
update cultures set tags = '["diaspora","Mauritius","cinema","verse","folk"]'::jsonb where slug = 'bhojpuri';
update cultures set tags = '["narrative","temple","Bihula","Bishahari","box"]'::jsonb where slug = 'manjusha';
update cultures set tags = '["sari","quilt","narrative","women-led","Bhusura"]'::jsonb where slug = 'sujani';
update cultures set tags = '["Phaguwa","chaita","spring","colour","music"]'::jsonb where slug = 'holi';
update cultures set tags = '["sister","brother","clay","autumn","Mithila"]'::jsonb where slug = 'sama-chakeva';
update cultures set tags = '["Magadh","verse","Patna","centre"]'::jsonb where slug = 'magahi';

-- ──────────────────────────────────────────────────────────────
-- Featured pull-quotes on cultures (Phase 5 follow-up)
-- ──────────────────────────────────────────────────────────────
update cultures
set featured_quote_md = 'A painting is not decoration — it is the wall remembering a wedding, a harvest, a god who came to visit.',
    featured_quote_attribution = 'Sita Devi · 1972'
where slug = 'madhubani';

update cultures
set featured_quote_md = 'When the sun rises and we stand in cold water, we are not asking — we are answering.',
    featured_quote_attribution = 'A Chhath observer, Patna ghat'
where slug = 'chhath';

update cultures
set featured_quote_md = 'The thekua is not a recipe; it is a way of counting one''s mothers.',
    featured_quote_attribution = 'Asha Devi'
where slug = 'thekua';

update cultures
set featured_quote_md = 'Maithili is not a language I learned. It is a language that learned me.',
    featured_quote_attribution = 'Mira Singh'
where slug = 'maithili';

update cultures
set featured_quote_md = 'A tongue that walked across oceans deserves a circle of voices.',
    featured_quote_attribution = 'Bhojpuri Poets · manifesto'
where slug = 'bhojpuri';

-- ──────────────────────────────────────────────────────────────
-- Community lead-ins, pull-quotes, values (Phase 6 follow-up)
-- ──────────────────────────────────────────────────────────────
update communities
set lead_en  = 'Lines, first passed from grandmother to bride.',
    lead_native = 'दादी से बहू तक, पहली रेखा।',
    featured_quote_md = 'We are painters. We are also the walls, the daughters, the patient. This is the company we keep.',
    featured_quote_attribution = 'Steward, Mithila Painters Circle',
    values_jsonb = '[
      {"title":"Credit the line","body":"No painting without its lineage."},
      {"title":"Teach, don''t guard","body":"Every question deserves a brush."},
      {"title":"Bilingual by breath","body":"English and Maithili, equally carried."},
      {"title":"Dignity, indoors and out","body":"No condescension to anyone — student, elder, outsider."}
    ]'::jsonb
where slug = 'mithila-painters';

update communities
set lead_en  = 'A thousand kitchens that smell like home.',
    lead_native = 'हज़ार रसोइयाँ, घर की खुशबू।',
    featured_quote_md = 'We share Litti recipes, rent leads, and Chhath ghat locations. We also remember each other''s parents'' names.',
    featured_quote_attribution = 'Member, Biharis of Bangalore',
    values_jsonb = '[
      {"title":"Show up","body":"For Chhath, for moves, for hospital runs."},
      {"title":"No gatekeeping","body":"You don''t have to speak Bhojpuri to belong."},
      {"title":"Recipes travel","body":"Share the thekua; share the source."},
      {"title":"Origin → current","body":"Both are honoured. Bihar shaped you; the city shaped you too."}
    ]'::jsonb
where slug = 'biharis-of-bangalore';

update communities
set lead_en  = 'A tongue that walked across oceans, gathered into verse.',
    lead_native = 'समुद्र पार चली ज़ुबान, छंद में लौटी।',
    featured_quote_md = 'Bring one verse — old or new. We will make room.',
    featured_quote_attribution = 'Bhojpuri Poets · invitation',
    values_jsonb = '[
      {"title":"Read aloud","body":"Bhojpuri lives in voice."},
      {"title":"Old and new welcome","body":"From Bhikhari Thakur to next month''s draft."},
      {"title":"Across oceans","body":"Mauritius, Trinidad, Fiji — same circle."},
      {"title":"Translate, don''t flatten","body":"Carry the metaphor across, not just the words."}
    ]'::jsonb
where slug = 'bhojpuri-poets';

update communities
set lead_en  = 'At every shoreline, the same sun.',
    lead_native = 'हर तट पर, वही सूरज।',
    featured_quote_md = 'We cut the sugarcane. We tie the bamboo. We stand knee-deep in November water so the sun can watch us remember.',
    featured_quote_attribution = 'Volunteer, Patna ghat',
    values_jsonb = '[
      {"title":"Organise","body":"Coordinate ghats and volunteers in 42 cities."},
      {"title":"Document","body":"Capture every Chhath — prayers, recipes, sunrise times."},
      {"title":"Welcome","body":"A clean heart and a willing hand are enough."},
      {"title":"Honour the daughters","body":"Chhath is, before anything, the women''s vrat."}
    ]'::jsonb
where slug = 'chhath-volunteers';

update communities
set lead_en  = 'A language is read into existence each generation.',
    lead_native = 'हर पीढ़ी में, भाषा फिर पढ़ी जाती है।',
    featured_quote_md = 'Vidyapati is not a syllabus. Vidyapati is a way of grieving and a way of being in love.',
    featured_quote_attribution = 'Member, Maithili Readers',
    values_jsonb = '[
      {"title":"Read slowly","body":"Maithili rewards patience."},
      {"title":"Translate together","body":"Bring questions; we''ll bring dictionaries."},
      {"title":"Classical and modern","body":"Both belong on the same shelf."},
      {"title":"Diaspora-fluent","body":"Berlin, Bangalore, Janakpur — same reading list."}
    ]'::jsonb
where slug = 'maithili-readers';

update communities
set lead_en  = 'Each quilt remembers a story, stitched by the hands that lived it.',
    lead_native = 'हर रजाई एक कहानी है, हाथों ने जीयी।',
    featured_quote_md = 'A sujani is not a quilt. It is a sari that refused to forget.',
    featured_quote_attribution = 'Steward, Sujani Stitchers',
    values_jsonb = '[
      {"title":"Old saris welcome","body":"Bring what your mother gave you."},
      {"title":"Tell the story","body":"Every panel is a sentence."},
      {"title":"Women-led","body":"This is, and stays, a women''s collective."},
      {"title":"Bhusura first","body":"Anchor the practice, then let it travel."}
    ]'::jsonb
where slug = 'sujani-stitchers';

-- ──────────────────────────────────────────────────────────────
-- Posts (Phase 6 seed) — a handful so the insider feed has content.
-- ──────────────────────────────────────────────────────────────
insert into posts (community_id, author_id, type, body_md, is_pinned)
select c.id, v.author_id::uuid, v.type, v.body, v.pinned
from (values
  ('mithila-painters',     '11111111-1111-1111-1111-111111111111', 'text', 'Working on a kohbar piece for my niece''s wedding next month — sharing progress here.', true),
  ('mithila-painters',     '44444444-4444-4444-4444-444444444444', 'text', 'Question for the circle: bharni vs. kachni — when do you choose one over the other?', false),
  ('mithila-painters',     '11111111-1111-1111-1111-111111111111', 'text', 'Pupul Jayakar''s essay on Mithila painting still reads like a love letter. Worth a re-read.', false),
  ('chhath-volunteers',    '33333333-3333-3333-3333-333333333333', 'text', 'Ulsoor lake (Bangalore) ghat permits secured for Chhath 2026. Volunteer signups open.', true),
  ('chhath-volunteers',    '22222222-2222-2222-2222-222222222222', 'text', 'Toronto ghat coordinators — please confirm sunrise times so we can publish the schedule.', false),
  ('bhojpuri-poets',       '22222222-2222-2222-2222-222222222222', 'text', 'Bring one verse of your own — old or new — to next Sunday''s online circle.', false),
  ('maithili-readers',     '55555555-5555-5555-5555-555555555555', 'text', 'Reading Vidyapati this month. Picked the Banaras edition; recommend a translation?', false),
  ('biharis-of-bangalore', '22222222-2222-2222-2222-222222222222', 'text', 'Anyone know a pandit-ji for a mundan in HSR layout? Asking for a friend.', false),
  ('biharis-of-bangalore', '33333333-3333-3333-3333-333333333333', 'text', 'Thekua batch this Sunday — DM for pickup in Indiranagar.', false),
  ('sujani-stitchers',     '11111111-1111-1111-1111-111111111111', 'text', 'New piece in progress — a sari-back narrative on the 2008 Kosi flood. Feedback welcome.', false)
) as v(community_slug, author_id, type, body, pinned)
join communities c on c.slug = v.community_slug
on conflict do nothing;
