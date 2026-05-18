## ADDED Requirements

### Requirement: Responsive public portal
The system SHALL provide a responsive public portal that supports desktop, tablet, and mobile layouts without removing major public capabilities across devices.

#### Scenario: A mobile visitor browses a major module
- **WHEN** a visitor opens the portal on a mobile device
- **THEN** the system presents navigation, lists, detail pages, and key actions in a mobile-usable layout

### Requirement: Homepage aggregation and curated navigation
The system SHALL render a homepage that aggregates configured content, service entries, recommendations, banners, and quick-access cards from backend-managed data.

#### Scenario: Operators change homepage recommendations
- **WHEN** operators update homepage banner items, quick entrances, or recommendation slots in the backend
- **THEN** the homepage shows the updated curated content in the configured order

### Requirement: Shared list and detail rendering patterns
The system SHALL provide reusable list, filter, and detail page patterns for public content modules while preserving module-specific fields and labels.

#### Scenario: A visitor opens a typed detail page
- **WHEN** a visitor selects a policy, service, project, guide, event, risk alert, or case from a public list
- **THEN** the system renders a detail page with that module’s required fields, related items, and navigation context

### Requirement: Public SEO and discoverability surfaces
The system SHALL expose configurable page titles, metadata, canonical fields, and structured public URLs for SEO-relevant public pages.

#### Scenario: A published page includes managed metadata
- **WHEN** a page with configured SEO metadata is rendered publicly
- **THEN** the response includes the configured metadata values and canonical routing information
