## ADDED Requirements

### Requirement: Enterprise case library
The system SHALL provide an enterprise case library with filters by business type, industry, target country, enterprise scale, and case stage, and SHALL support structured case detail presentation.

#### Scenario: A visitor filters enterprise cases
- **WHEN** a visitor filters the enterprise case library by one or more supported dimensions
- **THEN** the system returns the matching published case records and preserves filter context in the results view

### Requirement: Hainan local case zone
The system SHALL provide a dedicated Hainan local enterprise case zone with optional linkage to related policy or free trade port content.

#### Scenario: A visitor opens a Hainan local case
- **WHEN** a visitor selects a case from the Hainan local case zone
- **THEN** the system displays the case and any published related-policy linkage configured for that case

### Requirement: Case collection and recommendation operations
The system SHALL support case collection guidance, case material template downloads, curated homepage recommendations, and operator-controlled recommendation ordering.

#### Scenario: An operator updates recommended cases
- **WHEN** an operator changes the case recommendation set or order
- **THEN** the homepage or configured recommendation area reflects the updated case selection in the managed order
