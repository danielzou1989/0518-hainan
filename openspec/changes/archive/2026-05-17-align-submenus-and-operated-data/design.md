## Context

The homepage now follows the reference Hainan Free Trade Port outbound-service page. Secondary menu pages share some colors and card primitives, but they still lack the same operated portal density. The API seed script already creates deterministic staging records, but the generated volume and distribution are not enough to make every submenu look like a multi-year operated platform.

## Goals / Non-Goals

**Goals:**
- Align submenu, channel, list, detail, search, intake, login, and enterprise surfaces with the homepage reference visual language.
- Add visible operated-site affordances: counts, freshness, featured rows, next actions, metadata panels, and cross-module context.
- Expand staging seed data so content spans 2022-2026 and covers realistic countries, industries, markets, risks, services, parks, cases, and activities.
- Keep data deterministic, idempotent, and safe to re-run.

**Non-Goals:**
- Do not introduce a new CMS model or change public API contracts.
- Do not make frontend-only fake content the main source of truth.
- Do not add new runtime dependencies for styling or data generation.

## Decisions

### Decision: Seed data is the primary source of operated realism

The staging seed script will generate more realistic records per content model, with dates across 2022-2026 and structured metadata that matches filters and detail fields.

Rationale: frontend fallback data can make one screenshot look acceptable, but mature portal credibility comes from list/detail/search data density.

Alternative considered: only add frontend fallback arrays. Rejected because submenus and detail pages would still feel empty or inconsistent once users navigate.

### Decision: Use shared frontend archetypes for submenus

`DomainOverviewPage`, generic `ListPage`, `DetailPage`, `TypedDetailPage`, search, and intake pages will use shared CSS classes for reference-style hero, statistics, filter bar, feature strip, cards, and metadata.

Rationale: most submenus are generated from the same route/data patterns, so shared archetypes give broad coverage without duplicating every page.

Alternative considered: handcrafted page for every submenu. Rejected for this pass because the app has many content models and route surfaces.

### Decision: Preserve reference homepage, extend secondary pages

The homepage should remain exactly reference-driven. Secondary pages should inherit visual language while adding operational density suited to filters, lists, and detail reading.

Rationale: users asked for submenus to follow “这种风格,” not to repeat the homepage section order on every page.

## Risks / Trade-offs

- [Risk] Larger seed volume can slow local seeding. → Mitigation: keep generation deterministic and bounded per content model.
- [Risk] More realistic mock data can look authoritative. → Mitigation: keep staging-only contact domains and clearly generated staging records where appropriate.
- [Risk] Shared archetypes may not perfectly fit every content model. → Mitigation: preserve model-specific metadata fields and only standardize the shell, cards, and layout.

## Migration Plan

1. Add tests or assertions around operated submenu affordances.
2. Expand seed generation and validate integrity.
3. Update shared portal page archetypes and CSS.
4. Run API/portal tests, typecheck, lint, build, and browser QA.
