## Context

This repository is currently greenfield. The target product is a full-featured Sanya outbound service platform derived from a quotation sheet that defines broad business coverage but no implementation. The platform must support a public portal, a separate operational backend, enterprise-facing account flows, multilingual surfaces, full content operations, and multiple policy/service/opportunity modules under one consistent architecture.

Key constraints:
- Frontend and backend must be separated while still supporting SEO-sensitive public pages.
- The module list is wide, but most modules are variations of content, taxonomy, recommendation, filtering, and detail presentation.
- The backend must support long-term operations by non-technical editors and administrators.
- Reserved functions from the original quotation are now in scope: search, multilingual switching, login, enterprise center, and application intake.

Stakeholders:
- Government/park operators managing content and services
- Enterprise users consuming policies, guides, services, opportunities, and account functions
- Platform operations staff responsible for publishing, moderation, and maintenance

## Goals / Non-Goals

**Goals:**
- Deliver a reusable platform architecture rather than one-off per-column pages.
- Separate the public portal, admin UI, and backend API while keeping data contracts explicit.
- Normalize common operational capabilities: RBAC, workflow, media, SEO, recommendation, taxonomy, logging, and site configuration.
- Support all quoted business modules with typed content models, faceted filtering, and reusable list/detail rendering patterns.
- Leave clear extension points for later integrations such as external data feeds, SSO, and enhanced search.

**Non-Goals:**
- Building a low-code CMS that allows arbitrary schema creation by end users
- Implementing workflow integration with external government systems in the first version
- Delivering AI-generated policy interpretation or automated content enrichment in the initial release
- Committing to a native mobile app; mobile support is responsive web only

## Decisions

### 1. Monorepo with three primary apps

Decision:
- Use a monorepo with `apps/portal`, `apps/admin`, and `apps/api`.

Rationale:
- The portal and admin UI have different UX, auth, and rendering needs, but they must share types, API contracts, and component primitives.
- A monorepo reduces drift between DTOs, validation rules, and route contracts.

Alternatives considered:
- Separate repositories for portal/admin/api: cleaner ownership, but heavier cross-repo coordination in a greenfield build.
- Single frontend app for both portal and admin: simpler deployment, but mixes SEO portal concerns with authenticated operational UI.

### 2. Next.js for portal, React admin shell, NestJS API

Decision:
- Build the public portal with Next.js for SSR/ISR and SEO.
- Build the admin console as a React-based app in the same monorepo, optimized for data entry and moderation.
- Build backend APIs with NestJS and OpenAPI contracts.

Rationale:
- The portal needs crawlable, fast first paint pages and controlled cache behavior.
- The admin console needs dense CRUD, filters, moderation, and media workflows.
- NestJS gives modular boundaries, strong validation, and clear REST contracts.

Alternatives considered:
- Pure SPA portal: weaker SEO and content landing performance.
- Headless CMS product as the backend: faster initial setup, but harder to model reserved features, enterprise center, and custom workflow uniformly.

### 3. PostgreSQL-centered domain model with typed content entities

Decision:
- Use PostgreSQL as the primary source of truth.
- Model each major business area as a typed content entity with shared traits: publication state, locale, taxonomy, attachments, recommendation slots, related content, and audit data.

Rationale:
- The business modules are not fully arbitrary; they are structured and predictable.
- Typed entities preserve data integrity and keep query/filter behavior explicit.

Alternatives considered:
- Fully dynamic content modeling: more flexible but much harder to validate and maintain.
- Document store first: attractive for heterogeneous content, but weaker for relational filters, workflow, and reporting.

### 4. Shared operational kernel instead of duplicated module logic

Decision:
- Implement a shared operational kernel for:
  - roles and permissions
  - publishing workflow
  - taxonomy and tagging
  - file/media handling
  - recommendation and homepage slots
  - SEO metadata
  - multilingual content variants
  - operation logs and audit logs

Rationale:
- The quotation sheet repeats the same editorial patterns across modules.
- Duplication would create long-term maintenance debt and inconsistent operator experience.

Alternatives considered:
- Per-module CRUD scaffolds: faster in week one, but multiplies maintenance cost and inconsistencies.

### 5. Search as a first-class API capability

Decision:
- Implement unified site search and faceted retrieval in the API layer.
- Start with PostgreSQL full-text search plus field filters and ranking.
- Keep a search abstraction boundary so OpenSearch can be introduced later without reworking portal contracts.

Rationale:
- Search is now in scope and cuts across policy, guides, services, news, and opportunities.
- Starting with PostgreSQL minimizes moving parts while preserving upgrade space.

Alternatives considered:
- OpenSearch from day one: stronger fuzzy search, but more operational overhead before relevance is understood.
- No unified search: unacceptable because the reserved search feature is now explicitly included.

### 6. Unified identity with operator and enterprise personas

Decision:
- Support two primary authenticated personas:
  - operator/admin users
  - enterprise users
- Use API-issued auth with secure cookies or token pair flows, with role and scope enforcement on every protected endpoint.

Rationale:
- Admin and enterprise center use different permissions and navigation, but both belong in one identity system.
- This avoids fragmented auth rules when application intake and enterprise center features expand.

Alternatives considered:
- Admin-only auth for v1: conflicts with the user's request to fully implement reserved account features.
- Separate identity services: unnecessary at this stage.

### 7. Translation-ready content, not UI-only i18n

Decision:
- Treat multilingual support as translated content variants plus localized UI strings.
- All public content entities SHALL support locale and fallback rules.

Rationale:
- A language switch without translated content is fake functionality.
- Translation-ready entities avoid schema rewrites later.

Alternatives considered:
- UI-only language switching: visually complete but functionally hollow.

### 8. Object storage for media and document templates

Decision:
- Store media, attachments, downloadable templates, and briefing PDFs in S3-compatible object storage.

Rationale:
- Many modules require documents, images, logos, maps, PDFs, and downloadable templates.
- Object storage is operationally simpler and more scalable than local disk coupling.

Alternatives considered:
- Local filesystem storage: acceptable for demos, poor for multi-environment deployment.

## Risks / Trade-offs

- [Scope breadth is high] → Mitigation: implement around shared content and workflow primitives so breadth adds configuration and typed entities, not parallel systems.
- [Enterprise center requirements are underspecified] → Mitigation: define a minimal but real first version around profile, saved items, submissions, and application tracking.
- [Multilingual support doubles editorial load] → Mitigation: allow per-locale publication states and explicit fallback behavior instead of requiring all locales before publication.
- [Search relevance may disappoint if too naive] → Mitigation: begin with weighted full-text plus facets and instrument zero-result queries for later tuning.
- [Data insights may depend on manual updates at launch] → Mitigation: design data modules to support both manual entry and later external feed ingestion.
- [Three frontends/services can increase deployment complexity] → Mitigation: use one monorepo, shared CI, shared contracts, and environment templates.

## Migration Plan

1. Stand up the monorepo, shared package boundaries, and baseline CI.
2. Implement platform foundation and auth before feature modules.
3. Deliver typed entities and shared operational kernel.
4. Build portal shell and homepage aggregation.
5. Add business modules in batches while reusing the same editorial and rendering primitives.
6. Seed baseline content, taxonomy, locales, and recommendation slots.
7. Run staging validation across desktop/mobile, admin flows, search, and publication workflow.
8. Release behind environment-specific configuration and perform smoke tests on portal render, login, file upload, publish, and search.

Rollback strategy:
- Roll back by application image/version because this is a greenfield launch.
- Keep database migrations backward-compatible where possible; destructive schema changes require explicit migration gates.
- Preserve object storage content independently from application rollback.

## Open Questions

- Which languages are mandatory at first launch beyond Simplified Chinese?
- Does enterprise login use local credentials only, or must it support external SSO/phone verification?
- Which data modules require automated data feeds versus manual editorial entry at launch?
- Should application intake support workflow states visible to enterprise users in the first release, or only submission acknowledgement?
- Which modules need public submission by external parties on day one, especially cases, opportunities, and alliance enrollment?
