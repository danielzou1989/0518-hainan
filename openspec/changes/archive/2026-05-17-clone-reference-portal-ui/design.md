## Context

The visual reference is a Vite + Tailwind + motion static page under `/Users/danielz/Desktop/辣鸡/remix_-海南自贸港企业出海综合服务平台`. The production portal is a Next.js 16 app under `apps/portal` with dynamic public APIs, localized routes, module list/detail pages, search, intake, login, and enterprise entry pages.

The previous homepage implementation uses a premium Apple-like narrative structure. The requested target is more concrete: the portal should look like the reference Hainan Free Trade Port outbound-service page, including its section order, blue-white public-service palette, dense business modules, image-backed cards, and footer.

## Goals / Non-Goals

**Goals:**
- Make the Next public homepage visually and structurally match the reference homepage.
- Preserve real portal routing and module data instead of using `#` placeholder links.
- Adapt sparse backend content into deterministic business buckets so the page still feels fully operated.
- Carry the same reference visual language into secondary list/detail pages and support pages.
- Keep the implementation compatible with existing Next 16, React 19, tests, linting, typecheck, and build.

**Non-Goals:**
- Do not migrate the portal app to Tailwind.
- Do not add `motion/react` or `lucide-react` to `apps/portal`.
- Do not change public API contracts or backend data models.
- Do not implement admin-side content management changes.

## Decisions

### Decision: Recreate the reference design with CSS Modules

Use `portal.module.css` as the visual system layer, translating the reference Tailwind classes into stable CSS module classes.

Rationale: the production app already uses CSS Modules. Importing Tailwind and motion just to mirror one page would expand the build surface and create mixed styling conventions.

Alternative considered: copy the Vite components and install the same dependencies in `apps/portal`. Rejected because the components use static arrays and placeholder links; the real problem is data/module adaptation, not only component copying.

### Decision: Make `ReferenceHomePage` the reference-section adapter

`ReferenceHomePage` will own the homepage mapping from `PublicBootstrap` to reference sections:
- hero
- quick access
- government service matters
- consulting services
- professional services
- partner resources
- country guides/risk alerts
- global park connection
- innovation services
- community section

Rationale: this keeps the homepage-specific composition separate from generic list/detail rendering.

Alternative considered: spread reference sections across many production components. Rejected for this change because visual fidelity matters more than internal component granularity.

### Decision: Prefer semantically correct fallbacks over arbitrary first item reuse

When backend data is sparse, create deterministic fallback summaries per business bucket. Do not let a training course become the content behind "我要融资" or "我要咨询" unless it is actually the best semantic match.

Rationale: visual match without semantic match produces user confusion and makes the page feel fake.

Alternative considered: reuse whatever content exists from homepage slots. Rejected because it caused visible mismatches in the previous version.

### Decision: Align secondary surfaces through shared classes, not full duplication

List, detail, channel, search, intake, login, and enterprise pages should share the reference page's palette, typography, card density, rounded radius, hero treatment, and footer style, but they do not need to copy the homepage's exact section sequence.

Rationale: "一模一样" applies to the referenced homepage. Secondary pages must feel like the same product while preserving their task-specific layouts.

## Risks / Trade-offs

- [Risk] The reference page is static, while the portal has dynamic sparse data. → Mitigation: add semantic fallback datasets and module-specific routing in `ReferenceHomePage`.
- [Risk] A literal visual clone can reduce the previous Apple-like premium feel. → Mitigation: prioritize the user's stated source of truth; keep polish through spacing, imagery, focus states, and responsive rules.
- [Risk] Header navigation has many real portal channels and can overflow. → Mitigation: use reference two-line header, flexible wrapping, and mobile collapse-friendly layout.
- [Risk] Existing tests assert the previous premium homepage copy. → Mitigation: update tests to assert reference-section headings and real route affordances.

## Migration Plan

1. Update homepage tests to describe reference-section behavior.
2. Replace current homepage composition with reference-matched sections.
3. Translate reference Tailwind styling into CSS Modules and globals.
4. Align shell/footer and secondary/support page classes to the same visual system.
5. Run tests, typecheck, lint, build, and browser QA on the reference and production pages.

Rollback is straightforward: restore the previous `reference-home.tsx`, `portal.tsx`, `portal.module.css`, and test expectations from version control.

## Open Questions

- Whether exact copy for the mobile header should include a hamburger menu. For this implementation, the priority is desktop fidelity plus responsive usability.
