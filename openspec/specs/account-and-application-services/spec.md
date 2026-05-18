## ADDED Requirements

### Requirement: Enterprise user authentication and profile center
The system SHALL allow enterprise users to register or log in through the supported authentication method and access an enterprise center containing profile information, saved records, and submission history.

#### Scenario: An enterprise user signs in successfully
- **WHEN** a valid enterprise user submits correct login credentials through the supported authentication flow
- **THEN** the system authenticates the user and grants access to the enterprise center

### Requirement: Multilingual portal support
The system SHALL provide language switching for the public portal and SHALL render localized UI strings and localized content variants when available.

#### Scenario: A visitor changes language
- **WHEN** a visitor switches from the default locale to another supported locale
- **THEN** the portal reloads in that locale and falls back according to configured translation rules for content that is not translated

### Requirement: Unified site search
The system SHALL provide keyword search with module-aware filtering across public content including policies, guides, services, opportunities, news, and cases.

#### Scenario: A visitor searches for a topic
- **WHEN** a visitor submits a keyword and selects one or more search filters
- **THEN** the system returns ranked results limited to published content that matches the keyword and applied filters

#### Scenario: A search query returns no matches
- **WHEN** a visitor submits a query that matches no published content
- **THEN** the system returns a zero-results view with the original query and suggested recovery actions

### Requirement: Application and intake submission flows
The system SHALL allow public or enterprise users, according to configured permissions, to submit alliance enrollment, service requests, case collection materials, or other configured intake forms and receive submission confirmation.

#### Scenario: A user submits an intake form
- **WHEN** a user completes a configured intake form with required fields and passes validation
- **THEN** the system stores the submission, shows a success confirmation, and exposes the submission to authorized operators for follow-up
