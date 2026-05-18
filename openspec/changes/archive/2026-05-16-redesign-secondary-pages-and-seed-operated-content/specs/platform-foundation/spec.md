## ADDED Requirements

### Requirement: Realistic staging content corpus
The system SHALL provide an idempotent staging seed corpus that makes the public portal appear like a long-running operated website across all major public content models.

#### Scenario: Operator seeds staging content
- **WHEN** the staging seed script is executed against a supported development or staging database
- **THEN** the system creates or updates realistic published records across policy, guidance, service hall, professional service, alliance, government-enterprise, park, opportunity, training, risk, data, news, briefing, and case content types

#### Scenario: Visitor browses seeded channel pages
- **WHEN** a visitor opens a seeded public channel page
- **THEN** the page contains enough realistic records to populate focus areas, filters, section lists, and recommendation areas without looking empty or newly launched

### Requirement: Seed content includes operational metadata
The staging seed corpus SHALL include credible operational metadata for public content, including publication dates, tags, taxonomies, recommendation slots, module-specific structured fields, responsible organizations, contact windows, regions, severity, deadlines, and service categories where applicable.

#### Scenario: Visitor filters seeded content
- **WHEN** a visitor applies module-specific filters on a seeded channel page
- **THEN** the system returns records whose metadata supports realistic filter combinations and preserves meaningful result density

#### Scenario: Visitor opens seeded detail content
- **WHEN** a visitor opens a seeded detail page
- **THEN** the page displays realistic structured metadata and publication context appropriate to that content type

### Requirement: Seed content models cross-module relationships
The staging seed corpus SHALL model cross-module relationships through stable slugs, metadata references, tags, taxonomies, and recommendation slots so that related content and next-step actions feel operationally connected.

#### Scenario: Visitor follows related operational paths
- **WHEN** a visitor opens seeded content such as a policy, service matter, park, risk alert, country guide, training event, or enterprise case
- **THEN** the system exposes related or navigable content paths that connect the record to relevant services, guidance, providers, opportunities, risks, or cases

#### Scenario: Search runs against seeded content
- **WHEN** a visitor searches for realistic business terms such as country names, industries, policy topics, service categories, or risk themes
- **THEN** the system returns matching seeded records across multiple content modules with credible titles and summaries
