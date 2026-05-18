# Sanya Portal Redesign Spec

Date: 2026-05-16
Scope: Public portal visual and information-architecture redesign
Status: Draft for review

## 1. Goal

Redesign the current portal into a **topic-driven information portal** rather than a generic content platform.

The new portal must feel like:

- a public-facing information hub
- a government/business service portal
- a topic-organized outbound-services site

It must not feel like:

- an admin product shell
- a plain CRUD listing frontend
- a news site with no task path

The primary user outcome remains:

1. enter through a high-confidence top-level path
2. find the right policy / service / process topic quickly
3. move from reading into action

## 2. Chosen direction

### 2.1 Portal style

Chosen style: **Comprehensive information portal**

### 2.2 Homepage first-screen priority

Chosen first-screen emphasis: **three core entrances**

- Policy
- Service Hall
- Professional Services

### 2.3 Information organization

Chosen organization model: **topic-driven**

The homepage and major channels should prioritize:

- policy topics
- country/market topics
- risk topics
- enterprise case topics
- park collaboration topics

### 2.4 Topic page style

Chosen topic-page style: **media-style topic page**

That means:

- stronger visual blocks
- clearer editorial grouping
- more obvious content hierarchy
- more expressive headline / featured area

without becoming a pure editorial media site.

## 3. First-principles product framing

This platform is not mainly a “news homepage”.

Its actual structure is:

- task-entry layer
- topic-navigation layer
- content-distribution layer
- action-conversion layer

The redesign therefore follows one main line and two supporting lines.

### Main line

Turn the public portal into a **topic-driven navigation and decision surface**.

### Support 1

Preserve fast entry into the three highest-value functional paths:

- policy lookup
- service/process lookup
- professional service lookup

### Support 2

Use topic architecture to absorb the current large number of modules without making the homepage feel fragmented.

## 4. Anti-goals

The redesign should explicitly avoid:

- oversized visual hero sections with weak information density
- card-heavy SaaS dashboard aesthetics
- uniform “same template everywhere” pages with no editorial hierarchy
- homepage sections that simply repeat backend content types one-by-one
- excessive dependence on rotating banners

## 5. Page-system redesign

The current public routes should be absorbed into a smaller, clearer page system.

### 5.1 Final template system

The full portal should be redesigned around **6 core templates**.

#### Template A: Homepage

Role:

- top-level navigation surface
- topic distribution center
- current-focus portal entry

#### Template B: Topic Channel Page

Role:

- themed landing page for major editorial/business topics
- combines featured content, related services, and grouped sub-sections

Examples:

- Policy Topic
- Country/Market Topic
- Risk Topic
- Enterprise Case Topic
- Park Collaboration Topic

#### Template C: Domain Aggregation Page

Role:

- structured aggregation for one business domain
- more operational than topic page

Examples:

- Policy Hub
- Service Hall
- Professional Services
- Training
- Data
- Cases

#### Template D: Standard List Page

Role:

- listing results within a sub-domain or derived route
- supports filters, search context, and related navigation

Examples:

- exhibitions
- declaration guides
- project opportunities

#### Template E: Detail Page

Two variants:

1. content detail
2. service/process detail

#### Template F: Functional Page

Examples:

- search
- application form
- login
- enterprise center

## 6. Route-to-template mapping

### 6.1 Homepage

- `/`
- `/[locale]`

Use Template A.

### 6.2 Topic channel pages

New or visually elevated topic pages should exist for:

- policy topics / free-trade-port cluster
- country/market cluster
- risk cluster
- case cluster
- park collaboration cluster

These may be implemented by elevating existing routes rather than introducing new business concepts.

### 6.3 Domain aggregation pages

Use Template C for:

- `/[locale]/policy`
- `/[locale]/service-hall`
- `/[locale]/professional-services`
- `/[locale]/training`
- `/[locale]/data`
- `/[locale]/risk`
- `/[locale]/case`
- `/[locale]/park-collaboration`

### 6.4 Standard list pages

Use Template D for routes such as:

- `country-guides`
- `project-opportunities`
- `exhibitions`
- `briefings`
- `declaration-guides`
- `service-alliance`
- `government-enterprise`
- `park-demand-supply`

### 6.5 Detail pages

Use Template E for all `...[slug]` public content detail routes.

### 6.6 Functional pages

Use Template F for:

- `/[locale]/search`
- `/[locale]/apply`
- `/login`
- `/enterprise`

## 7. Homepage redesign

## 7.1 Homepage structure

The homepage should be restructured into 7 ordered bands.

### Band 1: Top utility and identity

- site identity
- current date / short public notice area if needed
- locale switch
- search trigger
- login / enterprise entry

This area should feel portal-like, not app-like.

### Band 2: Main navigation

Primary navigation should be visibly editorial and portal-oriented.

Recommended top nav:

- 首页
- 政策中枢
- 办事大厅
- 专业服务
- 商机项目
- 园区协作
- 风险预警
- 数据资讯
- 企业案例
- 活动培训

### Band 3: First screen with three core entrances

The first viewport should prioritize three strong entry panels:

1. 政策中枢
2. 办事大厅
3. 专业服务

Each entrance block should include:

- short positioning sentence
- 2 to 4 sub-entry links
- one highlighted current item or statistic

This is the main action layer of the site.

### Band 4: Topic navigation matrix

Below the first screen, show the core topics as editorial blocks:

- 政策专题
- 国别市场专题
- 风险预警专题
- 企业案例专题
- 园区协作专题

Each topic should expose:

- one featured item
- several related links
- one “view topic” action

### Band 5: Focus and updates

A portal-style mixed information band containing:

- platform headline / top notice
- latest updates
- notices / announcements
- upcoming events / training

This is the freshness layer of the homepage.

### Band 6: Business sections

A grouped section surface for:

- 商机项目
- 园区供需
- 数据洞察
- 政企对接

These should be compact and scan-friendly.

### Band 7: Conversion and trust layer

The bottom area should help users act:

- submit service request
- join alliance / organization
- browse case collection
- download materials / templates

This area should also strengthen institutional trust through footer content.

## 7.2 Homepage layout behavior

Rules:

- no oversized marketing hero
- keep the first screen information-dense
- maintain visible hint of the next content band on desktop and mobile
- use editorial bands, not floating nested cards

## 8. Topic page redesign

## 8.1 Topic page purpose

A topic page should feel like a curated editorial landing page, not a search result.

It must combine:

- topic explanation
- featured content
- grouped related materials
- action-related links

## 8.2 Topic page structure

Recommended order:

1. topic header
2. featured content block
3. grouped topic content sections
4. related service/process box
5. recommended reading
6. latest updates within topic

## 8.3 Topic page tone

Visual tone:

- stronger than domain list pages
- more image-led or highlighted-block led
- still formal and restrained

## 9. Domain aggregation page redesign

These pages should remain structured and useful, but be upgraded from plain list shells.

Each domain page should contain:

- page heading and description
- quick sub-navigation
- key service/topic shortcuts
- one or two featured areas
- filtered content sections

The domain pages should be visibly different from both:

- homepage
- topic pages

They are the “channel pages” of the portal.

## 10. Standard list page redesign

List pages should be lighter than topic pages.

Required improvements:

- stronger breadcrumb / channel context
- more portal-like heading area
- better filter grouping
- a featured strip above results when the route belongs to a major domain or topic
- improved empty state with recommendations

List pages must not look like backend search forms.

## 11. Detail page redesign

## 11.1 Content detail variant

For news, policy interpretation, cases, briefings, guides:

- clear title hierarchy
- metadata row
- summary / lead paragraph
- structured side information where relevant
- related reading module
- a topic affiliation module when the content belongs to a topic cluster

## 11.2 Service/process detail variant

For service hall and process-heavy pages:

- title
- applicable audience
- requirements
- required materials
- processing steps
- timeline
- contact information
- downloadable files
- related policies / related services

This variant should visibly support action-taking, not only reading.

## 12. Search page redesign

The search page should become a portal retrieval page, not a generic result screen.

Required behavior:

- strong query summary
- clear facet grouping
- recommended topics when zero results
- differentiate result types visually
- promote high-confidence service/policy matches

## 13. Functional page redesign

### 13.1 Apply page

Should feel like a public service intake page:

- clear form purpose
- process expectation
- required materials guidance
- trust and privacy note

### 13.2 Login page

Should be minimal, official, and not marketing-like.

### 13.3 Enterprise center

Should visually sit between:

- public portal
- light service workspace

It should not look like the admin backend.

## 14. Visual system

## 14.1 Color direction

Main palette:

- deep blue
- bright portal blue
- white
- neutral gray scale

Accent colors:

- warning orange for risks
- green for successful actions / positive signals
- teal or blue-cyan for data / insights

Avoid:

- purple-heavy palettes
- beige editorial tone
- dark SaaS dashboard tone

## 14.2 Typography direction

Typography should support:

- authority
- scanability
- editorial hierarchy

Rules:

- larger, firmer headings for homepage and topic sections
- compact headings in content lists
- strong metadata contrast without clutter

## 14.3 Imagery direction

Use imagery selectively:

- topic covers
- featured story areas
- case highlights

Do not rely on decorative abstract graphics.

Images should strengthen “portal + topic” identity, not turn the site into a lifestyle site.

## 15. Component strategy

The redesign should not create dozens of one-off sections.

Instead, define reusable portal components:

- top utility bar
- editorial main nav
- three-entry hero block
- topic tile
- focus headline block
- compact news list
- service shortcut block
- featured content card
- detail info side panel
- topic recommendation module

## 16. Responsive behavior

Mobile must preserve portal information architecture.

Rules:

- three core entries stack clearly
- topic grid becomes scroll or stacked modules
- nav becomes usable layered mobile menu
- list filters collapse cleanly
- detail metadata does not compete with article title

The redesign must not depend on desktop-only width.

## 17. Implementation impact

The existing codebase already has a usable route structure.

So the redesign should mostly affect:

- `PortalShell`
- homepage composition
- domain overview composition
- list page composition
- detail page composition
- CSS layout and component structure

The route model does not need to be rebuilt from scratch.

## 18. Recommended implementation order

1. redefine visual tokens and layout shell
2. redesign homepage
3. redesign topic/domain channel templates
4. redesign standard list template
5. redesign detail templates
6. redesign search/apply/login/enterprise functional pages
7. run responsive QA

## 19. Risks and opposition view

### Main risk

If the redesign leans too far into editorial topic presentation, users may read more but act less.

### Mitigation

Keep the first-screen three-entry structure as the dominant action surface.

### Opposition view

A pure media-style redesign would make the site look richer, but would weaken the platform’s service utility.

This spec explicitly rejects that path.

## 20. Success criteria

The redesign is successful if:

- the homepage feels like a real portal, not a product shell
- the site reads as topic-driven rather than module-fragmented
- users can still find policy / service / process entry paths immediately
- major channels feel distinct and editorially structured
- all public pages remain consistent under a shared portal system
