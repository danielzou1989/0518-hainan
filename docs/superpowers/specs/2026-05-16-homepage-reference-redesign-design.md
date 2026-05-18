# Sanya Portal Homepage Reference Redesign Spec

Date: 2026-05-16
Scope: Public portal homepage redesign using the two provided reference compositions
Status: Draft for review

## 1. Goal

Redesign the public homepage so it feels closer to a **government-business service portal** rather than a modern content SaaS surface.

The redesign must combine:

- the large-visual, official landing feel from reference 1
- the dense, orderly information rhythm from reference 2
- the current platform's core action logic:
  - policy
  - service hall
  - professional services

The new homepage should feel like:

- an official outbound-services portal
- a structured information hub
- a service-conversion homepage with editorial order

It must not feel like:

- a generic card-based product homepage
- a tourism promo page
- a news site with no action path

## 2. Chosen Direction

### 2.1 Overall style

Chosen style: **hybrid portal**

- first screen follows reference 1
- middle and lower sections follow reference 2
- interaction and route logic continue to use the current implementation

### 2.2 First screen

Chosen first-screen structure:

- large banner image
- platform title and subtitle
- full-site search
- three core entrances

The three core entrances remain the highest-priority action path:

1. 政策中枢
2. 办事大厅
3. 专业服务

### 2.3 Middle and lower section rhythm

Chosen rhythm: **mixed**

- high-priority sections use larger visual blocks
- supporting sections use regular portal grids
- sections are visually separated as formal channels, not generic content rows

### 2.4 Decorative strategy

Chosen decorative strategy: **moderate**

Allowed:

- subtle wave separators
- light tropical or marine accents
- soft coastal background motifs
- small regional visual hints

Not allowed:

- heavy illustration overlays
- large decorative palm cutouts everywhere
- tourism-brochure styling
- flashy gradients or abstract blobs

## 3. First-Principles Framing

This homepage is not mainly a media landing page.

Its job is:

1. establish trust
2. expose the three highest-value entrances
3. provide clear shortcut navigation
4. distribute information by channel
5. convert users from reading into service action

Therefore the homepage must follow one main line and two supports.

### Main line

Build a **formal portal homepage with service conversion**.

### Support 1

Keep the first screen simple enough that a first-time user can immediately choose:

- policy
- process/service hall
- professional services

### Support 2

Use formal channel sections to absorb information density without collapsing into an unstructured portal wall.

## 4. Anti-Goals

The redesign must explicitly avoid:

- oversized editorial hero layouts with weak portal function
- overuse of equal-weight cards
- section order that feels arbitrary
- purely decorative regional imagery with no navigation value
- repeating the same card template for every module

## 5. Homepage Information Architecture

The homepage should be rebuilt into **8 ordered sections**.

### Section 1: Hero Banner

Purpose:

- establish official portal identity
- expose search
- present three core entrances

Composition:

- full-width coastal/city/port image background
- left-aligned title block
- concise platform subtitle
- large search bar
- three large action entrances
- optional small tags for policy, service, risk, cases

Rules:

- this is the strongest visual region on the page
- it should feel formal and stable, not promotional
- avoid carousel dependency

### Section 2: Quick Entry Grid

Purpose:

- provide low-friction access to major channels

Recommended entries:

- 政策专题
- 办事事项
- 服务机构
- 风险预警
- 数据资讯
- 企业案例
- 活动培训
- 企业中心/在线申报

Rules:

- use compact portal entrance cards
- cards are action-oriented, not article-style
- icon + title + short descriptor only

### Section 3: Government / Process Services

Purpose:

- present high-value service/process matters clearly

Composition:

- one featured service/process block
- four to six supporting matter cards

Rules:

- this section should feel like a service-entry zone
- titles should read like actionable matters, not editorial headlines

### Section 4: Consultation / Professional Services

Purpose:

- establish service-assistance capability

Composition:

- large visual/service block
- left side: value proposition and CTA
- right side: categorized service navigation or service lists

Rules:

- this is the main “conversion” section after the hero
- it should feel closer to a service hub than a news strip

### Section 5: Topic Information Matrix

Purpose:

- organize policy, risk, data, and training as formal channels

Composition:

- multiple parallel columns or structured grouped sections
- each channel contains:
  - channel name
  - short lead
  - 4 to 6 items

Rules:

- visually closer to reference 2
- more ordered than editorial
- strong section headings, restrained card styling

### Section 6: Cases / Parks / Opportunities

Purpose:

- show real-world pathway and regional collaboration value

Composition:

- enterprise case cards with imagery
- park/cooperation cards in a regular grid
- opportunity items or project summaries

Rules:

- this is where “real implementation” should be visible
- case content should not look the same as policy content

### Section 7: Enterprise Integrated Services

Purpose:

- expose platform function matrix

Recommended functions:

- 在线申报
- 企业中心
- 服务协同
- 材料下载
- 办理查询
- 联盟/机构入口

Rules:

- should feel like a formal portal function matrix
- uniform sizing and spacing
- action labels must be clearer than descriptions

### Section 8: Deep Footer

Purpose:

- reinforce institutional identity
- provide navigation, contact, and operation details

Composition:

- dark blue base
- multi-column links
- contact info
- QR codes if available
- filing / compliance information

## 6. Visual System

### 6.1 Color

Primary palette:

- deep government blue
- bright support blue
- white
- pale grey-blue

Accent palette:

- small gold/orange emphasis
- small marine cyan emphasis

Rules:

- blue-white remains dominant
- accent colors only support highlights, labels, and small icons
- avoid multi-color section themes that fragment the page

### 6.2 Typography

Typography hierarchy should feel formal and portal-like.

Rules:

- section titles are prominent but restrained
- hero title is the only true large display text
- body text stays compact and readable
- English subtitles are supportive, never dominant

### 6.3 Section Heading Pattern

Every major section must use a consistent portal heading system:

- Chinese title
- smaller English subtitle
- short descriptive line
- optional thin divider / light ornament

This is one of the key differences between the current build and the references.

### 6.4 Card Types

The homepage should use only three card classes:

1. entrance cards
2. process/service cards
3. content cards

They must remain visually distinct.

#### Entrance cards

- compact
- action-led
- icon-first

#### Process/service cards

- clearer structure
- suitable for actionable matters
- support short metadata

#### Content cards

- title, summary, and label oriented
- less CTA-heavy than entrance cards

## 7. Behavioral Rules

### 7.1 Homepage priority order

The homepage must preserve this priority order:

1. trust and portal identity
2. search
3. three core entrances
4. quick entries
5. structured content channels
6. conversion actions

### 7.2 What must not happen

The homepage must not make the user ask:

- where do I start
- is this a content site or a service site
- which area is official and which is promotional

### 7.3 Banner rule

The hero image should be static or editorially controlled.

Do not rely on a rotating carousel as the main homepage mechanism.

## 8. Mapping to Current Implementation

This redesign is a homepage redesign, not a platform rewrite.

It should reuse:

- current route system
- current content feeds
- current portal shell
- current action endpoints for search, apply, login, enterprise center

It should change:

- homepage composition
- section sequencing
- card taxonomy
- visual hierarchy
- channel-heading treatment

## 9. Implementation Boundary

This spec covers:

- homepage structure
- homepage visual language
- homepage section order
- homepage card and heading systems

This spec does not yet cover:

- full channel-page redesign to match the new homepage
- detail-page redesign under this new visual language
- backend data model changes

Those can be handled as follow-up work after the homepage is stabilized.

## 10. Recommendation

Proceed by implementing the redesign in this order:

1. rebuild hero + quick-entry layer
2. rebuild service and professional-service bands
3. rebuild structured topic and case/park sections
4. align footer and cross-section heading system

This keeps the first screen and conversion layers correct before refining lower homepage sections.
