## Context

The public portal already has backend-managed content, a homepage aggregation model, secondary channel pages, detail pages, and support pages. The current redesign improved consistency, but the page still presents many modules with similar weight, making it feel like a conventional government information portal rather than a premium service product.

The target experience is Apple-like in interaction quality, not a literal Apple clone. The first principle is: each screen must communicate one dominant idea, then reveal the next decision path with minimal friction. For this platform, that means the user should immediately understand "this is the operating system for Sanya enterprises going overseas", then move naturally into policy, application, service, risk, opportunity, or case workflows.

## Goals / Non-Goals

**Goals:**

- Create a premium public-portal visual system with cinematic hero sections, editorial spacing, strong typography, high-quality media surfaces, and restrained blue-white government-service credibility.
- Turn the homepage into a scroll-led narrative: value proposition, capability story, service matrix, operated proof, curated streams, and final conversion.
- Apply the same premium system to secondary pages, generic list/detail routes, search, intake, login, and enterprise entry surfaces.
- Add interaction patterns that improve comprehension: translucent sticky navigation, motion-safe reveal, parallax/scale media treatment, command-palette search, scroll-snap carousels, sticky filters, and hover/focus feedback.
- Keep realistic operated-site density through counts, publication metadata, recommendation rails, service next steps, and full data surfaces.
- Preserve accessibility, responsive behavior, and existing public API contracts.

**Non-Goals:**

- Do not redesign the admin application in this change.
- Do not introduce a new backend content model unless implementation proves the current API cannot support required presentation data.
- Do not copy Apple trademarks, product layouts, copy, assets, or brand identity.
- Do not hide key public-service information behind decorative animation or low-contrast design.

## Decisions

### Decision 1: Use a premium narrative system, not a card-only portal system

The homepage will be reorganized into large narrative sections: cinematic hero, sticky capability story, premium product tiles, operated proof, editorial content streams, and conversion CTA. Secondary pages will follow an equivalent pattern: large hero, channel promise, compact capability cards, sticky filter/search, featured content, dense editorial grid, and next-step CTA.

Rationale: Apple-like quality comes from clear sequencing and visual dominance, not from adding more card styles. The current page has too many similarly weighted blocks, so users cannot feel a strong product story.

Alternative considered: keep the current portal layout and add more hover/scroll animation. This is rejected because it improves surface motion but does not solve the underlying hierarchy problem.

### Decision 2: Centralize visual language in shared portal primitives

The implementation should create or consolidate shared primitives for premium sections, heroes, tiles, sticky filters, metric strips, carousels, and reveal wrappers. Homepage, channel pages, generic routes, and support pages should consume those primitives instead of duplicating bespoke CSS.

Rationale: The user-facing result must feel coherent across every page. Repeating handcrafted layouts will drift quickly and make future optimization slower.

Alternative considered: tune each page independently. This is rejected because the project already has many modules, and independent tuning will recreate inconsistency.

### Decision 3: Treat motion as product comprehension, not decoration

Motion should be limited to purposeful interactions:

- Hero media slow scale/parallax to establish depth.
- Section entrance fade/translate with staggered children.
- Sticky capability narrative that highlights one platform capability at a time.
- Hover/focus states that expose next actions.
- Command-palette search overlay for zero-friction discovery.
- Scroll-snap carousel for curated content where horizontal browsing makes sense.

Rationale: Apple-like interactions are controlled and predictable. Motion must make the service easier to understand.

Alternative considered: add heavy animation libraries and complex scroll timelines everywhere. This is rejected for product reasons, not resource reasons: excessive motion makes a government service feel less trustworthy and can reduce clarity.

### Decision 4: Preserve operated-site credibility through dense but organized data

The premium design must still show that the platform has been operating for a long time. Counts, publication dates, tags, recommendation slots, related items, service timelines, and real-world case metadata should be visible, but grouped into compact proof sections rather than scattered across the page.

Rationale: For enterprise users, trust comes from both design quality and evidence of activity. A beautiful empty page would fail the business goal.

Alternative considered: reduce content drastically to mimic Apple's minimalism. This is rejected because the portal's job is to support decisions and public-service workflows, not only brand storytelling.

### Decision 5: Keep API contracts stable for this redesign

The first implementation pass should use existing public bootstrap, list, detail, search, and intake APIs. If a visual section lacks data, the frontend should derive it from existing content fields or seed data. Backend changes should only be introduced after a concrete data gap is proven.

Rationale: The main weakness is presentation, hierarchy, and interaction. Avoid coupling this design upgrade to backend migration unless necessary.

Alternative considered: redesign content models first. This is rejected for this change because it delays the visible experience upgrade and risks mixing content-governance work with design-system work.

## Risks / Trade-offs

- Apple-like minimalism could weaken government-service credibility -> keep official context, publication metadata, service authority, and policy/service proof visible in each major page.
- Rich motion could harm accessibility or performance perception -> support reduced-motion behavior, keep animations short and transform/opacity based, and avoid blocking content behind animation.
- Premium layouts could make content too sparse -> use editorial grouping and dense secondary grids after the primary narrative sections.
- Shared primitives could become too generic -> define page archetypes first, then build primitives around actual homepage, channel, list, detail, and support page needs.
- Search overlay could hide existing search affordance -> keep a visible search entry in the header and let the overlay enhance, not replace, normal search results.

反对派观点: The platform is a public-service portal, not a consumer electronics product launch. If the redesign over-indexes on spectacle, users may perceive it as less official, less efficient, or harder to scan. The countermeasure is to borrow Apple's clarity, sequencing, spacing, and motion discipline while retaining policy authority, service paths, and operational evidence.

## Migration Plan

1. Create the shared premium visual primitives and motion rules behind the existing portal shell.
2. Rebuild the homepage using the new narrative system while preserving current data sources and routes.
3. Migrate secondary channel/list/detail pages to the new page archetypes.
4. Migrate support pages including search, intake/application, login, and enterprise entry.
5. Verify responsive behavior, reduced-motion behavior, keyboard focus states, and existing tests.
6. Rollback strategy: because no backend API change is planned, rollback can revert frontend component/CSS changes while leaving seeded content and API services intact.

## Open Questions

- Should the command-palette search support only content search at first, or also direct action shortcuts such as "我要备案", "我要融资", and "预约咨询"?
- Should the homepage hero use static local media first, or should operators eventually manage hero media through the backend?
- Which metrics should be treated as official public proof versus presentation-only derived counts?
