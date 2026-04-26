-- Culture page (Phase 5) follow-up: timeline entries + tags.
--
-- timeline: separate table because most cultures will have several
-- ordered entries with text bodies — JSONB would be awkward to edit
-- and impossible to constrain on `position` uniqueness.
--
-- tags: JSONB array on `cultures` because tags are short, infrequent,
-- and not joined back to from elsewhere yet. Promote to a join table
-- if/when symbols/communities want to share the same tag taxonomy.

create table if not exists public.culture_timeline_entries (
  id          uuid primary key default gen_random_uuid(),
  culture_id  uuid not null references public.cultures(id) on delete cascade,
  position    int  not null,
  year_label  text not null,
  body_md     text not null,
  created_at  timestamptz not null default now(),
  unique (culture_id, position)
);

create index if not exists culture_timeline_culture_idx
  on public.culture_timeline_entries (culture_id, position);

alter table public.cultures
  add column if not exists tags jsonb not null default '[]'::jsonb;

-- Public read; writes via Edge Function or seeded.
alter table public.culture_timeline_entries enable row level security;

drop policy if exists "timeline read" on public.culture_timeline_entries;
create policy "timeline read"
  on public.culture_timeline_entries
  for select
  using (true);

-- Update culture_with_relations RPC to include timeline + tags.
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
  ),
  timeline as (
    select t.position, t.year_label, t.body_md
    from culture_timeline_entries t
    where t.culture_id in (select id from cul)
    order by t.position asc
  )
  select to_jsonb(c) || jsonb_build_object(
    'places', coalesce((select jsonb_agg(rp) from related_places rp), '[]'::jsonb),
    'communities', coalesce((select jsonb_agg(rc) from related_communities rc), '[]'::jsonb),
    'practitioners', coalesce((select jsonb_agg(pp) from practitioners pp), '[]'::jsonb),
    'timeline', coalesce((select jsonb_agg(tl order by tl.position) from timeline tl), '[]'::jsonb)
  )
  from cul c;
$$;

grant execute on function public.culture_with_relations(text) to anon, authenticated;
