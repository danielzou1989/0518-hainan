## Purpose
Define the public portal experience for the Hainan Free Trade Port enterprise outbound service platform, including the reference-matched homepage, secondary public pages, support flows, responsive behavior, and operated-site interaction standards.

## Requirements

### Requirement: Premium narrative homepage experience
The system SHALL render the homepage as a reference-page-matched Hainan Free Trade Port enterprise outbound service portal, using the visual structure, section order, blue-white public-service palette, dense business modules, image-backed cards, operated proof, and footer pattern from `/Users/danielz/Desktop/辣鸡/remix_-海南自贸港企业出海综合服务平台` while preserving real portal data and routes.

#### Scenario: Visitor opens the homepage on desktop
- **WHEN** a visitor opens the public homepage on a desktop viewport
- **THEN** the page presents the same major visual sequence as the reference page: header, hero, quick access, government service matters, consulting services, professional services, partner resources, country guides and risk alerts, global park connection, innovation services, community section, and footer

#### Scenario: Visitor uses homepage actions
- **WHEN** a visitor selects a homepage navigation item, quick access card, service matter, consulting entry, professional service, country guide, park, innovation item, community card, or footer link
- **THEN** the system routes to a real Next.js public route instead of a placeholder link

#### Scenario: Homepage data is sparse
- **WHEN** backend-managed homepage data does not provide enough content for a reference section
- **THEN** the system fills the section with deterministic, semantically appropriate fallback content for that business bucket without reusing unrelated module data

### Requirement: Apple-like interaction system
The system SHALL provide restrained premium interactions across public pages, including reference-style sticky navigation, motion-safe reveal or hover feedback, image scale treatment, visible focus states, search entry, compact filters, and dense card surfaces where appropriate.

#### Scenario: Visitor scrolls a public page
- **WHEN** a visitor scrolls a public page that contains narrative or card sections
- **THEN** major sections and child items remain readable and visually polished with hover or reveal feedback that does not block reading or navigation

#### Scenario: Visitor prefers reduced motion
- **WHEN** the visitor's device requests reduced motion
- **THEN** the system disables or minimizes non-essential animation while preserving layout, content visibility, and all actions

#### Scenario: Visitor uses keyboard navigation
- **WHEN** a visitor navigates interactive public elements with a keyboard
- **THEN** search, navigation, cards, filters, carousels, and calls to action expose visible focus states and remain operable

#### Scenario: Visitor invokes global search
- **WHEN** a visitor activates the public search affordance
- **THEN** the system presents a reference-aligned search experience that supports fast discovery of policies, services, cases, projects, risks, and training content

### Requirement: Premium secondary page archetypes
The system SHALL render secondary public pages using reference-aligned page archetypes that preserve the homepage visual language while supporting dense public-service content, operated-site context, and module-specific workflows.

#### Scenario: Visitor opens a channel page
- **WHEN** a visitor opens a policy, service, professional service, park, opportunity, training, risk, data, or case channel page
- **THEN** the page presents a reference-aligned public-service layout with a strong hero, operational statistics, compact capability cards, filters or search controls, featured content, dense grids, and next-step actions

#### Scenario: Visitor opens a list page with many items
- **WHEN** a public list page contains enough items to require scanning and filtering
- **THEN** the page keeps filters close to the content, groups items with clear hierarchy, shows freshness and content counts, and avoids large scattered gaps that reduce scanning efficiency

#### Scenario: Visitor opens a detail page
- **WHEN** a visitor opens a public detail page
- **THEN** the page presents a reference-aligned detail hero, publication and authority context, structured field cards, related content, and clear next-step actions using the same visual system as the homepage

#### Scenario: Visitor evaluates whether the platform is actively operated
- **WHEN** a visitor opens a secondary public page
- **THEN** the page displays enough publication dates, module counts, related links, recommended paths, and service actions to feel like a multi-year operated platform rather than a newly launched brochure site

### Requirement: Reference-aligned submenu visual consistency
The system SHALL apply the homepage reference visual language to all public submenu surfaces, including channel pages, generated module pages, search, intake, login, and enterprise entry, while preserving each page's task-specific layout.

#### Scenario: Visitor navigates across submenus
- **WHEN** a visitor moves from the homepage to any public submenu page
- **THEN** the header, typography, blue-white palette, card shape, filter styling, section rhythm, and footer treatment remain visually consistent

#### Scenario: Visitor uses submenu actions
- **WHEN** a visitor uses filters, search, links, cards, forms, or next-step actions on a submenu page
- **THEN** the controls remain readable, keyboard-focusable, touch-operable, and aligned with the reference portal style

### Requirement: Premium support page consistency
The system SHALL render support pages including search, application or intake, login, and enterprise center entry using the same reference-aligned public portal system without reducing task completion clarity.

#### Scenario: Visitor opens an application or intake page
- **WHEN** a visitor opens a public application or intake flow
- **THEN** the page presents a concise hero, clear form hierarchy, service trust signals, validation states, and completion feedback in the reference-aligned visual system

#### Scenario: Visitor opens the login or enterprise entry page
- **WHEN** a visitor opens login or enterprise center entry surfaces
- **THEN** the page presents the official portal context, clear identity path, low-friction form layout, and consistent reference-aligned header and footer treatment

### Requirement: Responsive premium layout
The system SHALL preserve the reference-page visual identity across desktop, tablet, and mobile while adapting layout density, navigation, media, and card behavior to the viewport.

#### Scenario: Visitor opens the homepage on mobile
- **WHEN** a visitor opens the homepage on a mobile viewport
- **THEN** the hero, actions, reference sections, service cards, operated proof, image-backed modules, and footer remain readable, touch-operable, and visually coherent without horizontal overflow

#### Scenario: Visitor opens a secondary page on tablet
- **WHEN** a visitor opens a secondary public page on a tablet viewport
- **THEN** the page adapts hero, filters, cards, and content grids to preserve hierarchy and reduce scattered whitespace
