## ADDED Requirements

### Requirement: Policy hub with faceted retrieval
The system SHALL provide a policy hub that supports hierarchical categories, keyword search, and faceted filtering by release level, business applicability, target audience, region, industry, policy type, publish time, and validity status.

#### Scenario: A visitor filters the policy library
- **WHEN** a visitor applies one or more supported policy filters
- **THEN** the system returns only published policy records matching all selected filter criteria

### Requirement: Free trade port policy zone
The system SHALL provide a dedicated Hainan free trade port policy zone containing curated topic areas such as zero tariffs, low tax rate, trade facilitation, capital outbound investment, negative list, and featured business guidance.

#### Scenario: A visitor opens a free trade port topic
- **WHEN** a visitor selects a topic within the free trade port policy zone
- **THEN** the system shows the configured overview, scope, operating guidance, linked source policy, and reference case content

### Requirement: Policy interpretation management
The system SHALL allow operators to create and publish policy interpretation content linked to original policy records and categorized by interpretation type.

#### Scenario: An operator links an interpretation to a policy
- **WHEN** an operator publishes a policy interpretation with an associated source policy
- **THEN** the public portal exposes both the interpretation and its policy relationship on supported pages

### Requirement: Declaration guide management
The system SHALL provide declaration guides with structured fields for eligibility, materials, process, channels, timelines, contact details, and downloadable attachments.

#### Scenario: A visitor reads a declaration guide
- **WHEN** a visitor opens a declaration guide detail page
- **THEN** the system displays the guide’s required structured sections and any published downloadable attachments
