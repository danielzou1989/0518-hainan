## 1. Reference Mapping

- [x] 1.1 Audit the reference Vite homepage sections, text hierarchy, imagery, card geometry, header, and footer against the current Next portal homepage.
- [x] 1.2 Define a deterministic mapping from `PublicBootstrap` homepage/module data to each reference section, including semantic fallbacks for sparse data.
- [x] 1.3 Update homepage tests to assert reference-section headings, real route links, and search affordances.

## 2. Homepage Clone

- [x] 2.1 Rebuild `ReferenceHomePage` so the rendered section order matches the reference app: hero, quick access, government services, consulting, professional services, partners, country guides, global parks, innovation, community.
- [x] 2.2 Replace arbitrary data reuse in quick access and service cards with semantically correct module routes and fallback summaries.
- [x] 2.3 Rework `PortalShell` header and footer to match the reference two-level government service header and dense footer while preserving real navigation and locale links.

## 3. Visual System

- [x] 3.1 Translate the reference Tailwind classes into `portal.module.css` CSS Module rules for hero, section rhythm, cards, images, grids, buttons, chips, footer, and responsive behavior.
- [x] 3.2 Align secondary list, channel, detail, search, intake, login, and enterprise pages to the same reference visual language without breaking task-specific layouts.
- [x] 3.3 Ensure keyboard focus, reduced-motion, mobile layout, and image fallback behavior remain usable.

## 4. Verification

- [x] 4.1 Run targeted homepage tests and update snapshots/assertions if needed.
- [x] 4.2 Run portal test suite, typecheck, lint, and production build.
- [x] 4.3 Browser-check the reference page and the Next portal homepage/support pages side by side, fixing visible regressions.
