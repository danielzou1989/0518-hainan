## Why

The homepage has moved to a polished Hainan Free Trade Port outbound-service visual language, but secondary pages, detail pages, and support flows still feel like generic portal scaffolding. This creates a product trust gap: users see a strong homepage, then lose confidence when deeper pages lack the same structure, operational density, and realistic content.

The staging data is also too thin to validate a mature public-service platform. Realistic, interconnected mock content is required so operators, reviewers, and stakeholders can judge navigation, filters, recommendations, detail pages, and search as if the site had been operating for years.

## What Changes

- Redesign public secondary/channel pages to match the homepage style: blue-white government service tone, strong hero sections, statistics, quick actions, focus cards, sectioned content, and responsive card grids.
- Redesign public detail pages to feel like operated content pages: visual header, metadata cards, publication information, related content, and clear next-step actions.
- Align generic list/detail fallback pages with the same style so any content type reached through dynamic routes does not visually regress.
- Align search, application/intake, login, and enterprise center pages with the same portal visual system where they function as secondary public experiences.
- Expand staging seed content across all major content models with realistic titles, summaries, bodies, metadata, tags, recommendation slots, and publication dates.
- Add realistic cross-module relationships in mock data, including policy-to-guide, service-to-provider, park-to-opportunity, risk-to-country-guide, training-to-material, and case-to-policy relationships.
- Preserve existing APIs and routing contracts; this change should not introduce breaking URL or backend API changes.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `portal-experience`: Public secondary pages, generic list/detail pages, search, application, login, and enterprise center experiences must share the approved homepage visual language and expose stronger operated-content affordances.
- `platform-foundation`: Staging seed data must support realistic long-running-site validation across content models, recommendation slots, metadata, publication dates, and cross-module relationships.

## Impact

- Affected frontend components:
  - `apps/portal/src/components/domain-pages.tsx`
  - `apps/portal/src/components/portal.tsx`
  - `apps/portal/src/components/portal.module.css`
  - Secondary routes under `apps/portal/src/app/[locale]/**`
  - Support pages under `apps/portal/src/app/search`, `apply`, `login`, and `enterprise` routes where applicable
- Affected backend/data scripts:
  - `apps/api/src/scripts/seed-staging.ts`
  - Potential seed helper structures for reusable realistic content generation
- Affected validation:
  - Portal component tests may need updates for the new section structure.
  - Staging seed smoke checks should verify enough published content exists for all major public modules.
  - Typecheck, lint, build, and targeted page rendering checks must pass.
