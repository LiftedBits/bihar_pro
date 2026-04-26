-- Bihari Platform — initial schema
-- All seven core entity types + the V3 journey + profile-stamp/featured tables.

create extension if not exists "pgcrypto";

-- ──────────────────────────────────────────────────────────────
-- places — hierarchical geography (state → district → city → landmark)
-- ──────────────────────────────────────────────────────────────
create table places (
  id           uuid primary key default gen_random_uuid(),
  slug         text unique not null,
  kind         text not null check (kind in ('state','district','city','landmark')),
  name_en      text not null,
  name_native  text,
  parent_id    uuid references places(id) on delete set null,
  geometry     jsonb,
  centroid_lat double precision,
  centroid_lng double precision,
  importance   int not null default 5 check (importance between 0 and 10),
  created_at   timestamptz not null default now()
);
create index places_kind_idx on places(kind);
create index places_parent_idx on places(parent_id);

-- ──────────────────────────────────────────────────────────────
-- cultures — knowledge entries (festivals, art, cuisine, etc.)
-- ──────────────────────────────────────────────────────────────
create table cultures (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  category    text not null check (category in
                ('festival','art','cuisine','language','music','dance','history','craft','ritual')),
  name_en     text not null,
  name_native text,
  region      text,
  period      text,
  tagline     text,
  body_md     text,
  hero_url    text,
  theme_color text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index cultures_category_idx on cultures(category);

-- ──────────────────────────────────────────────────────────────
-- symbols — points on the map (an attraction, a festival, a folk art at a place)
-- ──────────────────────────────────────────────────────────────
create table symbols (
  id          uuid primary key default gen_random_uuid(),
  place_id    uuid not null references places(id) on delete cascade,
  culture_id  uuid references cultures(id) on delete set null,
  type        text not null check (type in
                ('attraction','history','festival','folk_art','cuisine','notable_person','folklore')),
  name_en     text not null,
  name_native text,
  importance  int not null default 5 check (importance between 0 and 10),
  body_md     text,
  created_at  timestamptz not null default now()
);
create index symbols_place_idx on symbols(place_id);
create index symbols_culture_idx on symbols(culture_id);
create index symbols_type_idx on symbols(type);

-- ──────────────────────────────────────────────────────────────
-- profiles — extends auth.users with bilingual identity + diaspora location
-- ──────────────────────────────────────────────────────────────
create table profiles (
  id                 uuid primary key references auth.users(id) on delete cascade,
  profile_no         serial unique,
  handle             text unique not null check (handle ~ '^[a-z0-9_-]{2,32}$'),
  name_en            text not null,
  name_native        text,
  tagline            text,
  bio_md             text,
  origin_place_id    uuid references places(id) on delete set null,
  current_place_id   uuid references places(id) on delete set null,
  languages          jsonb not null default '[]'::jsonb,
  theme_color        text,
  avatar_url         text,
  external_links     jsonb not null default '[]'::jsonb,
  created_at         timestamptz not null default now()
);

-- ──────────────────────────────────────────────────────────────
-- communities — groups around a culture / place
-- ──────────────────────────────────────────────────────────────
create table communities (
  id           uuid primary key default gen_random_uuid(),
  slug         text unique not null,
  name_en      text not null,
  name_native  text,
  tagline      text,
  manifesto_md text,
  culture_id   uuid references cultures(id) on delete set null,
  place_id     uuid references places(id) on delete set null,
  cover_url    text,
  is_public    boolean not null default true,
  founded_at   date,
  created_at   timestamptz not null default now()
);
create index communities_culture_idx on communities(culture_id);
create index communities_place_idx on communities(place_id);

create table community_members (
  community_id uuid not null references communities(id) on delete cascade,
  profile_id   uuid not null references profiles(id) on delete cascade,
  role         text not null default 'member' check (role in ('member','mod','founder')),
  joined_at    timestamptz not null default now(),
  primary key (community_id, profile_id)
);
create index community_members_profile_idx on community_members(profile_id);

-- ──────────────────────────────────────────────────────────────
-- posts — content within a community
-- ──────────────────────────────────────────────────────────────
create table posts (
  id            uuid primary key default gen_random_uuid(),
  community_id  uuid not null references communities(id) on delete cascade,
  author_id     uuid not null references profiles(id) on delete cascade,
  type          text not null check (type in ('text','image','audio','video','event','poll','link')),
  body_md       text,
  attachments   jsonb not null default '[]'::jsonb,
  is_pinned     boolean not null default false,
  created_at    timestamptz not null default now()
);
create index posts_community_idx on posts(community_id, created_at desc);
create index posts_author_idx on posts(author_id);

-- ──────────────────────────────────────────────────────────────
-- events — time-bound; sub-events via parent_event_id
-- ──────────────────────────────────────────────────────────────
create table events (
  id                uuid primary key default gen_random_uuid(),
  slug              text unique not null,
  name_en           text not null,
  name_native       text,
  body_md           text,
  cover_url         text,
  host_community_id uuid references communities(id) on delete set null,
  linked_culture_id uuid references cultures(id) on delete set null,
  place_id          uuid references places(id) on delete set null,
  starts_at         timestamptz not null,
  ends_at           timestamptz,
  parent_event_id   uuid references events(id) on delete cascade,
  what_to_bring     jsonb,
  created_at        timestamptz not null default now()
);
create index events_starts_idx on events(starts_at);
create index events_parent_idx on events(parent_event_id);

create table event_rsvps (
  event_id   uuid not null references events(id) on delete cascade,
  profile_id uuid not null references profiles(id) on delete cascade,
  status     text not null check (status in ('going','interested','declined')),
  created_at timestamptz not null default now(),
  primary key (event_id, profile_id)
);
create index event_rsvps_profile_idx on event_rsvps(profile_id);

-- ──────────────────────────────────────────────────────────────
-- follows — polymorphic: target = profile|culture|community|place
-- ──────────────────────────────────────────────────────────────
create table follows (
  follower_id  uuid not null references profiles(id) on delete cascade,
  target_type  text not null check (target_type in ('profile','culture','community','place')),
  target_id    uuid not null,
  created_at   timestamptz not null default now(),
  primary key (follower_id, target_type, target_id)
);
create index follows_target_idx on follows(target_type, target_id);

-- ──────────────────────────────────────────────────────────────
-- contributions — user-submitted edits/photos/audio; gated until approved
-- ──────────────────────────────────────────────────────────────
create table contributions (
  id           uuid primary key default gen_random_uuid(),
  author_id    uuid not null references profiles(id) on delete cascade,
  kind         text not null check (kind in
                  ('photo','text','audio','correction','translation','recipe','field_note')),
  target_type  text check (target_type in ('place','culture','symbol','community','profile','event')),
  target_id    uuid,
  payload      jsonb not null,
  status       text not null default 'pending' check (status in ('pending','approved','rejected')),
  reviewer_id  uuid references profiles(id) on delete set null,
  reviewed_at  timestamptz,
  created_at   timestamptz not null default now()
);
create index contributions_author_idx on contributions(author_id);
create index contributions_status_idx on contributions(status);

-- ──────────────────────────────────────────────────────────────
-- Map V3: Journeys — curated, ordered place sequences
-- ──────────────────────────────────────────────────────────────
create table journeys (
  id           uuid primary key default gen_random_uuid(),
  slug         text unique not null,
  title_en     text not null,
  title_native text,
  theme_color  text,
  summary      text,
  created_at   timestamptz not null default now()
);

create table journey_stops (
  journey_id  uuid not null references journeys(id) on delete cascade,
  position    int not null,
  place_id    uuid not null references places(id) on delete cascade,
  label_en    text,
  label_native text,
  body_md     text,
  primary key (journey_id, position)
);
create index journey_stops_place_idx on journey_stops(place_id);

-- ──────────────────────────────────────────────────────────────
-- Profile V3 — culture stamps + V1 featured-work merge
-- ──────────────────────────────────────────────────────────────
create table profile_cultures (
  profile_id uuid not null references profiles(id) on delete cascade,
  culture_id uuid not null references cultures(id) on delete cascade,
  kind       text not null check (kind in ('stamped','carried')),
  created_at timestamptz not null default now(),
  primary key (profile_id, culture_id, kind)
);

create table profile_featured (
  profile_id  uuid not null references profiles(id) on delete cascade,
  position    int not null,
  target_type text not null check (target_type in ('post','contribution','culture','community')),
  target_id   uuid not null,
  primary key (profile_id, position)
);
