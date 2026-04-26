-- RPCs for the read paths called from the frontend.
-- security invoker so RLS policies still apply per-caller.

-- ──────────────────────────────────────────────────────────────
-- feed_for_user(p_profile_id) — joined-communities feed
-- returns posts from communities the profile has joined, newest first
-- ──────────────────────────────────────────────────────────────
create or replace function public.feed_for_user(
  p_profile_id uuid,
  p_limit int default 50
)
returns table (
  post_id      uuid,
  community_id uuid,
  community_slug text,
  community_name_en text,
  author_id    uuid,
  author_handle text,
  author_name_en text,
  type         text,
  body_md      text,
  attachments  jsonb,
  is_pinned    boolean,
  created_at   timestamptz
)
language sql
security invoker
stable
as $$
  select p.id, p.community_id, c.slug, c.name_en,
         p.author_id, pr.handle, pr.name_en,
         p.type, p.body_md, p.attachments, p.is_pinned, p.created_at
  from posts p
  join communities c on c.id = p.community_id
  join profiles pr on pr.id = p.author_id
  where p.community_id in (
    select community_id from community_members where profile_id = p_profile_id
  )
  order by p.is_pinned desc, p.created_at desc
  limit p_limit;
$$;

-- ──────────────────────────────────────────────────────────────
-- nearby_symbols(lat, lng, radius_km) — for map clustering
-- haversine on centroid_lat/lng of symbol's place
-- ──────────────────────────────────────────────────────────────
create or replace function public.nearby_symbols(
  p_lat double precision,
  p_lng double precision,
  p_radius_km double precision default 50
)
returns table (
  symbol_id    uuid,
  place_id     uuid,
  place_slug   text,
  place_name_en text,
  culture_id   uuid,
  type         text,
  name_en      text,
  name_native  text,
  importance   int,
  distance_km  double precision
)
language sql
security invoker
stable
as $$
  with d as (
    select s.id as symbol_id, s.place_id, pl.slug, pl.name_en,
           s.culture_id, s.type, s.name_en as s_name_en, s.name_native, s.importance,
           6371.0 * acos(
             least(1.0,
               cos(radians(p_lat)) * cos(radians(pl.centroid_lat))
               * cos(radians(pl.centroid_lng) - radians(p_lng))
               + sin(radians(p_lat)) * sin(radians(pl.centroid_lat))
             )
           ) as distance_km
    from symbols s
    join places pl on pl.id = s.place_id
    where pl.centroid_lat is not null and pl.centroid_lng is not null
  )
  select symbol_id, place_id, slug, name_en,
         culture_id, type, s_name_en, name_native, importance, distance_km
  from d
  where distance_km <= p_radius_km
  order by importance desc, distance_km asc;
$$;

-- ──────────────────────────────────────────────────────────────
-- culture_with_relations(slug) — culture + originating places + communities
-- returns a single jsonb blob the frontend can fan out
-- ──────────────────────────────────────────────────────────────
create or replace function public.culture_with_relations(p_slug text)
returns jsonb
language sql
security invoker
stable
as $$
  with cul as (
    select * from cultures where slug = p_slug
  ),
  related_places as (
    select distinct pl.id, pl.slug, pl.name_en, pl.name_native, pl.kind
    from symbols s
    join places pl on pl.id = s.place_id
    where s.culture_id in (select id from cul)
  ),
  related_communities as (
    select c.id, c.slug, c.name_en, c.name_native, c.tagline,
           (select count(*) from community_members m where m.community_id = c.id) as member_count
    from communities c
    where c.culture_id in (select id from cul)
  ),
  practitioners as (
    select pr.id, pr.handle, pr.name_en, pr.name_native, pr.tagline, pr.avatar_url
    from profile_cultures pc
    join profiles pr on pr.id = pc.profile_id
    where pc.culture_id in (select id from cul)
    limit 12
  )
  select to_jsonb(c) || jsonb_build_object(
    'places', coalesce((select jsonb_agg(rp) from related_places rp), '[]'::jsonb),
    'communities', coalesce((select jsonb_agg(rc) from related_communities rc), '[]'::jsonb),
    'practitioners', coalesce((select jsonb_agg(pp) from practitioners pp), '[]'::jsonb)
  )
  from cul c;
$$;

grant execute on function public.feed_for_user(uuid, int) to anon, authenticated;
grant execute on function public.nearby_symbols(double precision, double precision, double precision) to anon, authenticated;
grant execute on function public.culture_with_relations(text) to anon, authenticated;
