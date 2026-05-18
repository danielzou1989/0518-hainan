## Context

The current portal homepage is implemented by `apps/portal/src/components/reference-home.tsx` and is fed by `getPublicBootstrap()`. It already provides a strong public-service visual style, real routes, search, and several operated sections, but its information architecture follows a reference narrative sequence rather than the business framework in `/Users/danielz/Desktop/01-首页.pdf`.

The backend public bootstrap currently exposes coarse homepage arrays: `hero`, `quickEntry`, `recommended`, `policy`, `service`, `risk`, and `data`. That shape is not enough to operate the PDF's homepage sections independently. Several business domains already exist as content models and routes, so the main work is to create a richer homepage aggregation layer and rebuild the homepage presentation around enterprise task paths.

## Goals / Non-Goals

**Goals:**
- Make the public homepage match the PDF business structure end to end.
- Keep the frontend user path simple: search first, then four task groups, then dense business modules.
- Preserve existing public routes and content models where they already cover the required business domain.
- Add business-named homepage data buckets so each homepage section can be populated and tested independently.
- Make sparse or staging data look operational with deterministic, section-appropriate fallbacks.
- Keep desktop and mobile layouts readable despite the increased module count.

**Non-Goals:**
- Do not rebuild the admin UI into a full homepage layout editor.
- Do not introduce new external services or runtime dependencies.
- Do not replace existing secondary pages unless required for homepage link integrity.
- Do not remove existing search, intake, login, enterprise center, or detail page behavior.

## Decisions

### Decision 1: Treat the homepage as a business workbench, not a campaign page

The homepage will be organized around the PDF's section order:

```text
Header
  -> Banner/Search
  -> Quick Task Entry
  -> Information Publishing
  -> High-Frequency Services
  -> Park-to-Park Cooperation
  -> Opportunities
  -> Professional Services
  -> Activities/Training
  -> Risk/Country Services
  -> Data/Reports
  -> Government-Enterprise Connection
  -> Enterprise Cases
  -> Footer
```

Rationale: enterprise users arrive with a task, not a desire to browse a brand story. The homepage must route them from intent to action with fewer decisions.

Alternative considered: keep the existing reference narrative sequence and add missing modules below it. Rejected because it preserves the current mismatch and makes important task areas look secondary.

### Decision 2: Add business-named homepage buckets to public bootstrap

`getPublicBootstrap()` will expose section-level arrays under `homepage`, such as `infoPublishing`, `frequentServices`, `parkCooperation`, `opportunities`, `professionalServices`, `trainingEvents`, `riskCountry`, `dataInsights`, `governmentEnterprise`, and `enterpriseCases`.

Rationale: using explicit buckets lets the UI, tests, and seed data reason about each business section directly. It also avoids mixing unrelated records through `homepage.recommended`.

Alternative considered: keep only `recommended` and filter by content type in the React component. Rejected because that pushes business rules into the view layer and makes homepage operations brittle.

### Decision 3: Reuse existing content models, add metadata only when needed

Most PDF sections map to existing models:
- service matters and templates
- professional service organizations and alliance members
- park profiles, map markers, demands, supplies, projects, and resources
- opportunity projects, exhibitions, country guides, cooperation opportunities
- training events, courses, retrospectives, materials
- risk records, alerts, safety guides, compliance guides
- data insights, news, briefings
- government-enterprise resources
- enterprise cases and Hainan cases

The implementation should first derive homepage cards from existing metadata. Metadata additions should be limited to fields that are required for the PDF card display and cannot be inferred.

Alternative considered: create homepage-only content models. Rejected because it duplicates source records and weakens secondary-page linkage.

### Decision 4: Keep deterministic fallbacks, but make them section-specific

Every homepage section must have fallback records that match the section's business semantics. Fallback content must not reuse unrelated module data just to fill a grid.

Rationale: staging and local development should always show the complete business framework, while production can be fully operated through published records and slots.

Alternative considered: hide empty sections. Rejected because the homepage framework itself is part of the requirement and should remain visible.

### Decision 5: Navigation should expose both channels and task surfaces

The public navigation should include the PDF entries directly, including enterprise center, consulting entry, and government-enterprise connection. Header rendering must support the larger set responsively instead of truncating to nine entries.

Rationale: the missing entries are not cosmetic; they are primary paths in the business requirement.

Alternative considered: keep a smaller navigation and rely on homepage cards. Rejected because users should not need to scroll to discover core task surfaces.

## Risks / Trade-offs

- [Risk] The homepage can become an information wall because the PDF has many sections. → Mitigation: use a tight hierarchy: search and four task groups first, then compact business sections with clear "more" links.
- [Risk] Public bootstrap payload grows. → Mitigation: limit each homepage bucket to a small curated count and rely on secondary pages for full lists.
- [Risk] Route duplication or dead links can appear when adding more entry points. → Mitigation: add tests that assert homepage navigation and card links point to real public routes.
- [Risk] Existing tests expecting the old section order may fail. → Mitigation: update tests to assert the new business framework rather than the old reference narrative.
- [Risk] Seed data may look generic if generated blindly. → Mitigation: seed each homepage bucket with deterministic records that include section-specific labels, statuses, dates, and action fields.

## Migration Plan

1. Add the new homepage buckets while keeping the old buckets during the transition.
2. Update public API types in the portal to accept the expanded bootstrap shape.
3. Rebuild the homepage component to consume the business buckets and section-specific fallbacks.
4. Update seed defaults and recommendation slots so all buckets are populated.
5. Update tests and run API/portal verification.
6. Remove old homepage rendering assumptions only after the new homepage passes tests.

Rollback is straightforward: keep the existing bootstrap fields and restore `ReferenceHomePage` usage if the new component has a blocking issue.

## Open Questions

- Should "咨询入口" be a dedicated route or an anchored section that routes to `/apply` and `/professional-services`? Initial implementation should use existing routes to avoid dead navigation.
- Should "企业中心" use `/enterprise` or locale-prefixed `/zh-CN/enterprise`? Initial implementation should preserve the existing `/enterprise` route unless routing conventions are unified later.
