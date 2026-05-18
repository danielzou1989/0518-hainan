## ADDED Requirements

### Requirement: Park and collaboration resource mapping
The system SHALL provide park map and park library capabilities, including static map display, typed park records, region filters, industry filters, and linked park detail pages.

#### Scenario: A visitor explores the park map
- **WHEN** a visitor selects a park marker or park list entry
- **THEN** the system opens the linked park detail view with the configured park profile and collaboration data

### Requirement: Supply-demand and cooperation publishing
The system SHALL support publication of demand, supply, cooperation project, application guide, and resource library records for park-to-park collaboration.

#### Scenario: A visitor filters collaboration records
- **WHEN** a visitor applies park, type, or category filters to demand, supply, or cooperation listings
- **THEN** the system returns the matching published records in the configured ordering

### Requirement: Opportunity and project information services
The system SHALL provide opportunity projects, exhibitions, country guides, and cooperation opportunity records with typed categorization and detail presentation.

#### Scenario: A visitor opens an opportunity project
- **WHEN** a visitor selects a published opportunity, project, exhibition, or country guide record
- **THEN** the system displays the module-specific detail fields configured for that content type

### Requirement: External publishing guidance for opportunities
The system SHALL expose operator-managed publishing guidance for externally sourced opportunities, including submission requirements, contact windows, and processing notes where enabled.

#### Scenario: A visitor reviews publishing guidance
- **WHEN** a visitor opens the opportunity submission guidance page
- **THEN** the system displays the configured eligibility, required information, and contact route for submission
