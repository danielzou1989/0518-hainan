## 1. Workspace and architecture setup

- [x] 1.1 Initialize the monorepo structure for `apps/portal`, `apps/admin`, and `apps/api`
- [x] 1.2 Configure shared TypeScript, lint, formatting, environment, and package management settings
- [x] 1.3 Set up baseline CI workflows for install, lint, type-check, and test execution
- [x] 1.4 Add local development orchestration for PostgreSQL, Redis, and object storage

## 2. Backend foundation

- [x] 2.1 Create the NestJS application modules, shared config layer, and health endpoints
- [x] 2.2 Implement PostgreSQL connection, migration tooling, and base entity conventions
- [x] 2.3 Implement object storage integration for media and downloadable files
- [x] 2.4 Add structured logging, request tracing hooks, and operation log persistence

## 3. Identity, access control, and enterprise accounts

- [x] 3.1 Implement admin and enterprise user models, authentication flows, and session/token handling
- [x] 3.2 Implement role-based access control for admin menus, actions, and protected APIs
- [x] 3.3 Build the enterprise center backend for profile, saved items, and submission history
- [x] 3.4 Build the enterprise center frontend screens and navigation entry points

## 4. Shared content and operations kernel

- [x] 4.1 Implement shared taxonomy, tagging, locale, publication-state, and recommendation-slot data models
- [x] 4.2 Implement workflow transitions for draft, review, approval, rejection, and publication
- [x] 4.3 Build shared admin CRUD primitives for list filters, detail editing, attachments, and audit history
- [x] 4.4 Implement site configuration, SEO metadata, footer settings, and homepage slot management

## 5. Public portal shell and multilingual experience

- [x] 5.1 Build the portal layout, global navigation, footer, and responsive page shell
- [x] 5.2 Implement homepage banner, quick-entry, dual-column, alliance, data, and recommendation sections
- [x] 5.3 Implement locale routing, localized UI strings, and content fallback behavior
- [x] 5.4 Implement shared public list/detail rendering components and canonical route patterns

## 6. Policy and service domain modules

- [x] 6.1 Implement backend entities and admin management for policy library, interpretation, declaration guide, and free-trade-port policy topics
- [x] 6.2 Implement backend entities and admin management for service hall matters, templates, and professional service organizations
- [x] 6.3 Implement public pages for policy hub, free-trade-port policy zone, declaration guides, and service hall flows
- [x] 6.4 Implement public pages for professional services, service alliance, and government-enterprise connection resources

## 7. Cooperation, opportunity, and resource modules

- [x] 7.1 Implement backend entities and admin management for parks, park map markers, demand/supply records, cooperation projects, and resource libraries
- [x] 7.2 Implement backend entities and admin management for opportunity projects, exhibitions, country guides, and cooperation opportunities
- [x] 7.3 Implement public pages for park-to-park collaboration, park details, demand/supply, and application guidance
- [x] 7.4 Implement public pages for project opportunities, exhibitions, country guides, and publishing guidance

## 8. Training, risk, data, and case modules

- [x] 8.1 Implement backend entities and admin management for events, courses, retrospectives, and training material downloads
- [x] 8.2 Implement backend entities and admin management for risk alerts, compliance guides, safety guides, and overseas security resources
- [x] 8.3 Implement backend entities and admin management for data insights, news, monthly briefings, enterprise cases, Hainan local cases, and case recommendations
- [x] 8.4 Implement public pages for training, risk, data/news, monthly briefings, enterprise case library, and Hainan case zone

## 9. Search, forms, and intake workflows

- [x] 9.1 Implement unified public search indexes, ranking logic, and faceted query APIs
- [x] 9.2 Build portal search entry, results page, zero-results handling, and module filters
- [x] 9.3 Implement configurable intake forms for alliance enrollment, service requests, case collection, and other public submissions
- [x] 9.4 Implement admin-side intake review, status tracking, and follow-up handling views

## 10. Quality, launch readiness, and deployment

- [x] 10.1 Add automated tests for auth, RBAC, workflow, shared content primitives, and search APIs
- [x] 10.2 Add automated tests for major public module list/detail flows and multilingual behavior
- [x] 10.3 Seed representative content, taxonomy, locales, and homepage configuration for staging validation
- [x] 10.4 Prepare deployment manifests, environment configuration, smoke checks, and rollback documentation
