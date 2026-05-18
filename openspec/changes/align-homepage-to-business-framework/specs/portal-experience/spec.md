## MODIFIED Requirements

### Requirement: Premium narrative homepage experience
The system SHALL render the homepage as a reference-aligned Hainan Free Trade Port enterprise outbound service workbench, using the blue-white public-service palette, dense business modules, operated proof, responsive treatment, and footer pattern from `/Users/danielz/Desktop/辣鸡/remix_-海南自贸港企业出海综合服务平台` while matching the business framework in `/Users/danielz/Desktop/01-首页.pdf` and preserving real portal data and routes.

#### Scenario: Visitor opens the homepage on desktop
- **WHEN** a visitor opens the public homepage on a desktop viewport
- **THEN** the page presents the business sequence required by the PDF: header navigation, banner and search, quick task entry, information publishing, high-frequency service matters, park-to-park cooperation, opportunity projects, professional services, activities and training, risk and country services, data and reports, government-enterprise connection, enterprise cases, and footer services

#### Scenario: Visitor uses homepage actions
- **WHEN** a visitor selects a homepage navigation item, quick task card, service matter, consulting entry, professional service, country guide, park, opportunity, training item, risk item, data item, government-enterprise entry, case card, or footer link
- **THEN** the system routes to a real Next.js public route instead of a placeholder link

#### Scenario: Homepage data is sparse
- **WHEN** backend-managed homepage data does not provide enough content for a business section
- **THEN** the system fills the section with deterministic, semantically appropriate fallback content for that section without reusing unrelated module data

## ADDED Requirements

### Requirement: PDF-aligned top navigation
The system SHALL expose the PDF-required top navigation entries on the public homepage and keep them usable across desktop, tablet, and mobile.

#### Scenario: Visitor scans the desktop navigation
- **WHEN** a visitor opens the homepage on a desktop viewport
- **THEN** the navigation exposes 首页、政策中枢、办事大厅、园对园合作、商机项目、专业服务、活动培训、风险预警、数据资讯、企业中心、咨询入口、政企对接、企业案例 without silently truncating primary entries

#### Scenario: Visitor opens task navigation on mobile
- **WHEN** a visitor opens the homepage on a mobile viewport
- **THEN** the navigation remains touch-operable and provides access to the same primary destinations without horizontal overflow

### Requirement: Task-oriented quick entry
The system SHALL organize homepage quick entry around the four enterprise intent groups from the PDF: 我要办事、我要咨询、我要找服务、我要对接资源.

#### Scenario: Visitor chooses a task group
- **WHEN** a visitor selects a quick entry group
- **THEN** the group exposes business-specific subentries and routes to relevant service hall, consulting, professional service, resource connection, opportunity, government-enterprise, or case destinations

#### Scenario: Visitor needs a zero-friction first action
- **WHEN** a visitor enters the homepage with an outbound-service question
- **THEN** search, login, registration, online consulting, and the four task groups are visible before lower-priority operated content

### Requirement: Business-section homepage cards
The system SHALL render homepage cards with fields appropriate to each business section instead of generic title-summary cards only.

#### Scenario: Visitor scans service matters
- **WHEN** the homepage displays high-frequency service matters
- **THEN** each service card shows the matter name, description, applicable audience or handling mode, materials entry, and consulting or application action when data is available

#### Scenario: Visitor scans activities or exhibitions
- **WHEN** the homepage displays activities, training, or exhibitions
- **THEN** each card shows title, type, time, place or host, registration status, and registration or detail action when data is available

#### Scenario: Visitor scans opportunity projects
- **WHEN** the homepage displays projects or cooperation opportunities
- **THEN** each card shows region, industry, cooperation mode, publication date or deadline, connection status, and a connection action when data is available

#### Scenario: Visitor scans risks and data
- **WHEN** the homepage displays risk, country, data, or report content
- **THEN** each card shows the relevant country or region, risk level or data category, source or publication date, summary, and detail, subscription, download, or consulting action when data is available

### Requirement: Complete homepage business framework
The system SHALL include every PDF-required homepage business area as a visible, navigable section unless intentionally disabled by configuration.

#### Scenario: Visitor scrolls the full homepage
- **WHEN** a visitor scrolls through the homepage
- **THEN** the visitor can access information publishing, high-frequency services, park cooperation, opportunities, professional services, activities and training, risk and country services, data and reports, government-enterprise connection, and enterprise cases from distinct sections

#### Scenario: Visitor evaluates platform operation depth
- **WHEN** a visitor reviews homepage sections
- **THEN** the page displays publication dates, statuses, counts, section labels, related actions, and module-specific metadata sufficient to feel like a long-running operated public-service platform
