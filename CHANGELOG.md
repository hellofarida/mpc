# Changelog

Notable changes only; small UI tweaks are left out. Newest first. Details are in `git log`.

## 2026-12 (Dec 16–18)
- **Design in Figma:** built the MPC design file (`UtjNFGFfdhZiIS3jsfYoUW`) from the live site: variable collections (Light/Dark colour, spacing, radius, layout, typography, motion), text and shadow styles, 15 component sets, 12 desktop screens and 15 phone screens. See "Design in Figma" in CLAUDE.md. Not yet linked to code (no Code Connect).
- **Fonts:** headings changed from JetBrains Mono to Host Grotesk (body stays Instrument Sans); nav brand no longer uses negative letter-spacing; the ASCII bee spinner keeps a monospace font.
- **Mobile:** map accordion ("Hide map" / "Show map") above the map, map re-measured after the slide, shadow under the open menu.
- **Interaction polish:** hamburger turns into a cross with a sliding menu, sliding tab underline, chat loading state, month-bar tooltips, fading modals.

## 2026-11-30
- Nav floats over the map via CSS so it also applies on first load in production.

## 2026-11-27 (Phases 1–2 and the map explorer)
- **UI:** full-screen map with a floating list panel and nav, slide-out garden panel (hero, tabs, "I'm here" pop-up), site cards with garden counts, Plan tab (pick sites, View plan, share/copy/email, `/plan` page), About and Get involved as pop-ups, ASCII bee loading spinner.
- **Map:** CARTO Voyager tiles with guardrails (OSM fallback, zoom limits, tile budget, switch-off); corridor route line (walk/cycle, off by default) and per-pair paths for plans.
- **Data (Phase 1):** gardens, sightings and summaries moved into Supabase (public read-only), with cached reads and a file fallback; weekly refresh job on GitHub Actions rewrites changed summaries with checks and template fallback.
- **Analytics (Phase 2):** cookie-free analytics (visit id, UTM-tagged links), batched event logging with caps, frustration and performance signals, a local HTML report and a prune script. Fuller check-in (favourite garden, optional comment) exists but is off in production.
- **Walks** now allow more stops than the original MVP's 2–4 (see the walk code for the current limit); location is no longer used.
- Chatbot may state the number of observers (never names).

## 2026-11-26 (MVP build)
- Sections 1–6: scaffold, sites data, sightings script and Supabase tables; visitor path (map, garden pages, check-in, Plan my walk, leaving-site step); AI garden summaries with counting functions, checks and template fallback; per-garden chatbot (validation, 3 lookups, checked answers, fallback); CSP and security headers, privacy page; 20-question AI eval and user-test kit.
