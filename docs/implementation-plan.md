# Bihari Platform — Implementation Plan & Checklist

Tracking doc for building the polished Bihari Platform from `Bihar pro v2-handoff/` wireframes + `bihari-platform-design-brief.md`.

Stack: Vite + React 18 + TS + Tailwind + Supabase (local Docker via CLI). All 7 page types.

## Variant choices

| Page | Variant | Notes |
|---|---|---|
| Home | **R1 — Front Page Refined** + R2 festival banner/popup (decision deferred — banner vs modal) | R1 broadsheet primary; festival treatment from R2 layered when in-season |
| Map | **V3 — Journey Map** | threaded routes between stops (Folk painters, Chhath route, Monastic Bihar, Bhojpuri tongue); category filter secondary |
| Community | **V1 — Introduction First** | feed gated behind join |
| Culture | **V1 — Encyclopedia Entry** | classic linear authoritative |
| Profile | **V3 — Passport / Journal** + featured-work block from V1 | passport-card identity + culture stamps + journal entries + V1's pinned featured work |
| Event | **V1 — Classic** + sub-events concept from V3 | classic cover/details/RSVP, with optional sub-events list (e.g. Chhath's 4 days) |
| Global | All 8 components | nav, search, auth, footer, empty, loader, toasts, language |

---

## Repo layout — frontend / backend segregated

Two top-level project folders at repo root. Each owns its own deps, lockfile, env, scripts, and tooling. No shared `package.json` at root (no monorepo tooling yet — keep simple; can promote to pnpm/turbo later if needed).

```
bihar_pro/
├── frontend/                      # Vite + React + TS + Tailwind app
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── tailwind.config.ts
│   ├── postcss.config.js
│   ├── .env.local                 # VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY
│   └── .env.local.example
├── backend/                       # Supabase project — Postgres + Auth + Storage + Edge Functions
│   ├── supabase/
│   │   ├── config.toml
│   │   ├── migrations/
│   │   ├── functions/
│   │   └── seed.sql
│   ├── scripts/
│   │   └── seed-places.ts         # parses ../data/bihar.geojson → SQL inserts
│   ├── package.json               # only for seed scripts (tsx, @types/node)
│   ├── tsconfig.json
│   └── .env                       # local supabase service key (gitignored)
├── data/                          # shared raw data, untouched
│   └── bihar.geojson
├── docs/
│   ├── bihari-platform-design-brief.md
│   └── implementation-plan.md
├── Bihar pro v2-handoff/          # reference, untouched
├── .gitignore                     # ignores both frontend/node_modules + backend/node_modules + env files
└── README.md                      # repo root README pointing to frontend/ and backend/
```

**Working directories**:
- Frontend dev: `cd frontend && npm run dev`
- Backend dev: `cd backend && npx supabase start`, `npx supabase db reset`, `npx supabase functions serve`
- Seed script: `cd backend && npx tsx scripts/seed-places.ts`

**Frontend → backend wiring**: frontend reads `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` from its own `.env.local`. Values come from `supabase status` output in `backend/`. No direct file imports across the two folders.

**Git**: both folders committed in same repo (single repo, segregated folders). PRs may touch one or both — note in PR body which side changed.

---

## Git workflow — agent commits on main, user handles push

**Split of responsibilities**: the agent commits directly on `main` in incremental, build-clean checkpoints. The **user handles `git push`** (and any branching / PR review they want) themselves. The agent does not push, does not run `gh`, does not branch per phase.

- **Work on `main` directly.** No phase branches. Each phase is a sequence of commits on `main`.
- **Commit incrementally within a phase** at meaningful checkpoints (e.g. "add tailwind config", "port motifs", "build Nav+Footer"). Don't squash a whole phase into one commit. Each commit must build cleanly (`npm run dev` boots, no TS errors; backend migrations apply without error).
- **End-of-phase handoff**: agent reports the commits added, deviations, open questions, and a short summary the user can paste into a PR description if they choose to push to a branch instead.
- **Don't proceed to next phase until user says so.** If user requests changes mid-review, agent pushes more commits on `main`.
- **Mid-phase pivots**: if scope grows mid-phase (new schema, new component), commit current state and call it out in the end-of-phase report. Don't bundle unrelated changes into one commit.
- **Commit message style**: present-tense imperative subject (`add tailwind theme tokens`, not `added` or `adds`). Body explains *why* when non-obvious. Include `Co-Authored-By: Claude Opus 4.7 <noreply@anthropic.com>` per repo convention.
- **Never force-push, never reset `main`** unless user explicitly requests it.
- **Hooks**: never bypass with `--no-verify`. Fix root cause if pre-commit hook fails.

---

## Phase 1 — Scaffold + design system

**All work in `frontend/` folder.**

- [x] `mkdir frontend && cd frontend && npm create vite@latest . -- --template react-ts`
- [x] Prune Vite defaults (`App.css`, default `App.tsx`, demo assets)
- [x] Install deps:
  - [x] `tailwindcss postcss autoprefixer`
  - [x] `@fontsource/fraunces @fontsource/inter @fontsource-variable/noto-serif-devanagari @fontsource/kalam`
  - [x] `react-router-dom @supabase/supabase-js @tanstack/react-query`
  - [x] `@turf/simplify d3-geo @types/d3-geo`
  - [x] `react-hook-form zod`
  - [x] `lucide-react`
- [x] `tailwind.config.ts` w/ full theme (colors, fontFamily, fontSize, dark mode `class`)
- [x] `src/index.css` — `@tailwind` directives + CSS var tokens + font imports
- [x] `src/lib/theme.ts` — `categoryToColor` map (festival→sindoor, art→haldi, etc.)
- [x] `src/components/motifs/` — port from `sketch-primitives.jsx`, restyled production-quality:
  - [x] `Ornament` — diamond, lotus, fish, sun, kolam
  - [x] `Divider` — line + center motif
  - [x] `CornerKolam` — corner flourish, 4 positions
- [x] `src/components/typography/`:
  - [x] `Bilingual` — EN+Devanagari title (stacked + inline)
  - [x] `Kicker` — small caps editorial label
- [x] `src/components/primitives/`:
  - [x] `Button` — solid / outline / accent / sm variants
  - [x] `Pill` — chip
  - [x] `Card` — bordered/parchment variants
  - [x] `Avatar` — w/ optional ornamental ring
  - [x] `DateBlock` — month/day stacked block (events)
  - [x] `Placeholder` — image placeholder (cleaner than wireframe's hatched `wf-ph`)
- [x] `src/components/chrome/`:
  - [x] `Nav` — logo bilingual + nav links + search + auth/avatar + issue strip
  - [x] `Footer` — multi-column w/ language selector
- [x] `src/App.tsx` — react-router-dom v6 routes scaffold (all pages stubbed)
- [x] Routes: `/`, `/map`, `/cultures/:slug`, `/communities/:slug`, `/profiles/:handle`, `/events/:slug`, `/about`
- [x] `npm run dev` boots, all 7 routes render placeholder pages w/ working Nav + Footer

---

## Phase 2 — Supabase backend + seed

**All work in `backend/` folder.**

- [x] `mkdir backend && cd backend && npm init -y && npm i -D tsx @types/node typescript`
- [x] `npx supabase init` → `backend/supabase/config.toml`
- [x] `npx supabase start` → local Postgres + Auth + Storage + Studio at `localhost:54323`
- [x] `supabase/migrations/0001_init.sql` — tables:
  - [x] `places` (hierarchy: state|district|city|landmark, geometry JSONB)
  - [x] `cultures` (category, region, period, body MD)
  - [x] `symbols` (place_id, culture_id, type, importance)
  - [x] `communities` (culture_id, place_id, manifesto MD)
  - [x] `community_members` (role, joined_at)
  - [x] `profiles` (handle, origin_place_id, current_place_id, languages JSONB, theme_color, profile_no SERIAL — passport ID)
  - [x] `posts` (community_id, type, body, attachments JSONB)
  - [x] `events` (host_community_id, linked_culture_id, place_id, starts_at, ends_at, parent_event_id, what_to_bring JSONB)
  - [x] `event_rsvps` (status: going|interested|none)
  - [x] `follows` (target_type, target_id)
  - [x] `contributions` (kind, status: pending|approved)
  - [x] `journeys` (slug, title_en, title_native, theme_color, summary) — Map V3
  - [x] `journey_stops` (journey_id, place_id, position INT, label, body) — Map V3
  - [x] `profile_cultures` (profile_id, culture_id, kind: stamped|carried) — Profile V3 stamps
  - [x] `profile_featured` (profile_id, target_type, target_id, position) — Profile V1 featured-work merge
- [x] `supabase/migrations/0002_rls.sql` — RLS policies:
  - [x] read-public: places, cultures, communities, events, posts (where community public)
  - [x] write-own: profiles, posts (author = auth.uid()), event_rsvps, follows
  - [x] contributions: visible only to author until status='approved'
- [x] `supabase/migrations/0003_rpc.sql`:
  - [x] `feed_for_user(profile_id)` — joined-communities feed
  - [x] `nearby_symbols(lat, lng, radius)` — map clustering
  - [x] `culture_with_relations(slug)` — culture + places + communities + practitioners
- [x] `backend/scripts/seed-places.ts` — parse `../data/bihar.geojson`, emit SQL inserts for 38 districts
- [x] `supabase/seed.sql`:
  - [x] 38 district places (from script)
  - [x] 12 cultures (Madhubani, Sujani, Manjusha, Thekua, Litti-Chokha, Chhath, Holi, Sama-Chakeva, Maithili, Bhojpuri, Magahi, Sohar)
  - [x] 6 communities
  - [x] 8 events
  - [x] 5 profiles
- [x] `supabase/functions/submit-contribution/index.ts` — Edge Function w/ rate limit + validation
- [x] `frontend/.env.local` — `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (from `cd backend && npx supabase status`)
- [x] `frontend/.env.local.example` checked in
- [x] `frontend/src/lib/supabase.ts` — typed client
- [x] `frontend/src/data/types.ts` — TS types matching schema (generate via `cd backend && npx supabase gen types typescript --local > ../frontend/src/data/types.ts`)
- [x] `frontend/src/data/queries.ts` — react-query hooks per entity
- [x] Verify: `supabase db reset` re-applies migrations + seed cleanly
- [x] Verify: anon SELECT on cultures works; anon INSERT on profiles fails (RLS)

---

## Phase 3 — Home page (R1 broadsheet)

Reference: `home-refined.jsx` HomeR1 (`width=1200, minHeight=2600`).

### Sections (in order)

- [x] **RHomeNav** — logo (Ornament lotus + "Bihar · बिहार" + "A LIVING ARCHIVE" tag) + nav links + lang switcher + search + sign-in
- [x] **Issue strip** — `VOL XII · ISSUE CXXII · वैशाख १९४८` · season banner · `SAT · 24 APR 2026 · DIASPORA · 41 COUNTRIES`
- [x] **In this issue** — 5 story-title chips + "↗ all stories"
- [x] **Masthead (broadsheet)**:
  - [x] CornerKolam tl + tr
  - [x] Kicker `The Bihari · since 2024`
  - [x] H1 `Bihar, told in pieces` (Fraunces 64px, Devanagari fallback)
  - [x] Devanagari subline `बिहार की एक कहानी`
  - [x] Lotus divider
  - [x] Italic tagline
- [x] **Hero — three-column** (`1fr 2fr 1fr`):
  - [x] **Left rail — Today**:
    - [x] Date card (En + Devanagari date, on-this-day quote, sunrise/sunset)
    - [x] Word of the week (Devanagari big, transliteration, def, links)
    - [x] Numbers strip (cultures/stories/profiles/countries)
  - [x] **Center — main editorial**:
    - [x] Kicker `Featured story` (sindoor)
    - [x] H1 title w/ inline italic accent word
    - [x] Devanagari sub
    - [x] Byline `By X · Y min read · Date`
    - [x] Hero photo (Placeholder for v1)
    - [x] 2-col body w/ drop-cap
    - [x] CTA `Read full story →` + `Save`
  - [x] **Right rail — Diaspora dispatch**:
    - [x] Photo + headline + author origin→current + body lines + links
    - [x] Recipe block (title, byline, lines)
    - [x] Contribute callout (dashed border, sindoor accent, CTA)
- [x] **Chapter I — The land** (map band, gold-tinted bg):
  - [x] Kicker + H1 + Devanagari + body lines + 2 CTAs
  - [x] Inline `<BiharMap>` preview (right side, ~280px tall)
  - [x] Stat line `1,284 places · 38 districts · 41 countries`
- [x] **Chapter II — Cultures in season** (`1.6fr 1fr 1fr 1fr`):
  - [x] Header + "All N cultures →" CTA
  - [x] 1 featured tall card (Madhubani) + 3 standard cards
  - [x] Each card: image, kicker (category color), bilingual title, lines, "↗ entry"
- [x] **Chapter III — Voices + Calendar** (`1.4fr 1fr`):
  - [x] Voices list — 3 quoted profiles w/ avatar + origin → current
  - [x] Cultural calendar — 5 event rows w/ DateBlock + RSVP
- [x] **Browse by theme** (3×3 chip grid) — Food/Music/Faith/Festivals/Painting/Language/Crafts/Land/History
- [x] **Living archive** — recent contributions list (4 items, type tag)
- [x] **People to follow** (2-col grid, 4 cards) + **Active communities** (4 rows)
- [x] **Closing strip** — divider + bilingual H1 `Add your piece` + 2 CTAs
- [x] **Footer** — 5-col w/ brand + 4 link columns + language list

### Behaviors

- [x] **R2 festival treatment** — LOCKED: dismissible full-width banner above masthead. Build the inner content (season band, 4-day timeline, CTAs) as a self-contained `FestivalSeasonCard` component so the same body can later be dropped into a modal without rewriting if the surface changes. Content = season band w/ ritual-tinted bg + 4-day timeline (for multi-day festivals like Chhath) + CTA `Open the Chhath page →` / `Find a ghat near you`.
- [ ] R3 conditional: if `auth.user`, swap right rail dispatch w/ "Your dispatch" (followed cultures + community activity) — DEFERRED to Phase 9 (auth lands there)
- [x] All bilingual titles use Devanagari +1px optical weight
- [x] Hover states on story cards + theme chips
- [ ] Dark mode pass — tokens defined + applied throughout, but no visual QA done yet (defer to Phase 9 dark-mode review)

### Data needed

- [x] `featuredStory` (title, dek, author, hero_url, body_md)
- [x] `wordOfTheWeek` (term_native, transliteration, definition, lang)
- [x] `onThisDay` (year, fact)
- [x] `culturesInSeason` (4 cultures, 1 marked featured)
- [x] `voices` (3 profiles + selected post_quote)
- [x] `upcomingEvents` (5 events w/ place, host community)
- [x] `recentContributions` (4 contributions w/ author + type)
- [x] `peopleToFollow` (4 profiles w/ badges)
- [x] `activeCommunities` (4 w/ member_count + motif)

---

## Phase 4 — Map page (V3 Journey Map)

Reference: `map-wireframes.jsx` MapV3 + shared `BiharMap` component.

### Layout — three-panel (journey-driven)

- [x] **MapNav** (active=Map underlined) — uses shared `Nav` (NavLink active state)
- [x] **Left panel (~180px) — Journeys**:
  - [x] Kicker `Journeys`
  - [x] Journey list cards (active = colored border + bold):
    - [x] Folk painters · 3 stops (haldi)
    - [x] The Chhath route · 7 stops (sindoor) — seeded as 3 stops in v1
    - [x] Monastic Bihar · 5 stops (indigo) — seeded as 3 stops in v1
    - [x] Bhojpuri tongue · 9 stops (peepal) — seeded as 3 stops in v1
  - [x] Diamond divider
  - [x] Secondary `Or filter by` — symbol type swatches (Art/History/Cuisine/Music) w/ color dots (display-only, filter view deferred)
- [x] **Center map (stretchy)**:
  - [x] Header strip — kicker `Journey · Folk painters` + bilingual H1 (`Four villages, one brush`) + Devanagari sub + `Save journey` button
  - [x] Map canvas w/ kolam corners (4-up)
  - [x] Bihar outline from `bihar.geojson` (38 district paths, simplified, dashed)
  - [x] Active journey rendered as **dotted golden path** (`stroke-dasharray: 4 4`) connecting stops in order — color from journey.theme_color
  - [x] Stops as numbered circles (`01`, `02`...) w/ Kalam-style labels (font-hand)
  - [x] Faded background symbols at non-journey places (`opacity: 0.4`)
  - [x] Rivers as soft indigo paths
  - [x] Region labels (TIRHUT, MAGADH, SEEMANCHAL) Courier mono
  - [x] Click stop → detail panel opens for that stop
  - [x] Zoom controls (in/out/reset)
  - [ ] Hover stop → label highlights — DEFERRED (current click-to-select satisfies primary interaction; hover polish in Phase 9 a11y/polish pass)
  - [ ] Pan — DEFERRED (zoom-only is sufficient for 38-district view; pan to Phase 10 mobile pass)
- [x] **Stop carousel below map** (horizontal scroll):
  - [x] One card per stop: `STOP 0N`, place name, symbol count
  - [x] Active stop highlighted parchment-deep + theme-color border
  - [x] Click → opens detail (auto-scrolls active card into view)
  - [ ] Click → scrolls/centers map on stop — DEFERRED (zoom-only canvas; pan-to-stop needs translation math, lump with Phase 10 mobile)
- [x] **Right detail panel (~320px, on stop selection)**:
  - [x] Breadcrumb: Bihar › Place › Stop N
  - [x] Stop image (Placeholder)
  - [x] Bilingual title + symbol-type marker (kicker)
  - [x] Pill tabs: switch among multiple symbols at same place
  - [x] Short description (stop body) + culture pill links
  - [x] Actions: "Open culture page →", "Communities here", "I'm from [Place]"
  - [x] `← Prev stop` / `Next stop →` within journey + position counter

### Behaviors

- [x] No active journey selected: free-explore mode (all symbols visible as faded dots, no path)
- [x] Active journey: only its stops bright; others faded
- [x] District click filters journeys touching that district (also: jumps to stop if district contains one in the active journey)
- [x] URL state: `/map?journey=folk-painters&stop=02` (and `?district=patna` for the filter form)
- [ ] Mobile: detail panel → bottom sheet w/ swipe-between-stops gesture — DEFERRED to Phase 10 (mobile responsive pass)
- [x] Reduced motion: no dashed-path animation (`prefers-reduced-motion` honoured via `useReducedMotion`)
- [x] Keyboard nav: arrow keys move between stops on active journey

### Data

- [x] `places` (38 districts) w/ geometry — seeded in Phase 2
- [x] `symbols` w/ place + type + importance — `useSymbols()`
- [x] `cultures` linked to symbols — joined in `useSymbols()`
- [x] `journeys` (4+ curated) — slug, title, theme color, summary
- [x] `journey_stops` — ordered (position INT) place_id list per journey
- [ ] Diaspora communities (defer) — DEFERRED

---

## Phase 5 — Culture page (V1 Encyclopedia Entry)

Reference: `culture-wireframes.jsx` CultV1.

### Sections

- [x] **CultNav** (active=Cultures) — shared `Nav` (NavLink active state)
- [x] **Hero** — themed bg by category (saffron/haldi/terracotta/indigo/peepal):
  - [x] CornerKolam tl + tr
  - [x] Breadcrumb `CULTURES › ART FORMS › FOLK PAINTING`
  - [x] Kicker `Art form · c. 7th century → present`
  - [x] Bilingual H1
  - [x] Italic tagline
  - [x] Pills: region, practitioner count, community count (follower count → practitioner count, since `follows` requires auth — Phase 9)
  - [x] Buttons: Share, Contribute, Follow (accent) — Follow is local-state only, persistence in Phase 9
- [x] **Pull quote** — center, parchment bg, lotus divider, Devanagari serif italic, attribution. Per-culture override map for hand-curated quotes; falls back to tagline.
- [x] **Body — 2 col** (`2fr 1fr`):
  - [x] **Main column**:
    - [x] Origin & overview (drop-cap on first paragraph + body_md split)
    - [x] Fish divider
    - [x] Gallery (1 large + 4 small placeholders, motif-tinted) — real imagery deferred to content team
    - [x] Sun divider
    - [x] Deep history timeline (left-rail line, golden dot per event) — `culture_timeline_entries` table seeded for Madhubani / Chhath / Bhojpuri; RPC returns ordered entries
    - [x] Notable practitioners (3-up cards w/ portrait placeholder + name + tagline)
  - [x] **Right sidebar**:
    - [x] Originating places (mini BiharMap + pill cards → Map filter)
    - [x] Related communities (cards w/ member count + open link)
    - [x] Related cultures (same category, links + native + tagline + category dot)
    - [x] Cultural tags (sub-elements: foods, attire, instruments, deities) — `cultures.tags` JSONB column seeded for all 12 cultures
    - [ ] Contributors + edit history — DEFERRED: requires `contributions.target` revision history; design with Phase 9 contribute flow
- [x] **Footer nav** — Next/Previous culture in same category (alphabetical within category)

### Behaviors

- [x] Follow toggle (local state for v1; persistence in Phase 9 with auth)
- [x] Drop-cap rendered for first paragraph (Tailwind `first-letter:` utilities)
- [ ] Gallery click → lightbox — DEFERRED to Phase 9 polish (placeholders only at present)
- [x] Category color tints throughout (hero bg, kicker, pull-quote attribution, sidebar dots)
- [ ] Dark mode visual QA — applied via tokens, full QA in Phase 9

### Data

- [x] `culture` w/ relations (use `culture_with_relations` RPC) — typed `CultureWithRelations`
- [ ] gallery images (Storage URLs) — DEFERRED with Storage buckets per Phase 2 risk note
- [x] timeline events — `culture_timeline_entries` table (id, culture_id, position, year_label, body_md) seeded for Madhubani (6) / Chhath (4) / Bhojpuri (4)
- [x] practitioners (profiles via `profile_cultures`) — RPC returns up to 12

---

## Phase 6 — Community page (V1 Introduction First)

Reference: `community-wireframes.jsx` CommV1.

### Sections (outsider — not joined)

- [x] **CommNav** (active=Communities) — shared `Nav`
- [x] **Banner** (~180px, kolam corners 4-up + diagonal haldi-stripe overlay)
  - [x] Lotus avatar overlapping bottom-left
  - [x] Stamp: `EST · YYYY · PLACE` (top-right, mono)
- [x] **Header**:
  - [x] Kicker `A Community · समुदाय`
  - [x] Bilingual H1
  - [x] Pills: linked Culture, linked Place, member count
  - [x] Buttons: Share, Request to join (accent) — local toggle until Phase 9 auth
- [x] **Lotus divider**
- [x] **Story-first section** (`1.5fr 1fr`):
  - [x] Lead-in heading + manifesto with drop-cap + pull-quote (per-community lead/quote map; falls back to manifesto_md)
  - [x] Values 2x2 grid (4 universal community values for v1)
  - [x] Gallery 1+4 placeholders ("What we have made")
  - [x] Sidebar: Rooted in (place + practising), Stewards (founders + mods), Origins (mini BiharMap + top origins), Upcoming events
  - [x] Insider teaser block (dashed haldi border, "Inside the circle" CTA → join)
- [x] **Members preview** — covered by Stewards in sidebar; full grid lands in Members tab
- [x] **Recent activity teaser** — covered by InsiderTeaser invitation
- [x] **Gate**: `Request to join` block w/ values list

### Sections (insider — joined)

- [x] **Tabs**: Feed · Events · Members · Resources · About
- [x] **Feed tab**:
  - [x] Composer (text + image/audio/event/poll action shortcuts)
  - [x] Post cards: author + origin→current, type pill, content, pin badge, reactions (`🪔 lit up`, `🎵 felt this`, `↗ comment`)
- [ ] **Events tab** — placeholder for now; full events list in Phase 8 with the Event page work
- [ ] **Members tab** — placeholder; filter UI lands with auth in Phase 9
- [ ] **Resources tab** — placeholder; pinned-content schema not modelled yet
- [x] **About tab** — renders manifesto_md as plain about copy

### Behaviors

- [x] Outsider→insider transition on join (LOCAL toggle for v1; real `join_community` RPC + auth in Phase 9)
- [x] Pinned posts get a Madhubani-inspired haldi border (subtle ring shadow)
- [ ] Mod actions visible only to mods — DEFERRED to Phase 9 (needs auth + role check on `community_members`)
- [ ] Mobile: sidebar → tabs — DEFERRED to Phase 10 (mobile responsive pass)

### Data

- [x] `community` + relations (culture + place + member count)
- [x] `community_members` query w/ profile origin/current
- [x] `posts` for feed (pinned-first, recency, 10-card window — pagination cursor in Phase 9)
- [x] Seeded posts so insider feed has content (10 posts across 6 communities)

---

## Phase 7 — Profile page (V3 Passport / Journal + V1 featured work)

Reference: `profile-wireframes.jsx` ProfV3 (base) + ProfV1 (featured-work block merged in).

### Sections

- [ ] **ProfNav**
- [ ] **Header strip** (indigo-tinted bg):
  - [ ] Kicker `An identity · परिचय` (indigo)
  - [ ] Stamp: `BIHARI PLATFORM · PROFILE CARD · NO. 00341` (Courier mono)
- [ ] **Passport card** (border:2px indigo, parchment-deep bg, 4 kolam corners):
  - [ ] 3-col grid: photo / details / metadata
  - [ ] **Photo column**: 110×130 framed photo box + `PHOTO` Courier label
  - [ ] **Details column**:
    - [ ] `NAME / नाम` + bilingual H3
    - [ ] `KNOWN FOR` + italic tagline
    - [ ] `ORIGIN / मूल` + bilingual place
    - [ ] `NOW / अभी` + bilingual place
    - [ ] `LANGUAGES` + pill row (मैथिली / भोजपुरी / हिन्दी / English)
  - [ ] **Metadata column** (right):
    - [ ] `ISSUED · Mon YYYY` + `NO · NNNNN` Courier mono
    - [ ] Sun motif stamp (dashed sindoor border, 60×60)
- [ ] **Cultures stamped** — 6-col grid:
  - [ ] Each stamp: dashed border (category color), tilted (`rotate(-2deg)/1deg/-1deg/2deg/-1deg/1deg`), motif + category label + bilingual name
- [ ] **Fish divider**
- [ ] **Journal entries + Communities** (2-col):
  - [ ] **Left** — `Journal entries · recent`:
    - [ ] List items (title + media-type/duration Courier sub)
  - [ ] **Right** — `Communities` (list w/ membership status) + `Links · बाहर` external links
- [ ] **Featured work** (merged from V1) — 2-up pinned items:
  - [ ] Each card: image placeholder + bold title + Courier media/duration meta
- [ ] **Achievements** (from V1) — 5-up coin-style badges (border, motif, label)
- [ ] **Recent activity timeline** — posts/joins/follows/contributions

### Behaviors

- [ ] Other-user view = read-only
- [ ] Own view: edit-pencil hover affordances on passport card sections
- [ ] Tilted stamps respect `prefers-reduced-motion` (drop rotation)
- [ ] Click culture stamp → Culture page
- [ ] `profile_no` is sequential SERIAL stamp ID

### Data

- [ ] `profile` + origin/current places + languages JSONB
- [ ] `profile_cultures` (kind=stamped) — 6 stamps
- [ ] `profile_featured` — pinned posts/contributions
- [ ] `journal_entries` — recent author posts/contributions (RPC)
- [ ] `communities_joined`
- [ ] `external_links` (column on profiles, JSONB array of `{label, url}`)
- [ ] `achievements`
- [ ] `recent_activity` (RPC)

---

## Phase 8 — Event page (V1 Classic + sub-events from V3)

Reference: `event-wireframes.jsx` EventV1 (base) + EventV3 sub-events concept (day-by-day timeline + what-to-bring).

### V1 base — Classic

- [ ] EventNav
- [ ] Cover image full-bleed (280px)
- [ ] Header (`2fr 1fr`):
  - [ ] **Main**:
    - [ ] Kicker `Festival · Chhath` (category color)
    - [ ] Bilingual H1
    - [ ] Meta row: 📅 date, 📍 location, 🪔 host
    - [ ] RSVP buttons: Going (count) / Interested (count) / Can't make it / Add to calendar / Share
    - [ ] Sun divider + About body
    - [ ] Quote callout (sindoor border)
    - [ ] Diamond divider + Location map snippet (linked to Map page)
  - [ ] **Sidebar**:
    - [ ] Hosted by (community card w/ ornament + member count)
    - [ ] Linked culture
    - [ ] Attendees (avatar grid + `+N more` + origin breakdown Courier mono)

### Sub-events block (from V3, conditional when `event.children.length > 0`)

- [ ] Section divider + kicker `Day-by-day · दिन-प्रति-दिन` (or `Schedule` if non-festival)
- [ ] Horizontal grid (N children, dashed connecting line at top):
  - [ ] Per child: numbered circle (current day = sindoor accent), card with:
    - [ ] Kicker `Day N · Date`
    - [ ] Bilingual H3 sub-event name
    - [ ] Italic short description
    - [ ] If active sub-event: `This is the event` accent pill
- [ ] Click sub-event → navigate to `/events/<child-slug>` (child events are full events too)

### Optional "What to bring" block (when `event.what_to_bring` non-null)

- [ ] Kicker `What to bring · क्या लाएँ`
- [ ] 2-col bilingual checklist (dashed-border items, checkbox left + EN/Devanagari label)
- [ ] CTA `Full list & recipe →`

### Behaviors

- [ ] Parent festival event auto-shows sub-events timeline
- [ ] Sub-event has back-link to parent
- [ ] Current day determined by `now` vs sub-event `starts_at`
- [ ] RSVP at parent level cascades intent (or per-day RSVP if user opts in)

### Data

- [ ] `event` + linked culture + host community + place
- [ ] `event.parent_event_id` — for sub-events; null = top-level
- [ ] `event.what_to_bring` — JSONB array of `{en, native, optional?: bool}`
- [ ] `event_rsvps` — counts + current user state
- [ ] Attendee origin breakdown (RPC)
- [ ] Children query: `SELECT * FROM events WHERE parent_event_id = :id ORDER BY starts_at`

---

## Phase 9 — Globals + dark mode + a11y

- [ ] **SearchModal** — Cmd+K activation, unified search across places/cultures/communities/profiles, results grouped w/ motif icons
- [ ] **AuthModal** — magic-link email + Google, bilingual welcome copy
- [ ] **EmptyState** — lotus + bilingual H3 + italic prompt + CTA
- [ ] **Loader** — animated kolam (rotating SVG, respects reduced-motion)
- [ ] **Toast** — 4 variants: success (peepal), accent (sindoor), pending (haldi), offline (dust)
- [ ] **LanguageSelector** — 5 langs (English / हिन्दी / भोजपुरी / मैथिली / मगही)
- [ ] **Dark mode**:
  - [ ] Base: `#1C1615` warm charcoal (NOT pure black)
  - [ ] Parchment → clay
  - [ ] Haldi → muted brass (`#A07A2D`)
  - [ ] Test every page; no "dimmed light theme" feel
- [ ] **A11y**:
  - [ ] WCAG AA contrast on warm palette (axe-core check per page)
  - [ ] Devanagari font fallback chain
  - [ ] Map keyboard nav (tab between symbols, arrows within place)
  - [ ] Alt text on cultural imagery (educational)
  - [ ] `prefers-reduced-motion` disables map + pattern animations
  - [ ] 200% zoom holds layout

---

## Phase 10 — Mobile responsive

- [ ] Map detail panel → bottom sheet (drag handle)
- [ ] Community sidebar → tabs
- [ ] Profile sections stack
- [ ] Mobile nav drawer (hamburger)
- [ ] Home: 3-col hero collapses to single col, image-first
- [ ] Test at 375px (iPhone SE), 768px (iPad), 1024px+

---

## Verification (final)

- [ ] `supabase start` boots local stack; Studio at `localhost:54323`
- [ ] `npm run dev` boots clean → `localhost:5173`
- [ ] All 7 routes render zero console errors
- [ ] Golden path: Home → Featured culture → Culture page → Linked community → Request join → Profile → Map → Symbol detail
- [ ] Dark mode toggle: warm charcoal preserved
- [ ] Mobile (375px): no horizontal scroll
- [ ] Bilingual: Devanagari +1px optical weight
- [ ] Lighthouse a11y ≥ 90
- [ ] RLS verified: anon read OK, anon write fails
- [ ] Reduced-motion disables animations
- [ ] 200% zoom: layout intact

---

## Risks / deferred

- Real Bihar imagery (use `Placeholder` component v1; flag for content team)
- Supabase Storage buckets (images, audio) — DEFERRED until first upload surface (Phase 7 profile edit, Phase 9 contribution attachments). Local stack already exposes Storage at `/storage/v1`; enable buckets in `config.toml` `[storage.buckets.*]` when needed. Until then, use `Placeholder` everywhere a hero/portrait would go.
- UI i18n full translation (scaffold w/ react-i18next, defer translations)
- Drag-reorder profile (`@dnd-kit/core`, lazy-load)
- Map perf (38 paths trivial; virtualize symbol layer if needed)
- Diaspora map view (defer if no diaspora dataset)
