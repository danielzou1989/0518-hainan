## 1. Audit and Shared Design Foundation

- [x] 1.1 Audit all public secondary routes and classify them by shared renderer: `DomainOverviewPage`, `TypedDetailPage`, generic `ListPage`, generic `DetailPage`, and standalone support pages.
- [x] 1.2 Identify current CSS classes used by secondary pages and map them to the approved homepage visual language.
- [x] 1.3 Define shared secondary-page visual primitives in `portal.module.css` for hero blocks, focus bands, action rails, card grids, metadata cards, empty states, and responsive behavior.

## 2. Channel and List Page Redesign

- [x] 2.1 Redesign `DomainOverviewPage` to use homepage-aligned channel hero, quick actions, operated statistics, focus content, filters, and sectioned card grids.
- [x] 2.2 Redesign generic `ListPage` so dynamic content-type routes match the same visual system as typed channel pages.
- [x] 2.3 Preserve all existing filters, query handling, section anchors, list item links, locale routing, and empty-state behavior.
- [x] 2.4 Update or add component tests covering representative channel page layout, empty sections, filter rendering, and responsive-safe structure.

## 3. Detail Page Redesign

- [x] 3.1 Redesign `TypedDetailPage` with homepage-aligned hero treatment, publication metadata, structured metadata cards, readable body layout, related content, and next-step actions.
- [x] 3.2 Redesign generic `DetailPage` so fallback detail routes do not visually regress from typed detail routes.
- [x] 3.3 Ensure module-specific metadata fields continue to render with correct labels and values for all content model types.
- [x] 3.4 Update or add component tests for typed detail metadata, related content, and next-action rendering.

## 4. Support Page Visual Alignment

- [x] 4.1 Align search page visual structure with the public portal style, including hero, filters, result cards, facets, and zero-result recovery.
- [x] 4.2 Align application/intake page visual structure with the public portal style, including form sections, validation states, and success states.
- [x] 4.3 Align login and enterprise center entry pages with the public portal style while preserving authentication and enterprise-center behavior.
- [x] 4.4 Verify support pages keep mobile-usable layouts and do not introduce horizontal overflow.

## 5. Realistic Staging Seed Data

- [x] 5.1 Refactor `seed-staging.ts` to use grouped, reusable seed builders while preserving idempotent upsert behavior.
- [x] 5.2 Add realistic published content across all major content types with stable slugs, credible titles, summaries, bodies, typed metadata, tags, taxonomies, and publication dates spanning 2024-2026.
- [x] 5.3 Add enough records per major channel to populate focus cards, supporting lists, filter results, search results, and recommendation slots without empty-looking pages.
- [x] 5.4 Add cross-module relationships through metadata references and recommendation slots: policy-to-guide, service-to-provider, park-to-opportunity, risk-to-country-guide, training-to-material, and case-to-policy.
- [x] 5.5 Keep staging-only contact details and avoid representing mock content as legally binding production information.

## 6. Verification

- [x] 6.1 Run the staging seed script against the local development database and verify public bootstrap, list, detail, and search endpoints return realistic content.
- [x] 6.2 Run `npm run typecheck --workspace @sanya/portal` and fix any type errors.
- [x] 6.3 Run `npm run lint --workspace @sanya/portal` and fix any lint errors or warnings introduced by this change.
- [x] 6.4 Run `npm run build --workspace @sanya/portal` and fix any production build failures.
- [x] 6.5 Render representative pages locally: homepage, policy, service hall, professional services, park collaboration, project opportunities, risk, training, case, search, apply, login, enterprise, and at least one detail page.
- [x] 6.6 Confirm mobile-width rendering for representative channel, detail, search, and form pages.
