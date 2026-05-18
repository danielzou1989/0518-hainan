## Why

The current portal only borrows the reference page's premium tone, but the user requirement is stricter: the public frontend must visually match `/Users/danielz/Desktop/辣鸡/remix_-海南自贸港企业出海综合服务平台` while preserving the real Next.js portal modules and routes.

This change treats the reference Vite page as the visual source of truth and adapts the portal's dynamic content into that exact homepage structure and adjacent page language.

## What Changes

- Rebuild the public homepage to match the reference page's section order, layout density, typography, blue-white government service palette, card treatment, hero, footer, and module rhythm.
- Replace the current Apple-like narrative homepage with the reference homepage model:
  - header
  - hero
  - quick access
  - government service matters
  - consulting services
  - professional services
  - partner resources
  - country guides and risk alerts
  - global park connection
  - innovation services
  - community section
  - footer
- Adapt the real portal modules and backend-managed content into the reference page's static business buckets, using deterministic fallbacks where backend data is sparse.
- Keep all public links routed to real Next.js routes rather than placeholder `#` links.
- Align list, detail, search, intake, login, and enterprise entry pages to the same reference-page visual system.
- Preserve accessibility, keyboard focus, responsive behavior, reduced-motion behavior, tests, type safety, linting, and production build.

## Capabilities

### New Capabilities

### Modified Capabilities
- `portal-experience`: The public portal visual contract changes from a generic premium Apple-like narrative portal to a reference-page-matched Hainan free-trade outbound service portal that preserves real module data and routes.

## Impact

- Affected app: `apps/portal`.
- Primary affected files:
  - `apps/portal/src/components/reference-home.tsx`
  - `apps/portal/src/components/portal.tsx`
  - `apps/portal/src/components/domain-pages.tsx`
  - `apps/portal/src/components/portal.module.css`
  - `apps/portal/src/app/globals.css`
  - public support pages under `apps/portal/src/app/`.
- No new runtime dependency is required; icons and motion should be implemented with existing React/Next/CSS capabilities.
- Public API contracts should not change.
