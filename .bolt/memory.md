# Project memory

## Product intent & audience

- "Explore Tiruvannamalai" — premium tourism/travel-guide website for Tiruvannamalai district, Tamil Nadu, India (temples, girivalam, ashrams, nature, festivals, food, stays).
- Audience: travelers/tourists planning visits; frontend-only, no backend.
- IA: 9-item navigation — Home, Destinations, Explore Map, Trip Planner, Hotels & Food, Travel Guide, Events, Gallery, About Us.
- Built pages: Homepage, Destinations, Destination Details (dynamic `/destinations/:slug`, all 12 destinations), Events & Festivals, Explore Map (interactive Leaflet), Hotels & Stays, and About Us.
- Hotels & Stays page: "Find Your Perfect Stay" hero with breadcrumb; six category cards with listing counts; working filters (name search, type, area, price band, price sort, clear-all; mobile filter collapse); eight fictional sample property cards; reusable property detail pages with gallery + lightbox; Book/Contact buttons are visibly disabled placeholders with "booking not functional" note; top banner explains listings are illustrative.
- About Us page (latest): hero with "About Explore Tiruvannamalai" + landscape photo + breadcrumb; Our Story (no invented founding date/affiliations); Our Mission (5 points: promote district-wide tourism, surface lesser-known destinations, showcase Tamil culture/heritage, easy travel info, support local awareness); Our Vision (discoverable, visitor-friendly, respectful of culture/heritage/environment — dark green card); "What You Can Explore" — 6 cards (Spiritual Destinations, Nature & Hills, Heritage & Culture, Food & Local Experiences, Hotels & Accommodation, Travel Information) each linking to real existing routes; "Why Explore Tiruvannamalai" — 5 rows; "Responsible Tourism" — 6 dark-theme cards (temples/traditions, clean nature, wildlife, local communities, responsible travel, photography etiquette); "Your Journey Starts Here" CTA with working buttons to Explore Destinations and District Map.
- Build roadmap remaining placeholders: Trip Planner (explicitly postponed by user — do not implement), Travel Guide, Gallery.

## Brand personality & voice

- Premium, warm, inviting travel/hospitality tone; evocative but not overwrought; honest "growing guide" framing.
- Never invent verified visitor facts, dates, stats, hours, fees, founding history, government affiliation, contact numbers, addresses, ratings, availability, or coordinates; show "Information not available yet" / clearly-labelled sample data. Hotels content is fictional demonstration data, explicitly labelled.

## Visual design & UX direction

- Colors: forest green + emerald primary palette on white/warm sand neutrals; dark green contrast sections and footer; dark gradient overlays for text on photos.
- Typography: Cormorant Garamond (serif display) + Jost (sans body).
- Components: rounded elegant cards, subtle shadows, generous spacing, image-led layouts, license-free photography; amenity chips on property cards.
- Navbar: sticky; transparent over homepage hero → solid white with shadow on scroll/other pages; animated active-link pill; mobile hamburger → slide-in menu with staggered links.
- Filter pattern (shared by Destinations and Hotels pages): dropdowns + search, clear-filters button only when active, animated grid rearrangement, live counts; responsive 1→2→3(→4) column grids.
- Inner-page pattern: photo hero with breadcrumb (Home / …), title, subtitle — used on Destinations, Events, Destination Details, Hotels & Stays, About Us; reuse for remaining placeholder pages.
- About Us layout pattern: alternating text/photo sections; white card for Mission, dark green card for Vision, dark-themed card grid for Responsible Tourism, centered CTA section — candidates for reuse on Travel Guide/Gallery pages.
- Motion: scroll reveals, fade/slide, staggered cards, image hover zoom, subtle parallax; all respect reduced-motion.
- Language selector: English / தமிழ் dropdown, UI-only, persisted locally.
- Footer: 4 columns with generic contact placeholders; responsive copyright bar.
- Mobile-first; strict prevention of horizontal overflow; fully responsive across phone/tablet/laptop/desktop.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind CSS + Lucide icons + Framer Motion; `@/` path alias (per `.bolt/prompt`).
- User explicitly requires not recreating the project and not modifying existing pages; Navbar/Footer kept intact; only tiny lint-cleanup edits to existing files allowed. Watch for curly apostrophes in single-quoted TS strings — caused lint errors twice; prefer straight apostrophes or escaping.
- Shared data modules feed multiple pages: destination data (grid + detail + nearby + map), events data (homepage + Events), accommodation data (Hotels grid + detail + category counts).
- All buttons navigate to real routes — no dead links; placeholder pages styled "coming soon".
- Map markers use a shared marker-styles module; Leaflet/OSM with attribution. Only 6 of 10 mapped destinations have verified coordinates; others show "Map point not available yet" — no guessed coordinates.
- Favourites are React state toggles, frontend-only; native share API with clipboard fallback; lightbox supports keyboard navigation.
- Hotels page uses local mock data only; no fake phone numbers, addresses, ratings, or availability; booking/contact actions are disabled placeholders.
- Build, typecheck, and lint verified clean after About Us work.

## Open questions & assumptions

- Language selector is display-only — actual English/Tamil i18n unresolved.
- Visitor info (fees, hours, coordinates, map links) mostly unverified; 4 destinations still lack verified coordinates for map pins.
- Hotels listings are fictional samples — real verified properties to be collected later; booking remains non-functional by design until then.
- Remaining placeholder pages (Trip Planner — postponed, Travel Guide, Gallery) need content sourcing decisions (static data vs API).
- Favourites persist only in React state — no localStorage sync yet.
- Homepage map preview placeholder not yet wired to the Explore Map implementation.
- Festival/lunar dates are placeholders pending verification; contact details to be filled with real info later.