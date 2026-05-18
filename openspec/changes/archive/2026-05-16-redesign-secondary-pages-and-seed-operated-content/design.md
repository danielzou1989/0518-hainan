## Context

The public portal now has a homepage that uses a polished Hainan Free Trade Port outbound-service style: blue-white government service tone, large hero, image-backed quick access, structured service cards, partner/service sections, and operationally dense content. Most secondary pages already use shared React patterns (`DomainOverviewPage`, `TypedDetailPage`, `ListPage`, `DetailPage`) and route-specific loaders, so the right implementation path is to upgrade shared rendering systems instead of rewriting every route.

The backend already has content models, recommendation slots, taxonomies, tags, workflow states, multilingual content, and a staging seed script. The current seed content is too small and too uniform to validate the portal as a mature, long-running service website.

## Goals / Non-Goals

**Goals:**

- Make every public secondary channel page feel like the same product as the homepage.
- Make every public detail page feel like an operated content page, not a raw CMS record.
- Preserve existing URLs, content APIs, content model keys, locale fallback behavior, and typed metadata rendering.
- Expand staging seed content so lists, filters, search, details, related content, and homepage recommendations look realistic.
- Encode realistic operation signals: publication history, categories, tags, regions, service windows, responsible organizations, severity, deadlines, and cross-module relationships.
- Keep implementation centralized through shared components and reusable data helpers.

**Non-Goals:**

- No admin CMS redesign.
- No production data migration beyond idempotent staging seed updates.
- No new backend API contract unless current APIs cannot expose already-modeled fields.
- No authentication or intake workflow behavior changes beyond visual alignment of public-facing pages.
- No dependency on live third-party content feeds.

## Decisions

### Decision 1: Upgrade shared page systems instead of route-by-route page rewrites

Update `DomainOverviewPage`, `TypedDetailPage`, generic `ListPage`, and generic `DetailPage` so all current secondary routes inherit the new homepage-compatible visual system. Route-specific pages should keep their filters and section definitions, but the shared components own the layout, card language, metadata presentation, and action rails.

Rationale: the app already has many routes under `apps/portal/src/app/[locale]/**`. A route-by-route rewrite would multiply inconsistency and maintenance cost. Shared components provide industrial stability and reduce regression surface.

Alternative considered: create bespoke pages for every major module. Rejected because it would make visual drift likely and slow future module additions.

### Decision 2: Use a channel page grammar derived from the homepage

Every channel page should follow this grammar:

```text
Channel Hero
  ├─ eyebrow / title / lead
  ├─ anchor chips and quick actions
  ├─ operated stats
  └─ visual panel

Focus Band
  ├─ primary feature
  └─ supporting feature list

Filters
  └─ module-specific fields

Content Sections
  ├─ section feature card
  ├─ action rail
  └─ card grid
```

Rationale: this keeps the “zero friction” experience of the homepage while preserving module-specific retrieval and filters.

Alternative considered: simple card grid plus filters. Rejected because it looks like a generic CMS and fails the product trust requirement.

### Decision 3: Use a detail page grammar optimized for trust and action

Every public detail page should include:

- A strong hero header with module label, title, summary, and visual treatment.
- Publication metadata and freshness indicators.
- Structured metadata cards based on content model fields.
- Main body with readable spacing.
- Related content and “next action” rails.
- Search and apply links contextualized by the current content.

Rationale: enterprise users need to answer two questions quickly: “Can I trust this?” and “What do I do next?”

Alternative considered: leave details as body + metadata. Rejected because it hides operational context and reduces conversion into service requests.

### Decision 4: Mock data should be curated, not random

Seed data should be generated from explicit curated arrays and reusable helper functions, not a generic faker-only approach. Each record should have realistic domain language, stable slugs, typed metadata, tags, taxonomies, recommendation slots, and publication dates spread across 2024-2026.

Rationale: realistic content requires domain coherence. Random data may increase volume but usually looks fake, breaks filters, and weakens stakeholder review.

Alternative considered: use random generation for all fields. Rejected because credible government/service content depends on semantic consistency.

### Decision 5: Cross-module relationships are first-class seed behavior

Seed records should link across modules through metadata slugs and recommendation slots:

- Policy records link to interpretations and declaration guides.
- Service matters link to templates and professional service organizations.
- Parks link to demands, supplies, cooperation projects, application guides, and opportunities.
- Country guides link to risk alerts, compliance guides, and data insights.
- Training events link to courses, retrospectives, and materials.
- Enterprise cases link to policies, services, countries, and parks.

Rationale: a mature operated website feels connected. The current isolated-record model is technically functional but not operationally convincing.

Alternative considered: only add volume per content type. Rejected because long-running-site realism comes from relationships, not just count.

## Risks / Trade-offs

- Shared component redesign could unintentionally affect all secondary routes → Mitigation: update component tests and run route rendering checks for representative routes in each module group.
- Fixed realistic seed records may become large and harder to maintain → Mitigation: use helper builders and grouped data arrays by business domain.
- Mock content might imply real government commitments → Mitigation: keep staging-only emails/domains and avoid claiming live legal validity while retaining realistic phrasing.
- Homepage and secondary pages could diverge again later → Mitigation: centralize design tokens and card primitives in the shared portal stylesheet/components.
- Some routes use generic `ListPage`/`DetailPage` while others use typed domain pages → Mitigation: update both paths so dynamic fallback routes inherit the same visual treatment.

## Migration Plan

1. Update shared portal CSS tokens and reusable secondary/detail component styles.
2. Redesign `DomainOverviewPage` and `TypedDetailPage`.
3. Redesign generic `ListPage` and `DetailPage`.
4. Align search, apply, login, and enterprise pages with the same public portal style.
5. Expand and refactor `seed-staging.ts` into realistic grouped seed datasets with idempotent upserts.
6. Run seed locally against the staging/dev database and verify public bootstrap, lists, search, and detail endpoints.
7. Run `typecheck`, `lint`, `build`, and targeted page render checks.

Rollback is straightforward for frontend changes by reverting shared component/style edits. Seed changes are idempotent upserts; rollback can be done by reverting the script and reseeding a clean staging database if necessary.

## Open Questions

- Should staging mock data include English translations for every record or only representative high-value records?
- Should visual assets remain remote Unsplash-style URLs for mock realism, or should the portal switch to local/public media assets for deterministic previews?
- Should “operated stats” be derived from actual list counts or seeded as curated operational metrics per channel?
