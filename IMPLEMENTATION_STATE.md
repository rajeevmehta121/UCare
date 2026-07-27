# Unified Care Operations Platform Implementation State

## Current Work Package

WP1-WP3 application foundation with functional ERP screen coverage and continuing feature decomposition.

## Completed

- Created Angular application under `UI`.
- Created .NET Web API under `API`.
- Read the complete `Docs/Design/unified_care_platform_v1.2` markdown package.
- Implemented compact ERP shell with top context selector, screen navigation, global search, quick action, summary strip, dense table/mobile list behavior, and right detail drawer.
- Implemented `LookType` and `LookupValue` shared lookup model in Angular and API.
- Seeded three tenant/companies, supporting organizations, 14 facilities, enabled programs, and named personas including Raj Mehta and Maria Lopez.
- Generated 400+ participants and hundreds of intakes, schedules, routes, medication records, incidents, CAPAs, billing rows, documents, partner records, messages, analytics rows, plan/assessment rows, service catalog rows, workforce/credential rows, notification rows, compliance rows, templates, and work items.
- Implemented multi-role My Work deduplication representation with routing reasons and direct resolve action.
- Implemented failure/draft state indicators for offline, AI unavailable, and storage unavailable.
- Implemented five-pass checklist display for UI, UX, ease of use, validation, and security/permissions.
- Implemented API endpoints for lookups, tenants, facilities, participants, work items, operations, summary, and resolving work items.
- Added explicit permission/access decision model, draft envelopes, workflow scenarios, and audit events.
- Added Angular `AccessService` and `DraftService` with live per-screen access, reauthentication, separation-of-duty, draft recovery, and sync-state feedback.
- Added seeded workflow scenarios for ABA intake/session, adult day daily journey, IDD residential shift, transportation disruption, billing readiness, and template publish.
- Added API endpoints for drafts, workflow scenarios, audit events, and access evaluation.
- Added guided workspace panels for all screen families with screen-specific fields, validation warnings, offline/degraded behavior, and action gates.
- Added `npm run lint` design validation for compact ERP tokens and prohibited oversized/generated patterns.
- Added `npm run architecture:validate` to check access, drafts, workflows, audit, lookup model, and API endpoint representation.
- Extracted root shell markup into reusable `cp-*` components: page header, summary strip, work list, data grid, guided workspace, control panel, and detail drawer.
- Added Angular route recognition for `/:screenId` with shell route synchronization, preserving one shared routed workspace experience.
- Added API seed validation endpoint at `/api/seed/validate`.
- Added Playwright e2e test suite with desktop, wide desktop, and mobile projects.
- Added UI e2e coverage for shell loading, major route navigation, My Work deduplication and resolution, persona/tenant isolation, guided workflow validation/security gates, offline draft recovery, participant search/detail/privacy, mobile layout, and wide desktop density.
- Added API e2e coverage for seed validation, shared lookup model, tenant-filtered participant/operation queries, access evaluation/separation of duties, and work-item resolution.
- Added structured `WorkflowRun` model and seeded concrete runbooks for ABA session, adult day journey, IDD shift, transportation disruption, billing denial, family/partner coordination, and template publish.
- Added `cp-workflow-runbook` UI component and API endpoint `/api/workflow-runs`.
- Added workflow-run UI and API Playwright coverage.
- Added workflow transition actions in UI and API: advance workflow, resolve blocker, update run state, and write audit events.
- Added Playwright coverage for UI and API workflow transitions.
- Added `DocumentStorageItem` and `AiVoiceJob` seed models with storage queued/scanned/rejected states, malware rejection, OCR/retry state, AI draft review, voice command reauthentication, and human-review gates.
- Added `cp-resilience-panel` to surface document, storage, AI, and voice processing state in the compact shell.
- Added API endpoints for `/api/storage-items` and `/api/ai-voice-jobs`.
- Added Playwright coverage for document storage resilience, AI/voice review states, and serious/critical automated accessibility checks across representative screens.
- Added shared `screenRoutes` registry and route guard validation so unknown screen URLs redirect to My Work and screen navigation metadata stays aligned with the permission contract.
- Added Playwright coverage for invalid route guard behavior.
- Added Angular `npm run test:ci` unit test command.
- Added focused Angular unit tests for access evaluation, persona/tenant recomputation, protected-action reauthentication, and separation of duties.
- Added IndexedDB-backed local draft persistence with memory fallback, local recovery-draft creation, storage status, and reload recovery in the draft panel.
- Added unit and Playwright coverage for local draft creation and recovery after page reload.
- Added `SyncQueueItem` model, queued local draft replay, offline failed-sync feedback, online sync promotion, and drawer provenance showing sync replay evidence.
- Added unit and Playwright coverage for offline-to-online sync queue replay.
- Added explicit draft conflict simulation, merge-review resolution, queued sync handoff after conflict resolution, and provenance showing the merge decision.
- Added unit and Playwright coverage for draft conflict creation, reload recovery, merge resolution, and post-resolution sync.
- Added governed `/workflow/:runId` Angular route with persona tenant-scope guard and selected tenant/facility synchronization.
- Added `cp-workflow-detail` dedicated workflow page for ABA session, adult-day medication exception, IDD residential shift, transportation disruption, billing denial appeal, family/partner coordination, and template publish runs.
- Added API detail endpoint `GET /api/workflow-runs/{id}` and brought API workflow seed parity forward for family/partner coordination.
- Added Playwright coverage for opening workflow pages from the runbook, direct workflow-family page coverage across all seeded workflow families, and route denial for out-of-scope workflow deep links.
- Added workflow detail action controls for outcome lookup selection, required action note, draft save, submit gating, session reauthentication, recent transaction audit rows, and five-pass transaction feedback.
- Added specialized editable field groups for ABA session data, adult-day medication exception, IDD shift/personal funds, transportation disruption, family/partner coordination, billing denial appeal, and template publish.
- Added reusable `workflow-outcome` LookType/LookupValue values and API endpoint `POST /api/workflow-runs/{id}/action` for draft/submit workflow actions with specialized field payload validation.
- Added Playwright coverage for workflow detail action controls, required specialized fields, permission-blocked submit behavior, reauthentication-required submit behavior, and API workflow action field validation/audit.
- Added persisted `WorkflowFieldEdit` history in Angular and API with `GET /api/workflow-field-edits`, action-time field edit capture, and compact field edit history display on workflow detail pages.
- Added Playwright coverage for API and UI workflow field edit history.
- Changed Angular development/runtime port to `4309` and .NET API port to `50009` across Playwright, launch settings, tests, and documentation.
- Began ERP-scale Angular feature decomposition by moving workflow detail header, steps, artifacts, gates, resilience, history, and specialized fields into dedicated `UI/src/app/features/workflows` components.
- Added `UI/src/app/features/shell` components for the application topbar and side navigation, removing low-level shell controls from the root template.
- Added `UI/src/app/features/screens/screen-workspace.service.ts` to own screen record selection, primary actions, guided fields, and guided actions outside the root component.
- Split the remaining shared UI components into feature-owned standalone components under shell, work-queue, records, screens, drafts, workflows, and resilience folders; removed the old shared `ui-components.ts` dependency.
- Added governed `ScreenOperationalSpec` metadata for 22 major route families covering 161 documented page families, 88 component families, route family, permission, mobile mode, UI pass, UX pass, ease pass, validation pass, security pass, recovery pass, and seeded volume target.
- Added `cp-screen-acceptance-panel` with decomposed pages, component-family, passes, and controls subcomponents so every route visibly carries screen acceptance metadata.
- Added `npm run screen-spec:validate` to enforce route/spec parity, 100+ page-family coverage, 60+ component-family coverage, and required six-pass coverage.
- Added API screen-governance endpoints `/api/screen-specs` and `/api/screen-specs/{screenId}` with matching count and pass coverage.
- Added Playwright coverage for rendered screen acceptance contracts and API screen-spec parity.
- Added an API `npm start` runner so the API can be launched consistently on port `50009`.
- Promoted Planning/Assessments, Service Catalog, Workforce/Credentials, Notifications/Communications, and Compliance/Quality from acceptance metadata into first-class route families with permissions, seed rows, guided fields/actions, API screen specs, and Playwright coverage.
- Added `cp-specialized-operations-panel` with route-specific control boards for Plans, Services, Workforce, Notifications, and Compliance, including operational lanes, seeded lane counts, validation gates, security controls, and next actions.
- Added Playwright coverage for the specialized ERP control boards across desktop, wide desktop, and mobile.
- Added governed `cp-page-family-navigator` and `cp-page-family-row` components so every documented page family is visible as compact operational rows with route family, permission, mobile mode, status, validation, security, and action handling.
- Added API endpoint `/api/screen-pages` to expose flattened governed page-family records for all documented sub-screens, with optional `screenId` filtering.
- Added Playwright coverage for rendered page-family navigation and API page-family parity across desktop, wide desktop, and mobile.
- Added the documented design-system wrapper layer under `UI/src/app/ui` with compact standalone components for filter toolbar, mobile and responsive record lists, split workspace, record header, status badge, alert banner, work-item list, exception card, form grid, field shell, draft status, sticky action bar, empty/error/loading states, offline indicator, timeline, activity feed, secure thread, context selector, command palette, confirm action, AI draft review, voice command confirmation, and responsive shell.
- Added routed `/component-gallery` implementation that composes the required `cp-*` wrappers with realistic care-operations data instead of static samples.
- Added architecture validation markers and Playwright coverage for the design-system gallery across desktop, wide desktop, and mobile.
- Added functional template-first configuration setup on the Configuration screen with template selection, guided questions, capability packs, role/device preview, validation findings, publish controls, effective configuration inspector, audit event creation, and My Work follow-up.
- Added `TemplateSetupState` domain model, seeded Sunrise adult-day setup data, Angular service actions for answer/pack changes, validation, and publish, plus API endpoints `GET /api/template-setups`, `POST /api/template-setups/{id}/validate`, and `POST /api/template-setups/{id}/publish`.
- Added Playwright coverage for template-first setup in the UI and API, including permission-denied publish behavior and idempotent authorized publish.
- Added demo-admin failure simulation toolbar with all documented toggles: offline, slow network, save failure, conflict on next save, Backblaze unavailable, document malware rejection, AI unavailable, AI slow, push delivery failure, SMS delivery failure, partner API unavailable, EVV aggregator rejection, and overnight analytics stale.
- Added `FailureSimulationState`, `cp-failure-simulation-panel`, active degraded-state summaries in the resilience panel, and API endpoint `GET /api/failure-simulations`.
- Added Playwright coverage for failure simulation UI behavior and API catalog parity.
- Added operational Analytics morning brief generation with deterministic facts, statistical signals, human-disposition AI recommendations, draft work-item creation, incorrect/dismiss actions, audit events, and stale overnight analytics simulation handling.
- Added `MorningBrief` domain model, `cp-morning-brief-panel`, and API endpoints `GET /api/morning-briefs`, `POST /api/morning-briefs/{id}/generate`, `POST /api/morning-briefs/{id}/recommendations/{recommendationId}/accept`, and `POST /api/morning-briefs/{id}/recommendations/{recommendationId}/mark-incorrect`.
- Added Playwright coverage for morning brief UI generation/recommendation disposition and API mutation/audit behavior across desktop, wide desktop, and mobile projects.
- Added typed secure communication threads for the Notifications screen with recipient authority, preference policy, minimum-necessary privacy preview, delivery fallback, disclosure audit, thread messages, and audit-visible send/preview actions.
- Added `SecureCommunicationThread` domain model, `cp-secure-communications-panel`, and API endpoints `GET /api/secure-threads`, `POST /api/secure-threads/{id}/preview`, and `POST /api/secure-threads/{id}/send`.
- Added Playwright coverage for secure communication UI preview/send/disclosure audit and API permission, validation, fallback delivery, and audit behavior.
- Added typed partner service requests for the Partners screen with transaction-specific partner scope, pharmacy/transport/equipment assignments, SLA state, partner integration retry behavior, invoice reconciliation, validation findings, status history, and audit-visible accept/clarify/reconcile actions.
- Added `PartnerServiceRequest` domain model, `cp-partner-requests-panel`, and API endpoints `GET /api/partner-requests`, `POST /api/partner-requests/{id}/accept`, `POST /api/partner-requests/{id}/clarify`, and `POST /api/partner-requests/{id}/reconcile`.
- Added Playwright coverage for partner request UI actions and API permission, retry, clarification, invoice exception, and audit behavior.
- Added typed family portal state for the Family screen with dependent switching, relationship/authority boundaries, schedule/transport/pickup/billing/message summaries, signature queue, approved privacy-safe care updates, sharing requests, and feedback/complaint review flow.
- Added `FamilyPortalState` domain model, `cp-family-portal-panel`, and API endpoints `GET /api/family-portals`, `POST /api/family-portals/{id}/dependents/{participantId}/select`, `POST /api/family-portals/{id}/signatures/{signatureId}/sign`, `POST /api/family-portals/{id}/feedback/{feedbackId}/submit`, and `POST /api/family-portals/{id}/sharing/{sharingId}/request`.
- Added Playwright coverage for family portal UI and API authority enforcement, dependent data isolation, signature/version gating, feedback review/escalation, sharing review, and offline/storage pending upload behavior.
- Added generated governed Angular component library under `UI/src/app/features/page-families` with one standalone component for every documented page family and every documented component family from the screen specs.
- Added `npm run generate:requirements` and strengthened `npm run architecture:validate` so the app fails validation unless it keeps ERP-scale decomposition with 300+ Angular components, 300+ `cp-*` selectors, and 240+ generated governed page/component files.
- Added typed Admin access management for the Admin screen with effective access preview, role bundles, toxic-combination checks, self-elevation blocking, MFA/session visibility, session revoke, audit events, and API parity.
- Added `AdminAccessProfile` domain model, `cp-admin-access-panel`, and API endpoints `GET /api/admin/users`, `POST /api/admin/users/{id}/preview`, `POST /api/admin/users/{id}/sessions/{sessionId}/revoke`, and `POST /api/admin/users/{id}/role-change`.
- Added Playwright coverage for Admin UI and API permission denial, effective access preview, session revoke, role-change request, and self-elevation blocking.
- Current Angular application inventory is 330 files under `UI/src/app`, 312 Angular components, and 310 `cp-*` component selectors.
- Updated user-visible wording away from prototype/mock framing toward application/service/session language.
- Removed the generated OpenAPI package reference because restore reported a known high-severity advisory and the current endpoints do not require it.

## Screen Coverage

Implemented as functional compact screen destinations in the Angular shell:

- My Work
- Company
- Participants
- Intake
- Daily Operations
- Scheduling
- Transportation
- Medication
- Incidents
- CAPA
- Billing
- Documents
- Partners
- Family
- Analytics
- Plans and Assessments
- Service Catalog
- Workforce and Credentials
- Notifications and Communications
- Compliance and Quality
- Configuration
- Administration

Each screen uses shared generated data, compact rows, detail drawer, search, context selection, direct primary action, validation/security language, and mobile recomposition.

## Deviations

- Angular 22+ could not be scaffolded because the installed Node runtime is `v24.0.0`; Angular CLI 22 requires Node `v24.15.0` or newer, `v22.22.3` or newer, or Node 26+. Angular 20 was used so the project builds in this environment.
- The full documentation contract describes a very large multi-work-package product. The current application foundation is still being expanded into a fully decomposed ERP implementation.
- Broad Angular component test suites are still being expanded; current unit coverage focuses on access and draft services while Playwright covers the routed UI and API behavior.
- `npm audit --omit=dev` reports zero runtime vulnerabilities. `npm audit` reports three moderate advisories in the Angular CLI dev dependency chain; npm's suggested fix requires a breaking CLI upgrade from the current Angular 20 toolchain.

## Validation Commands

- UI build: `npm run build` from `UI`
- UI seed validation: `npm run seed:validate` from `UI`
- UI screen-spec validation: `npm run screen-spec:validate` from `UI`
- UI architecture validation: `npm run architecture:validate` from `UI`
- UI/API e2e: `npm run e2e` from `UI`
- UI unit tests: `npm run test:ci` from `UI`
- API build: `dotnet build` from `API`

## Latest Verification

- `npm run build` passed.
- `npm run seed:validate` passed.
- `npm run lint` passed.
- `npm run architecture:validate` passed.
- `npm run screen-spec:validate` passed: 22 governed routes, 161 page families, 88 component families, six-pass coverage.
- `npm run test:ci` passed: 9 unit tests.
- Targeted Playwright template-first setup UI test passed: 3 passed.
- Targeted Playwright template-first setup API test passed: 3 passed.
- Targeted Playwright failure simulation UI test passed: 3 passed.
- Targeted Playwright failure simulation API test passed: 3 passed.
- Targeted Playwright design-system gallery test passed: 3 passed.
- Targeted Playwright page-family navigator test passed: 3 passed.
- Targeted Playwright API screen-pages test passed: 3 passed.
- Targeted Playwright morning brief UI test passed: 3 passed.
- Targeted Playwright morning brief API test passed: 3 passed.
- Targeted Playwright secure communications UI test passed: 3 passed.
- Targeted Playwright secure communications API test passed: 3 passed.
- Targeted Playwright partner request UI test passed: 3 passed.
- Targeted Playwright partner request API test passed: 3 passed.
- Full `npm run e2e` passed: 152 passed, 4 viewport-targeted tests skipped.
- `npm audit --omit=dev` passed with zero runtime vulnerabilities.
- `npm audit` reported three moderate dev-tooling advisories in the Angular CLI dependency chain.
- `dotnet build` passed.
- Latest verification is on Angular port `4309` and API port `50009`.
- Live server check passed with HTTP 200 from `http://127.0.0.1:4309/` and `http://127.0.0.1:50009/api/screen-specs`.

## Next Work

- Continue ERP-scale Angular decomposition across every screen family and add richer server-side transition rules for each specialized workflow family.
