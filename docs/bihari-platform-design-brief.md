# Bihari Community Platform — Design Brief

## Project Overview

A web platform serving as a community for Biharis (people of Bihari origin, including the diaspora). It is part living archive, part social network, part cultural exploration tool. The platform celebrates Bihar — its geography, culture, people, and traditions — while giving the community a space to gather, contribute, and connect.

The platform should feel **rooted in place and culture**, not like a generic social network with a Bihar skin. Visual identity, typography, color, and motifs should all reinforce that this is unmistakably a Bihari space.

---

## Target Users

- Biharis living in Bihar who want to explore and celebrate their local culture
- Bihari diaspora across India and globally, seeking connection to roots
- Students, researchers, and enthusiasts of Bihari culture
- Content contributors — artists, musicians, writers, historians

The emotional hook is **pride and belonging**. Everything visual should reinforce: "this place understands where I come from."

---

## Visual Direction

The platform has **two distinct visual registers**:

### 1. Home Page — Editorial / Magazine Style
- Clean, literary, storytelling-forward
- Think *The New Yorker* meets *National Geographic* meets a curated cultural publication
- Generous whitespace, restrained palette, strong typography hierarchy
- Editorial section labels (small caps, letter-spaced)
- Long-form storytelling treated with reverence
- Cultural motifs appear as subtle accents, not decoration

### 2. All Other Pages — Richly Cultural
- Unapologetically themed with Bihari visual heritage
- Ornamental dividers, decorative borders, motif accents
- Warm, earthy palette with vivid cultural color accents
- Bilingual typography (English + Devanagari) treated as first-class
- Madhubani-inspired line work, geometric folk art patterns
- Each culture or region can have its own thematic tinting

### Overall Design Principles
- **Reverence for content**: cultural content is never decoration; it *is* the experience
- **Connectedness**: every page should have 3–5 natural paths to related entities
- **Bilingual by default**: English + Devanagari/native scripts wherever names appear
- **Diaspora-aware**: location shown as "Origin → Current" (e.g., "Patna → Bangalore")
- **Dark mode must be beautiful**: cultural richness translated, not stripped

---

## Color Palette

Build the theme around earthy, warm, culturally resonant tones. Avoid generic SaaS blues/greens as primaries.

### Primary Palette (suggested — iterate as needed)
- **Sindoor red** `#B03A2E` — accent, alerts, "new" markers, CTA accents
- **Haldi gold** `#C9933C` — primary cultural accent, ornamental dividers
- **Kesariya saffron** `#E07A3B` — warm highlights, hover states
- **Indigo (neel)** `#2C3E6B` — secondary accent, deep contrast
- **Peepal green** `#5D7F4C` — organic accents, nature references
- **Terracotta** `#A85438` — warm earth tone for backgrounds
- **Cream parchment** `#F7F1E3` — warm off-white for page backgrounds
- **Ink black** `#1C1917` — text
- **Dust gray** `#A8A29E` — muted text, borders

### Semantic Mapping
- Each culture category gets a tonal family:
  - Festivals → Sindoor/Saffron
  - Art forms → Haldi/Ochre
  - Cuisine → Terracotta/Warm browns
  - Languages → Indigo/Deep blues
  - Music/Dance → Peepal green/Earthy greens
  - History → Aged parchment / Sepia

This lets users subconsciously navigate by color association.

### Dark Mode
- Base: deep warm charcoal (`#1C1615`), not pure black
- Accents: desaturated versions of the palette above
- Parchment becomes dark clay; gold becomes muted brass

---

## Typography

### Font Pairing
- **Display / Headlines**: A warm, literary serif with humanist feel
  - Options: *Fraunces*, *Source Serif Pro*, *Cormorant Garamond*, *Lora*
- **Body / UI**: A clean, highly-readable sans-serif
  - Options: *Inter*, *Source Sans 3*, *Public Sans*
- **Cultural accent / Native script**: A quality Devanagari font
  - Options: *Mukta*, *Tiro Devanagari Hindi*, *Baloo 2*, *Noto Serif Devanagari*
- **Editorial flourish (sparing use)**: A handwritten or calligraphic script for quotes, pull-text
  - Options: *Caveat*, *Kalam* (has Devanagari support too)

### Hierarchy Guidelines
- Page titles: Serif, 36–44px, weight 500–600
- Section titles: Serif, 22–28px, weight 500
- Editorial labels (kickers): Sans, 11px, letter-spaced 1.5px, uppercase
- Body copy: Sans, 15–16px, line-height 1.7
- Devanagari: matched visually to the Latin equivalent (often needs +1–2px to match optical weight)

### Bilingual Treatment
When showing a culture or place name:
```
Madhubani · मधुबनी
```
Or in stacked form:
```
Madhubani
मधुबनी
```
The Devanagari should never feel like an afterthought — it should feel equally weighted.

---

## Motifs & Ornamental Elements

Use these as accents — never over-decorate. One or two motifs per view.

- **Madhubani line patterns** — fish, peacock, sun, lotus, bamboo — stylized as thin-line SVG borders
- **Geometric folk patterns** — repeating diamond/triangle bands (alpona-inspired)
- **Kolam-style corner flourishes** — for card corners, dividers
- **Lotus dividers** — section separators
- **Fish motif** — a Bihari auspicious symbol, can be used as an ornamental marker or "featured" tag
- **Chhath sun** — stylized sun with rays, reserved for festival/seasonal themes
- **Architectural archway frames** — for hero images (Nalanda-inspired)

All motifs should be **simple, line-based, monochromatic** — not full-color illustrations. They are decoration, not content.

---

## Core Entities (for context when designing)

The platform revolves around five interconnected entities:

1. **Places** — Bihar's geography, hierarchical (state → district → city → landmark), each with coordinates and importance rank
2. **Symbols** — points on the map representing attractions, history, festivals, folk arts, cuisine, notable people, folklore (each has a type and links to a place and optionally a culture)
3. **Cultures** — knowledge pages for festivals, art forms, cuisines, languages, crafts, rituals, music, dance
4. **Communities** — social groups with members, posts, events; reference cultures and places
5. **Profiles** — users with origin place, followed cultures, joined communities, portfolio links, achievements
6. **Events** — time-bound gatherings (Chhath meetups, exhibitions), linked to places/communities/cultures
7. **Posts** — content within communities, taggable with places/cultures/profiles

Everything cross-references everything else. Designs should surface these relationships naturally — a Culture page shows its originating Places, related Communities, and Contributors; a Profile shows origin Place, followed Cultures, joined Communities.

---

## Pages to Design

### 1. Home Page (Magazine-Style Editorial)

**Goal**: Inspire curiosity. Feel like opening a beautifully-designed magazine about Bihar.

**Sections (in order):**

1. **Global Nav** — logo with wordmark (English + Devanagari), nav links (Map, Cultures, Communities, About), search icon, sign-in/profile
2. **Hero** — full-width rotating editorial spread: large cultural photograph with a literary tagline overlaid. Subtle Kolam corner ornaments. Tagline example: "A land where every river has a story, every wall a painting, every meal a memory."
3. **Map Teaser** — editorial-styled preview of the interactive map (stylized, not literal). Small captioned symbols showing what can be explored. "Begin exploring →" CTA.
4. **Story in Focus** — long-form featured piece, image + headline + dek + first paragraph. Treated like a magazine feature. Byline, read-time, publication date.
5. **Cultures of the Season** — 3–4 culture cards with rich imagery, treated like magazine feature tiles. Cultural category color-coded.
6. **Voices from the Community** — 2–3 post excerpts with author attribution, showing life on the platform. Feels like letters-to-editor or community dispatch.
7. **Active Communities** — simple list/grid with member counts, subtle ornamentation.
8. **Upcoming Events** — event cards (date block on the left, details on right), place and culture tags shown.
9. **Editorial Sidebar Content** (possibly in a 2-col section) — "On This Day in Bihar" / "Word of the Week (Bhojpuri/Maithili)" / quotes
10. **Footer** — rich footer with newsletter sign-up, sitemap, cultural credit/acknowledgments, contributors section

**Typography note**: Home page leans hardest on the serif. Body copy can be slightly larger than other pages to reinforce editorial feel.

---

### 2. Interactive Map Page

**Goal**: A portal for exploration. Feels like unfolding a beautifully illustrated map of Bihar.

**Layout** — three-panel:

- **Left sidebar (narrow, ~180px)**: 
  - Symbol type filters (Attractions, History, Festivals, Folk Arts, Cuisine, Notable People, Folklore) — each with its own small motif icon
  - View toggle: "Bihar" / "Diaspora" (diaspora shows Bihari communities worldwide)
  - Zoom level indicator
  
- **Center (main, stretchy)**: 
  - The stylized map of Bihar (illustrative, not literal Google Maps)
  - District boundaries rendered as delicate line work
  - Symbols scattered by coordinates, rendered as small ornamental icons (each symbol type has its own visual style)
  - Hover: symbol label appears, place gently highlights
  - Click: symbol selected, place gets a soft spotlight, side panel opens
  - Zoom/pan controls, minimalist
  - "Explore by district" dropdown (jump-to)
  
- **Right side panel (~300px, appears on selection)**:
  - Breadcrumb: State › District › City › Landmark
  - Large imagery of the selected symbol
  - Title (bilingual) with the symbol-type marker
  - Pill tabs at top to switch between other symbols at the same location (if the place has a Madhubani symbol AND a cuisine symbol AND a notable person, tabs switch between them)
  - Short description + "Read full story →" link to Culture page (if applicable)
  - **Actions**: "Open culture page →", "See communities here (N) →", "I'm from [Place]" button
  - Related symbols at neighbouring places

**Interaction details**:
- Map at state zoom shows only high-importance symbols (rank ≥ 8)
- Zooming in progressively reveals more symbols
- Selecting a district can filter all symbols to just that district
- URL reflects current state (`/map?place=madhubani&symbol=painting`) for shareable links
- Mobile: the side panel becomes a bottom sheet

---

### 3. Culture Page (Richly Themed)

**Goal**: Feel like an entry in a living cultural encyclopedia. Reverent, detailed, beautiful.

**Sections (in order):**

1. **Hero** — full-width, rich themed background based on culture category (festival → saffron; art form → ochre; cuisine → terracotta). Bilingual title (large serif), category label, region/period metadata. Ornamental divider below. "Follow" and "Contribute" buttons.
2. **Featured Quote** — a pull-quote in serif italic on cream/parchment background, setting emotional tone. E.g., "A painting is not decoration — it is the wall remembering a wedding, a harvest, a god who came to visit."
3. **Origin & Overview** — rich prose, comfortable reading width, first letter as drop-cap optional
4. **Gallery** — curated image grid (not a default CMS gallery — should feel intentional, with captions)
5. **Deep History** — expandable timeline or chronological section
6. **Originating Places** — linked pill cards leading back to the Map for each place
7. **Related Communities** — cards showing communities that celebrate/practice this culture
8. **Notable Practitioners** — profile cards with photos, short bios
9. **Related Cultures** — soft-linked pill cards (e.g., Madhubani ↔ Sujani ↔ Manjusha — all folk painting traditions)
10. **Cultural Tags** — sub-elements like associated foods, attire, instruments, deities, festivals
11. **Contributors & Discussion** — contributors list with acknowledgment, discussion/comments section, edit history
12. **Footer navigation** — "Next culture →" and "Previous culture" in the same category

**Rich theming cues**:
- Ornamental section dividers (◆ ── SECTION NAME ── ◆ or motif-based)
- Sepia/warm tones throughout
- Devanagari titles prominent and beautiful
- Pull-quotes in serif italic
- Category-based color tinting throughout the page

---

### 4. Community Page

**Goal**: Feel like a vibrant gathering place. Social but cultured.

**Layout**:

- **Banner section (~140px tall)** — customizable banner image with ornamental corner flourishes. Community icon sits at the left, overlapping the banner.
- **Community header**:
  - Community name (bilingual if applicable)
  - Description/tagline
  - Referenced culture pill + referenced place pill (both clickable, leading to Culture/Map pages)
  - Member count, post count
  - Primary CTA: "Join" / "Joined ✓"
  - Secondary: Notifications, Share, More
- **Tab bar**: Feed · Events · Members · Resources · About
  
- **Main content (feed view)** — two-column:
  
  **Left (main, ~70%)**:
  - Composer ("Share something with [community name]..."), supports text, image, video, link, event, poll
  - Post list:
    - Post card: author avatar + name + origin → current, timestamp, post type indicator
    - Post content (respecting type)
    - Tagged cultures/places/people as small pills
    - Reactions (culturally-appropriate — consider "🪔 lit up" or "🎵 felt this" as options alongside like)
    - Comment count, share
    - Moderator actions (if applicable)
  
  **Right sidebar (~30%)**:
  - About this community (short description)
  - Pinned posts (2–3, with small icons)
  - Rules / community values
  - Linked culture card (with imagery)
  - Linked place card
  - Moderators (avatars + names)
  - Related communities

**Events tab**: calendar view or timeline, event cards with date/location/RSVP
**Members tab**: grid of member cards (avatar, name, origin, joined date); filter by role, origin, activity
**Resources tab**: curated content (articles, videos, guides) pinned by mods
**About tab**: extended description, rules, history of the community, moderator team

**Richly themed cues**:
- Subtle Madhubani-inspired border on pinned/special posts
- Culturally-resonant reaction icons
- Ornamental accents on the event cards

---

### 5. Profile Page (Richly Themed + Highly Personalizable)

**Goal**: A personal cultural portfolio. Feel like the user's own curated cultural space.

**Layout**:

- **Banner section** — customizable (user can upload, or pick from preset Bihari artwork / patterns)
- **Profile header overlap**:
  - Avatar (circular, with ornamental ring)
  - Display name (bilingual)
  - Tagline/title (e.g., "Folk musician · Historian · Thekua enthusiast")
  - Origin → Current location (e.g., "Patna → Bangalore"), both linked to Map
  - Follow / Message / Share buttons
  - Edit profile (if own)
- **Left column (~60%)**:
  - **About section** — rich text bio
  - **Portfolio & Links** — user-added external links (website, GitHub, Behance, SoundCloud, Instagram), each with icon + label
  - **Achievements** — grid of earned badges (auto-earned like "Founding 100", "Storyteller"; user-added like specific community contributions). Each badge has icon + title + description.
  - **Featured Content** — pinned posts/contributions the user wants to highlight
  - **Recent Activity** — timeline of posts, comments, joined communities, followed cultures
- **Right column (~40%)**:
  - **From / Current** — origin place card with image
  - **Followed Cultures** — pill cards with the culture's category color
  - **Joined Communities** — list with icons
  - **Contributions** — culture pages edited, symbols added (future-facing but worth designing space for)
  - **Impact/stats** — posts, comments received, contributions (small, tasteful metrics)

**Personalization controls** (if own profile, in edit mode):
- Theme color picker (from cultural palette)
- Section reordering (drag-to-reorder)
- Toggle visibility on sections
- Custom pinned content
- Pattern/motif selector for banner frame

**Richly themed cues**:
- Ornamental ring around avatar (can be pattern-based, user-selectable)
- Achievement badges styled as cultural tokens (coin-like, seal-like)
- Culture follow pills use each culture's color-category

---

### 6. Event Page (Dedicated View)

Dedicated page accessed when clicking an event (from community, map, or search).

- Hero with event banner/cover
- Title (bilingual), date/time, location
- RSVP buttons (Going / Interested / Not going) with current counts
- Description (rich text)
- Location map snippet linked to Map page
- Host community card
- Linked culture (if festival-related)
- Attendee list (with origin info — interesting for diaspora meetups)
- Comments/discussion
- Share / add to calendar

---

### 7. Global Components

These appear across all pages — design them as a coherent system.

- **Top nav bar** — logo, main nav links, search (opens global search modal), notifications bell, profile avatar
- **Search modal** — unified search across places, cultures, communities, profiles, events. Results grouped by entity type with small icons.
- **Footer** — multi-column: About, Explore (Map, Cultures, Communities), Contribute, Community guidelines, Language selector, Acknowledgments section
- **Language selector** — English / हिन्दी / भोजपुरी / मैथिली / मगही (at minimum UI; content comes later)
- **Authentication modal** — sign-in/sign-up with email, Google, etc. Include a small cultural welcome message
- **Loading states** — use ornamental motifs as subtle spinners (e.g., rotating Kolam pattern)
- **Empty states** — illustrated with Bihari motif + warm prompt text
- **Toast notifications** — styled with cultural accent border

---

## Responsive Behavior

- **Desktop-first design** — the map and culture pages benefit from horizontal real estate
- **Tablet** — map sidebar collapses to icon rail; community sidebar moves below feed
- **Mobile**:
  - Map's side panel becomes bottom sheet
  - Culture page sections stack naturally
  - Community sidebar becomes tabs or collapsible section
  - Profile sections stack; customization UI simplified

---

## Accessibility Requirements

- All text meets WCAG AA contrast (especially important with warm palette)
- Devanagari and other scripts rendered with proper font support and fallbacks
- Keyboard navigation throughout the map (tab through symbols, arrow keys to switch between symbols at a location)
- Screen-reader-friendly alt text for cultural imagery (educational opportunity)
- Reduced-motion mode disables map animations, pattern animations
- Support zoom to 200% without layout breakage

---

## Key Design Deliverables

Please produce:

1. **Home page** — full design, desktop + mobile
2. **Map page** — full design with a selected-symbol state, desktop + mobile (showing bottom sheet)
3. **Culture page** — full design with a representative culture (suggest: Madhubani), desktop + mobile
4. **Community page** — full design with feed tab active, desktop + mobile
5. **Profile page** — full design (other user's view, and own-profile edit mode), desktop + mobile
6. **Event page** — full design, desktop + mobile
7. **Global components** — nav bar, search modal, footer, auth modal, empty states, toasts
8. **Design tokens** — documented color palette, typography scale, spacing system, motif library
9. **Dark mode variants** — for every major view

---

## Tone & Voice (for copy in designs)

- **Warm but not saccharine** — this is a community, not a brochure
- **Literary where appropriate** — home page and culture pages can be poetic
- **Direct where appropriate** — community actions, profile settings should be clear and fast
- **Bilingual embrace** — small phrases of Hindi/Bhojpuri/Maithili sprinkled tastefully ("स्वागत है" — welcome), never performative
- **Diaspora-aware** — the copy should welcome someone in Queens, NY as naturally as someone in Patna

### Sample copy for reference
- Hero tagline: *"A land where every river has a story, every wall a painting, every meal a memory."*
- Empty state (no communities joined yet): *"Your community awaits. Find people from your district, your language, your favorite thekua recipe."*
- Profile empty bio prompt: *"Tell the community where you're from — and where you're going."*

---

## What NOT to Do

- ❌ Don't use clip-art of temples, gods, or generic "Indian" iconography
- ❌ Don't stereotype — Bihar is not just Chhath, Litti-Chokha, and IAS aspirants
- ❌ Don't treat Devanagari as an afterthought (tiny, squeezed below English)
- ❌ Don't over-decorate — restraint with motifs is key
- ❌ Don't default to a generic social media card aesthetic for the community pages
- ❌ Don't make dark mode just "dim the light theme" — it needs its own craft
- ❌ Don't use Bollywood stock imagery — use real Bihar, real people, real art
- ❌ Don't design with only young urban users in mind — the platform is for grandparents too

---

## References & Inspiration

- **Madhubani paintings** — for line work, motif language, composition
- **The Mithila Museum** and its catalogues — for cultural styling
- **Warm editorial publications** — *The New Yorker*, *The Paris Review*, *The Caravan* (Indian long-form)
- **Sites like Himal Southasian, Scroll.in's longform** — for Indian editorial sensibility
- **Obsidian, Readwise, Are.na** — for the sense of a "personal cultural space" on profiles
- **Pinterest search**: "Madhubani minimal", "Bihari folk art line drawing", "Kolam border pattern"

---

## Final Note

The design should make a Bihari person feel **seen, celebrated, and at home**. It should make a non-Bihari person curious and invited-in. The moment someone lands on the home page, the feeling should be: *this is something different, something made with love, something that understands.*

Restraint + reverence + craft > maximalist + generic + templated.
