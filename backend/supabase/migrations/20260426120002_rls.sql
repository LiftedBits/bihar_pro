-- Row-Level Security
-- public-read on knowledge entities, write-own on personal entities,
-- contributions visible to author until status='approved'.

-- ──────────────────────────────────────────────────────────────
-- Public-read tables
-- ──────────────────────────────────────────────────────────────
alter table places       enable row level security;
alter table cultures     enable row level security;
alter table symbols      enable row level security;
alter table journeys     enable row level security;
alter table journey_stops enable row level security;

create policy "places: read all" on places         for select using (true);
create policy "cultures: read all" on cultures     for select using (true);
create policy "symbols: read all" on symbols       for select using (true);
create policy "journeys: read all" on journeys     for select using (true);
create policy "journey_stops: read all" on journey_stops for select using (true);

-- writes on knowledge entities go through contributions/edge functions, not anon
-- (no INSERT/UPDATE/DELETE policies = denied by default once RLS enabled)

-- ──────────────────────────────────────────────────────────────
-- profiles — public-read, write-own
-- ──────────────────────────────────────────────────────────────
alter table profiles enable row level security;

create policy "profiles: read all" on profiles
  for select using (true);

create policy "profiles: insert own" on profiles
  for insert with check (auth.uid() = id);

create policy "profiles: update own" on profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "profiles: delete own" on profiles
  for delete using (auth.uid() = id);

-- ──────────────────────────────────────────────────────────────
-- communities — public-read public ones; member-read private
-- ──────────────────────────────────────────────────────────────
alter table communities enable row level security;

create policy "communities: read public" on communities
  for select using (
    is_public
    or exists (
      select 1 from community_members m
      where m.community_id = communities.id and m.profile_id = auth.uid()
    )
  );

-- community creation flows through an edge function (admin), no anon insert policy

-- ──────────────────────────────────────────────────────────────
-- community_members — own row insert (join), member-read
-- ──────────────────────────────────────────────────────────────
alter table community_members enable row level security;

create policy "community_members: read all" on community_members
  for select using (true);

create policy "community_members: join self" on community_members
  for insert with check (auth.uid() = profile_id);

create policy "community_members: leave self" on community_members
  for delete using (auth.uid() = profile_id);

-- ──────────────────────────────────────────────────────────────
-- posts — read if community is public OR user is member; write own
-- ──────────────────────────────────────────────────────────────
alter table posts enable row level security;

create policy "posts: read public or member" on posts
  for select using (
    exists (
      select 1 from communities c
      where c.id = posts.community_id
        and (c.is_public or exists (
          select 1 from community_members m
          where m.community_id = c.id and m.profile_id = auth.uid()
        ))
    )
  );

create policy "posts: insert own as member" on posts
  for insert with check (
    auth.uid() = author_id
    and exists (
      select 1 from community_members m
      where m.community_id = posts.community_id and m.profile_id = auth.uid()
    )
  );

create policy "posts: update own" on posts
  for update using (auth.uid() = author_id) with check (auth.uid() = author_id);

create policy "posts: delete own" on posts
  for delete using (auth.uid() = author_id);

-- ──────────────────────────────────────────────────────────────
-- events — public-read; create via host community membership (admin curated for v1)
-- ──────────────────────────────────────────────────────────────
alter table events enable row level security;
create policy "events: read all" on events for select using (true);

-- ──────────────────────────────────────────────────────────────
-- event_rsvps — read all (counts), write own
-- ──────────────────────────────────────────────────────────────
alter table event_rsvps enable row level security;

create policy "event_rsvps: read all" on event_rsvps
  for select using (true);

create policy "event_rsvps: write own" on event_rsvps
  for insert with check (auth.uid() = profile_id);

create policy "event_rsvps: update own" on event_rsvps
  for update using (auth.uid() = profile_id) with check (auth.uid() = profile_id);

create policy "event_rsvps: delete own" on event_rsvps
  for delete using (auth.uid() = profile_id);

-- ──────────────────────────────────────────────────────────────
-- follows — public-read, write-own
-- ──────────────────────────────────────────────────────────────
alter table follows enable row level security;

create policy "follows: read all" on follows for select using (true);

create policy "follows: insert own" on follows
  for insert with check (auth.uid() = follower_id);

create policy "follows: delete own" on follows
  for delete using (auth.uid() = follower_id);

-- ──────────────────────────────────────────────────────────────
-- contributions — author can see own; everyone can see approved
-- ──────────────────────────────────────────────────────────────
alter table contributions enable row level security;

create policy "contributions: read approved or own" on contributions
  for select using (
    status = 'approved' or auth.uid() = author_id
  );

create policy "contributions: insert own" on contributions
  for insert with check (auth.uid() = author_id);

create policy "contributions: update own pending" on contributions
  for update using (auth.uid() = author_id and status = 'pending')
  with check (auth.uid() = author_id);

-- ──────────────────────────────────────────────────────────────
-- profile_cultures + profile_featured — public-read, write-own
-- ──────────────────────────────────────────────────────────────
alter table profile_cultures enable row level security;

create policy "profile_cultures: read all" on profile_cultures
  for select using (true);

create policy "profile_cultures: write own" on profile_cultures
  for insert with check (auth.uid() = profile_id);

create policy "profile_cultures: delete own" on profile_cultures
  for delete using (auth.uid() = profile_id);

alter table profile_featured enable row level security;

create policy "profile_featured: read all" on profile_featured
  for select using (true);

create policy "profile_featured: write own" on profile_featured
  for insert with check (auth.uid() = profile_id);

create policy "profile_featured: update own" on profile_featured
  for update using (auth.uid() = profile_id) with check (auth.uid() = profile_id);

create policy "profile_featured: delete own" on profile_featured
  for delete using (auth.uid() = profile_id);
