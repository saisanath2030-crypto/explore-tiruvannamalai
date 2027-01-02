# Project memory

## Product intent & audience

- "Explore Tiruvannamalai" — premium tourism/travel-guide website for Tiruvannamalai district, Tamil Nadu, India (temples, girivalam, ashrams, nature, food, stays).
- Audience: travelers/tourists planning visits; frontend-only, no backend.
- Navigation: Home, Destinations, Explore Map, Hotels & Food, Travel Guide (placeholder), About Us. Trip Planner, Events, and Gallery pages were fully removed (routes, files, data, orphaned components).
- Built pages: Homepage, Destinations, Destination Details (dynamic `/destinations/:slug`, 12 destinations), Explore Map (interactive Leaflet), Hotels & Stays, About Us.
- Hotels & Stays: hero; six category cards with counts; filters (search, type, area, price band, sort, clear-all); eight fictional sample properties; detail pages with gallery + lightbox; Book/Contact buttons disabled with "booking not functional" note.
- About Us: Our Story (no invented dates), Mission, Vision (dark green card), "What You Can Explore" 6 cards, "Why Explore" rows, Responsible Tourism cards, CTA.
- Remaining placeholder: Travel Guide page only ("coming soon" styling).

## Brand personality & voice

- Premium, warm, inviting travel/hospitality tone; evocative but not overwrought; honest "growing guide" framing.
- Never invent verified visitor facts, dates, stats, hours, fees, founding history, affiliations, contact numbers, addresses, ratings, availability, or coordinates; show "Information not available yet" / clearly-labelled sample data.

## Visual design & UX direction

- Colors: forest green + emerald primary palette on white/warm sand neutrals; dark green contrast sections and footer; dark gradient overlays on photos.
- Typography: Cormorant Garamond (serif display) + Jost (sans body).
- Components: rounded elegant cards, subtle shadows, generous spacing, image-led layouts, amenity chips on property cards.
- Navbar: sticky; transparent over homepage hero → solid white with shadow on scroll/other pages; animated active-link pill; mobile slide-in menu with staggered links.
- Filter pattern (Destinations + Hotels): dropdowns + search, clear-filters only when active, animated grid rearrangement, live counts; responsive 1→2→3(→4) column grids.
- Inner-page pattern: photo hero with breadcrumb (Home / …), title, subtitle — reuse for Travel Guide.
- About layout pattern: alternating text/photo sections, white/dark card contrast, centered CTA — reusable.
- Motion: scroll reveals, staggered cards, image hover zoom, subtle parallax; respects reduced-motion.
- Language selector: English / தமிழ் — now functional for wired pages, persisted locally (localStorage).
- Footer: 4 columns with generic contact placeholders; responsive copyright bar.
- Mobile-first; strict prevention of horizontal overflow.

## Decisions, constraints & rationale

- Stack: Vite + React 18 + TypeScript + Tailwind CSS + Lucide icons + Framer Motion + react-i18next; `@/` path alias (per `.bolt/prompt`).
- User requires not recreating the project and not modifying existing pages; Navbar/Footer kept intact; only tiny lint-cleanup edits to existing files. Watch for curly apostrophes in single-quoted TS strings — caused lint errors twice; prefer straight apostrophes or escape.
- Blank-preview incident (fixed): react-i18next v18 (React 19–targeted) crashed on React 18 → uncaught runtime error, blank page. Fixed by pinning the React 18-compatible react-i18next line. Also restored a lost `navItems` export in navigation.ts. Verify library peer deps against the site's React 18 when adding i18n/React-ecosystem packages.
- i18n status (in progress): navigation, footer, homepage, and not-found pages wired to the translation system; selector actually switches language and persists choice. Inner pages (Destinations, Map, Hotels, Food, Travel Guide, About) still English-only, to be wired next.
- Shared data modules feed multiple pages: destination data (grid + detail + nearby + map), accommodation data (Hotels grid + detail + category counts).
- All buttons navigate to real routes — no dead links; unknown routes fall through to not-found page.
- Map: Leaflet/OSM with attribution, shared marker-styles module; only 6 of 10 mapped destinations have verified coordinates — others show "Map point not available yet", no guessed coordinates.
- Favourites are React state toggles, frontend-only; native share API with clipboard fallback; lightbox supports keyboard navigation.
- Hotels page uses local mock data only; no fake phone numbers, addresses, ratings, or availability.
- Each change: build, typecheck, and lint must pass before considering done.

## Open questions & assumptions

- i18n completion pending: inner pages need translation wiring; translation-content sourcing (Tamil copy) unresolved.
- Visitor info (fees, hours, coordinates) mostly unverified; 4 destinations lack verified coordinates for map pins.
- Hotels listings are fictional samples — real verified properties to be collected later; booking non-functional by design.
- Travel Guide page needs content sourcing decision (static data vs API).
- Favourites persist only in React state — no localStorage sync yet.
- Homepage map preview placeholder not yet wired to the Explore Map implementation.
- Contact details to be filled with real info later.