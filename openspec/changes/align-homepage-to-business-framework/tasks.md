## 1. Public Bootstrap And Navigation

- [x] 1.1 Expand `PUBLIC_MODULES` and public navigation output to include the PDF-required destinations without silently truncating primary entries.
- [x] 1.2 Add business-named homepage buckets to the public bootstrap response while keeping existing homepage fields compatible during transition.
- [x] 1.3 Update portal public API TypeScript types and test fixtures for the expanded bootstrap shape.

## 2. Homepage Business Framework

- [x] 2.1 Replace the current homepage section sequence with the PDF-aligned business workbench sequence.
- [x] 2.2 Rebuild quick entry around 我要办事、我要咨询、我要找服务、我要对接资源 with business-specific subentries and real routes.
- [x] 2.3 Add the information publishing, high-frequency service, park cooperation, opportunity, professional service, activity/training, risk/country, data/report, government-enterprise, and enterprise case homepage sections.
- [x] 2.4 Add section-specific card rendering so service, event, opportunity, risk, data, government-enterprise, and case cards expose the fields required by the specs.
- [x] 2.5 Preserve responsive, keyboard-focusable, blue-white public-service styling across desktop, tablet, and mobile.

## 3. Data Defaults And Seed Content

- [x] 3.1 Add homepage recommendation slot defaults and `homepage.slots` mappings for every major business section.
- [x] 3.2 Update staging seed content to assign realistic records to the new homepage business slots.
- [x] 3.3 Add deterministic section-specific fallback records for sparse local or staging data.

## 4. Route Integrity And Support Paths

- [x] 4.1 Ensure all top navigation entries and homepage section actions target implemented routes or existing non-locale public routes.
- [x] 4.2 Wire consulting, enterprise center, government-enterprise, application, search, and detail actions to the lowest-friction existing destination.
- [x] 4.3 Remove or replace placeholder, aria-hidden-only, or decorative actions that look clickable but cannot complete a user task.

## 5. Verification

- [x] 5.1 Add or update API tests for public bootstrap navigation, homepage business buckets, and slot fallback behavior.
- [x] 5.2 Add or update portal tests for PDF-required homepage sections, quick entries, business card fields, and route links.
- [x] 5.3 Run API tests, portal tests, typecheck, lint, and build for affected workspaces.
- [x] 5.4 Browser-check the homepage at desktop and mobile widths with realistic data and fix visible regressions.
