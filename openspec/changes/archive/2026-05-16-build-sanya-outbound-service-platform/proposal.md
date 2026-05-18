## Why

The current project definition is a large government-facing outbound service platform with broad information architecture but no implementation yet. A formal change is needed now to turn the quotation-based module list into an executable product plan for a front-end/back-end separated platform that fully delivers the listed portal, operational, account, and content capabilities instead of shipping a static or partially implemented CMS site.

## What Changes

- Build a complete front-end/back-end separated web platform for the Sanya outbound service portal, including public portal, admin console, API layer, data storage, search, file management, and deployment architecture.
- Implement the public portal experience across desktop, tablet, and mobile, including homepage aggregation, channel pages, detail pages, search, multilingual switching, login entry, enterprise center, and service alliance/application entry flows.
- Implement a unified operational backend with role-based access control, workflow, publishing, media management, content modeling, recommendation slots, SEO settings, logs, and site configuration.
- Implement all business modules listed in the project quotation, including policy hub, service hall, professional services, park-to-park collaboration, opportunity projects, training/events, risk alerts, data and insights, government-enterprise connection, and enterprise cases.
- Implement the originally reserved functions as part of this change because the target outcome is full feature delivery rather than the quotation’s phase-one subset.
- Define the platform as reusable content and service infrastructure instead of isolated per-column custom pages, so new modules can be added without rebuilding core backend logic.

## Capabilities

### New Capabilities
- `platform-foundation`: Unified backend foundation for roles, permissions, workflow, file management, site configuration, logging, deployment points, and system administration.
- `portal-experience`: Responsive public portal with homepage aggregation, shared navigation, list/detail/search views, SEO surfaces, and reusable content presentation patterns.
- `account-and-application-services`: Login, enterprise center, multilingual switching, site search, and service/application intake flows that were previously marked as reserved.
- `policy-and-guidance`: Policy hub, Hainan free trade port policy zone, policy interpretation, and declaration guide capabilities.
- `service-hall-and-service-directory`: Service hall, professional service directory, service alliance, government-enterprise connection resources, and related recommendation flows.
- `cooperation-and-opportunities`: Park-to-park collaboration, resource matching, demand/supply publishing, cooperation projects, and opportunity/project information services.
- `training-risk-and-data`: Events and training, risk alerts, compliance/safety guidance, data insights, news, and monthly outbound briefings.
- `enterprise-cases`: Enterprise case library, Hainan local case zone, case collection, and homepage case recommendation capability.

### Modified Capabilities

None. This repository has no existing OpenSpec capabilities yet.

## Impact

- A greenfield repository will be turned into a full product workspace with frontend, admin frontend, backend services, infrastructure configuration, and OpenSpec requirements.
- New APIs, database schemas, search indexes, storage integrations, and authentication/session flows will be introduced.
- The implementation will depend on a modern web stack suitable for front-end/back-end separation, likely including a React-based portal/admin layer, a typed backend framework, relational storage, cache/queue infrastructure, and object storage.
- Delivery scope expands beyond the quotation’s original phase-one boundary because reserved functions are now in scope.
