## ADDED Requirements

### Requirement: Secondary support pages follow the public portal visual system
The system SHALL render public-facing support pages including search, application/intake, login, and enterprise center entry pages using the same approved portal visual language as the homepage and secondary content pages.

#### Scenario: Visitor opens a support page
- **WHEN** a visitor opens search, application/intake, login, or enterprise center pages
- **THEN** the page presents the approved portal header/footer, blue-white service-platform styling, clear page hero or panel hierarchy, and mobile-usable layout

#### Scenario: Visitor uses a support page action
- **WHEN** a visitor submits a search, application/intake form, login form, or enterprise center action
- **THEN** the page preserves the same visual system while presenting validation, success, empty, or recovery states

### Requirement: Public pages expose operated-site affordances
The system SHALL expose operated-site affordances across public pages, including publication freshness, content counts, recommendation areas, next-step actions, and cross-module navigation where data is available.

#### Scenario: Visitor opens an operated public page
- **WHEN** a visitor opens a channel, list, detail, search, or application-related public page
- **THEN** the page displays appropriate operational context such as content counts, publication metadata, recommended paths, or service actions without requiring the visitor to infer the next step

## MODIFIED Requirements

### Requirement: Shared list and detail rendering patterns
The system SHALL provide reusable list, filter, and detail page patterns for public content modules while preserving module-specific fields and labels, and those patterns MUST follow the approved homepage visual language across channel pages, generic list pages, typed detail pages, and generic detail pages.

#### Scenario: A visitor opens a typed detail page
- **WHEN** a visitor selects a policy, service, project, guide, event, risk alert, or case from a public list
- **THEN** the system renders a detail page with that module’s required fields, related items, navigation context, publication metadata, structured field cards, and clear next-step actions using the same visual style as the homepage

#### Scenario: A visitor opens a secondary channel page
- **WHEN** a visitor opens a policy, service, professional service, park, opportunity, training, risk, data, or case channel page
- **THEN** the system renders a homepage-aligned channel experience with a strong hero, quick actions, operated statistics, focus content, module filters, sectioned content, and responsive card grids

#### Scenario: A visitor opens a generic dynamic list or detail route
- **WHEN** a visitor opens a published content type through a generic dynamic route rather than a module-specific route
- **THEN** the system renders the generic route with the same visual language and operated-content affordances as module-specific pages
