## Why

The current homepage is a polished channel guide, but the business requirement in `/Users/danielz/Desktop/01-首页.pdf` expects the homepage to operate as an enterprise outbound-service workbench. Enterprises need to move from a problem to a concrete action with minimum friction: search,办事,咨询,找服务,对接资源,判断风险,查看数据,报名活动,提交项目, and follow cases from one page.

## What Changes

- Rebuild the public homepage information architecture to match the business framework from the PDF:
  - top navigation
  - banner and search
  - quick task entry
  - information publishing
  - high-frequency service matters
  - park-to-park cooperation
  - opportunity projects
  - professional service institutions
  - activities and training
  - risk and country services
  - data and reports
  - government-enterprise connection
  - enterprise cases
  - footer services
- Expand public navigation so enterprise center, consulting entry, government-enterprise connection, and enterprise cases are directly discoverable.
- Replace coarse homepage buckets with business-named homepage sections and deterministic fallback content per section.
- Surface module-specific homepage card fields such as service audience, handling mode, materials entry, registration state, cooperation mode, risk level, publication date, and next action.
- Keep existing secondary page routes and public content models, but use them as the data source for the homepage business sections.
- Update staging seed and default homepage slot configuration so every homepage section looks operated and populated.

## Capabilities

### New Capabilities

### Modified Capabilities
- `portal-experience`: The homepage must match the PDF business framework and expose the full enterprise outbound-service task path, not only the current reference narrative sequence.
- `platform-foundation`: Public bootstrap, homepage slot configuration, and staging seed data must support business-named homepage sections with deterministic section-appropriate content.

## Impact

- Affected frontend app: `apps/portal`.
- Affected backend API/bootstrap: `apps/api/src/kernel/kernel.service.ts`, public API types in `apps/portal/src/lib/public-api.ts`.
- Affected data/model defaults: homepage recommendation slot defaults and `apps/api/src/scripts/seed-staging.ts`.
- Affected tests: portal homepage tests, API bootstrap tests, seed integrity tests, and route/link coverage.
- No new external dependency is expected.
