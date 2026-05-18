## ADDED Requirements

### Requirement: Business-named homepage bootstrap sections
The system SHALL provide public bootstrap homepage data in business-named sections that directly support the PDF-aligned homepage framework.

#### Scenario: Public bootstrap loads homepage data
- **WHEN** the public portal requests bootstrap data for a supported locale
- **THEN** the response includes business-named homepage sections for hero, quick task entry, information publishing, high-frequency services, park cooperation, opportunities, professional services, training events, risk and country services, data and reports, government-enterprise connection, and enterprise cases

#### Scenario: Homepage section data is limited
- **WHEN** a business-named homepage section has fewer published or curated records than the homepage requires
- **THEN** the bootstrap or frontend fallback strategy provides deterministic section-appropriate fallback content without mixing unrelated content types into that section

### Requirement: Homepage slot configuration supports business sections
The system SHALL allow homepage recommendation slot defaults and staging configuration to address each PDF-required homepage business section independently.

#### Scenario: Defaults are initialized
- **WHEN** platform defaults are initialized in a new development or staging environment
- **THEN** recommendation slots exist for each major homepage business section and `homepage.slots` maps those sections to stable slot keys

#### Scenario: Operators curate homepage sections
- **WHEN** published content is assigned to a homepage business section recommendation slot
- **THEN** the public homepage uses that curated content for the matching business section before falling back to recent section-appropriate records

### Requirement: Staging content populates the business workbench homepage
The staging seed corpus SHALL populate every PDF-required homepage business section with realistic records, metadata, dates, statuses, and action cues.

#### Scenario: Operator seeds staging content
- **WHEN** the staging seed script is executed against a supported development or staging database
- **THEN** the seeded database contains enough published records and recommendation-slot assignments to populate every business section on the homepage

#### Scenario: Visitor views seeded homepage
- **WHEN** a visitor opens the seeded homepage
- **THEN** each homepage business section displays realistic records with section-specific metadata such as service category, registration state, cooperation mode, country or region, risk level, report source, responsible organization, publication date, deadline, or case stage where applicable

### Requirement: Homepage links resolve to real portal routes
The system SHALL ensure public bootstrap navigation entries and homepage section actions resolve to implemented public routes.

#### Scenario: Visitor follows a homepage navigation link
- **WHEN** a visitor follows any top navigation link or section action emitted by public bootstrap data
- **THEN** the link targets an implemented route for the current portal experience or an existing non-locale public route such as login or enterprise center

#### Scenario: Tests validate homepage route coverage
- **WHEN** the homepage route-link tests run
- **THEN** they verify the PDF-required navigation and homepage business-section actions do not point to placeholder or missing routes
