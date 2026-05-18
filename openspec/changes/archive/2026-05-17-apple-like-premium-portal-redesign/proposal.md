## Why

The current public portal has the correct content foundation, but the visual hierarchy and interaction model still read as a conventional information portal rather than a premium, memorable service platform. The redesign is needed to turn the site into an Apple-like product narrative experience while preserving government-grade credibility and enterprise-service utility.

## What Changes

- Reframe the homepage as a premium product-style landing page with a cinematic hero, focused value proposition, high-contrast calls to action, and scroll-led storytelling.
- Replace evenly weighted portal blocks with a clearer hierarchy: hero narrative, sticky capability story, premium service tiles, operated-data proof, curated content streams, and final conversion actions.
- Upgrade all secondary public pages to the same premium visual system, including large editorial heroes, compact section rhythm, sticky filters, featured content, dense but legible content grids, and clear next-step actions.
- Add Apple-inspired interaction patterns: translucent sticky navigation, scroll reveal, parallax/scale media treatment, hover lift, command-palette search, carousel/scroll-snap areas, and motion that supports comprehension rather than decoration.
- Preserve platform trust signals: official guidance context, service authority, content freshness, counts, publication metadata, and realistic operated-site data density.
- Define responsive behavior so desktop, tablet, and mobile keep the same premium narrative while avoiding scattered layouts.
- No breaking API changes are expected; the redesign should consume existing public bootstrap/content APIs and only add frontend presentation behavior unless implementation later identifies a necessary data field.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `portal-experience`: Raise the public portal experience requirements from homepage-aligned visual consistency to a premium Apple-like narrative interaction system across homepage, secondary pages, support pages, and operated-site data surfaces.

## Impact

- Affected apps: `apps/portal` public frontend.
- Likely affected areas: shared portal shell/header, homepage component, secondary channel/list/detail templates, search/intake/login/support pages, CSS module visual system, public content presentation helpers, and frontend tests.
- Backend APIs: no planned contract change; existing bootstrap, content listing, detail, search, and intake APIs should remain usable.
- Design constraints: must balance premium Apple-like interaction with official public-service credibility, accessibility, responsive behavior, and realistic long-running-site data density.
