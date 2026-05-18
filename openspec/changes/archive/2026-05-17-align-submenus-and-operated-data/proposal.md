## Why

The homepage now matches the reference page, but secondary menu pages still feel lighter than the homepage and the staging content density does not yet look like a platform that has been operated for several years.

This change makes every public submenu feel like the same Hainan Free Trade Port outbound-service product and expands staging/mock data so lists, details, filters, homepage recommendations, and search look like a mature operated portal.

## What Changes

- Align all public submenu/list/detail/support pages to the homepage reference visual language:
  - policy center
  - service hall
  - professional services
  - park cooperation
  - opportunity projects
  - risk alerts
  - data insights
  - training/events
  - enterprise cases
  - search
  - intake/application
  - login and enterprise center entry
- Add operated-site affordances to submenu pages:
  - channel statistics
  - recent update dates
  - featured items
  - recommended next actions
  - cross-module related links
  - dense but readable card grids
- Expand staging seed data to simulate 2022-2026 operations:
  - richer policy, service, park, opportunity, risk, training, data, and case records
  - realistic markets, industries, timelines, contact windows, service stages, budgets, risk levels, and related slugs
  - enough content per major module to make list pages, detail pages, search, and homepage slots feel long-running
- Keep public API shape stable. Data generation remains deterministic and repeatable.

## Capabilities

### New Capabilities

### Modified Capabilities
- `portal-experience`: Secondary public pages must match the reference homepage visual system and expose operated-site affordances.
- `platform-foundation`: Staging/mock content must represent multi-year platform operations with realistic, deterministic, cross-linked records.

## Impact

- Affected frontend app: `apps/portal`.
- Affected backend seed script: `apps/api/src/scripts/seed-staging.ts`.
- Affected tests: portal component/page tests and API seed-adjacent tests if assumptions change.
- No public API contract change.
- No new runtime dependency is expected.
