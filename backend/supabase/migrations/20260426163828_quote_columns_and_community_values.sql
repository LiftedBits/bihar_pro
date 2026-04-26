-- Phase 5/6 follow-up: move per-entry pull-quotes and community values
-- out of frontend code maps into the database so content team can
-- edit them without a redeploy.
--
-- - cultures.featured_quote_md + featured_quote_attribution
-- - communities.featured_quote_md + featured_quote_attribution
-- - communities.lead_en + lead_native — the literary lead-in heading
--   that sits above the manifesto on the Community page
-- - communities.values_jsonb — array of {title, body} value cards
--   (named values_jsonb to avoid collision with the SQL VALUES keyword)

alter table public.cultures
  add column if not exists featured_quote_md text,
  add column if not exists featured_quote_attribution text;

alter table public.communities
  add column if not exists featured_quote_md text,
  add column if not exists featured_quote_attribution text,
  add column if not exists lead_en text,
  add column if not exists lead_native text,
  add column if not exists values_jsonb jsonb not null default '[]'::jsonb;
