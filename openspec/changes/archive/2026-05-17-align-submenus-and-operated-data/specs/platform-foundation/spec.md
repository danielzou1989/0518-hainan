## ADDED Requirements

### Requirement: Multi-year operated staging corpus
The staging seed corpus SHALL simulate a public platform that has operated continuously across multiple years, with deterministic records spanning 2022 through 2026 across all major public content models.

#### Scenario: Operator seeds a multi-year staging database
- **WHEN** the staging seed script is executed against a supported development or staging database
- **THEN** the database contains enough published records across policy, service, cooperation, opportunity, training, risk, data, and case modules to populate submenu lists, detail pages, search results, homepage slots, and related content paths

#### Scenario: Visitor browses historic and recent operations
- **WHEN** a visitor opens seeded public pages
- **THEN** the pages show a credible mix of historical records, recent updates, operational metadata, and next-step links dated across 2022, 2023, 2024, 2025, and 2026

### Requirement: Realistic module-specific staging metadata
The staging seed corpus SHALL include module-specific fields that resemble real enterprise outbound-service operations, including countries, industries, deadlines, service windows, processing timelines, provider contacts, risk levels, budgets, cooperation models, and relationship slugs.

#### Scenario: Visitor filters seeded module content
- **WHEN** a visitor filters a seeded submenu by country, industry, service type, risk level, policy type, date, or other module-specific metadata
- **THEN** the system returns credible records with enough result density to make the filter interaction useful

#### Scenario: Visitor opens a seeded detail record
- **WHEN** a visitor opens a seeded detail page
- **THEN** the structured metadata, body text, publication date, related content, and next-step actions resemble an operated public-service record rather than placeholder demo text
