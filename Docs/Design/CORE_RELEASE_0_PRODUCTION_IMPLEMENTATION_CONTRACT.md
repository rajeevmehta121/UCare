# Unified Care Operations Platform
## Release 0 — Production Platform Core and Elegant ERP UI Framework

**Document type:** Autonomous implementation contract for an AI coding agent, optimized for Codex  
**Version:** 1.0  
**Scope:** Shared production platform core only  
**Implementation mode:** Incremental and non-destructive integration into the existing repository  
**Primary frontend:** Existing Angular application  
**Primary backend:** Existing backend if present; otherwise ASP.NET Core modular monolith added alongside the existing frontend  
**Document storage:** Backblaze B2 through a replaceable object-storage abstraction  

---

# 0. How to Use This Document

This document is intended to be placed in the root of the existing source-code repository as:

```text
CORE_RELEASE_0_PRODUCTION_IMPLEMENTATION_CONTRACT.md
```

The coding agent must treat it as the controlling specification for Release 0. It must not attempt to implement the later care-domain modules during this release.

Before execution, the repository should also contain:

```text
AGENTS.md
PLANS.md
implementation/CORE_IMPLEMENTATION_STATE.md
implementation/CORE_ACCEPTANCE_MATRIX.csv
implementation/DECISIONS.md
implementation/DEVIATIONS.md
implementation/EXISTING_CODE_INVENTORY.md
implementation/DEPRECATION_LEDGER.md
```

The coding agent must implement Release 0 through sequential, independently verifiable milestones while remaining in one continuous autonomous task where the environment permits it.

The agent must not stop after creating a plan or scaffolding. It must implement, run, inspect, test, repair, and document the complete core.

---

# 1. Purpose

Release 0 creates the production-quality shared platform foundation on which every later module will depend.

After Release 0, the system shall provide:

- A polished, compact, professional ERP application shell
- Responsive desktop, tablet, and mobile compositions
- Tenant/company and facility context
- Organizations as facility legal-owner associations
- Authentication and session management
- One account with multiple simultaneous scoped roles
- Effective permissions and separation of duties
- A consolidated `My Work` operating surface
- Universal draft, autosave, versioning, provenance, and amendment behavior
- Workflow, task, approval, deadline, and escalation runtime
- Typed rules and validation runtime
- Template-first customization and compiled effective configuration
- Severity-based notifications and reminders
- Secure contextual communication
- Backblaze B2 document management
- Immutable audit and record-integrity services
- Global search and command navigation
- Mobile/offline foundations and delta synchronization
- Durable background jobs, outbox, retry, and integration infrastructure
- Core administration, diagnostics, observability, deployment, backup, and restore

Release 0 does **not** implement complete care-domain workflows such as ABA clinical programs, adult-day attendance, medication administration, transportation dispatch, claims, authorizations, incidents, or CAPA.

A small neutral `DemoCase` acceptance fixture shall prove that the shared core services work together end to end. `DemoCase` is not a production care-domain entity and must remain isolated from later domain models.

---

# 2. Non-Negotiable Existing-Code Preservation Protocol

The coding agent must improve and extend the existing repository. It must not erase, reinitialize, or broadly replace existing code.

## 2.1 Mandatory baseline protection

Before changing code, the agent shall:

1. Inspect the repository root and all application projects.
2. Run `git status --short` and preserve any pre-existing uncommitted user work.
3. Refuse to overwrite uncommitted user changes.
4. Create a backup branch or tag from the current commit, such as:

```bash
git branch backup/pre-core-release-0
git tag pre-core-release-0
```

5. Create the implementation branch:

```bash
git switch -c core/release-0
```

6. Run the existing build, lint, tests, and application startup commands before making changes.
7. Record all baseline failures separately from failures introduced by Release 0.
8. Capture baseline screenshots of all currently reachable routes at agreed viewports.
9. Record the current route inventory, components, services, models, packages, tests, and configuration files.
10. Populate `implementation/EXISTING_CODE_INVENTORY.md`.

If Git is unavailable, the agent shall create a dated full backup copy outside the working directory before editing.

## 2.2 Prohibited destructive actions

The agent shall not perform any of the following unless the user explicitly approves a written deletion proposal:

- Run `ng new` inside or over the existing Angular workspace
- Delete or recreate the repository
- Delete the `src`, `app`, `projects`, `server`, `api`, `tests`, or equivalent primary directories
- Replace `package.json`, `angular.json`, `tsconfig*.json`, solution files, project files, environment files, or CI files wholesale
- Remove existing routes because they are incomplete
- Delete existing components, models, services, seed data, tests, assets, or styles merely because the agent prefers another architecture
- Perform mass renames without compatibility adapters
- Reformat the entire repository as a side effect
- Replace a working library without a documented functional reason
- Drop or reset a database
- Delete existing migrations
- Erase browser-local data without a local-storage migration
- Remove public APIs, selectors, input/output contracts, or route URLs without compatibility handling
- Force-push or rewrite repository history
- Commit secrets

## 2.3 Existing-code classification

Every existing meaningful file touched by Release 0 shall be classified as one of:

| Classification | Meaning |
|---|---|
| `PRESERVE` | Keep behavior and public contract unchanged |
| `EXTEND` | Add functionality without breaking existing use |
| `ADAPT` | Wrap with an adapter or facade to fit the new core |
| `REFACTOR-IN-PLACE` | Improve internals while preserving external behavior |
| `DEPRECATE` | Keep temporarily with a documented replacement path |
| `REMOVE-PENDING-APPROVAL` | Removal requires explicit human approval |

The classification and reason shall be recorded in `EXISTING_CODE_INVENTORY.md` or `DEPRECATION_LEDGER.md`.

## 2.4 Strangler-style integration

Where the existing code is raw, incomplete, or inconsistent, the preferred approach is:

```text
Existing feature
→ compatibility facade
→ new core implementation behind facade
→ parity validation
→ feature-flagged switch
→ deprecation period
→ approved removal later
```

Do not destroy weak existing code before the replacement is demonstrably working.

## 2.5 Route and URL preservation

- Preserve every currently documented or functioning route.
- If a route must move, add a tested redirect.
- Preserve query parameters and deep-link behavior where possible.
- Do not redirect multiple unfinished routes to one unrelated dashboard.
- Record route migrations in `DEPRECATION_LEDGER.md`.

## 2.6 Package and configuration preservation

When package or configuration changes are necessary:

- Modify the smallest relevant section.
- Preserve existing scripts unless demonstrably obsolete.
- Do not remove dependencies until their usage has been proven absent.
- Add dependency changes in focused commits.
- Record upgrades and compatibility impact in `DECISIONS.md`.
- Do not upgrade Angular, TypeScript, .NET, the database provider, or the component library merely because a newer version exists.

## 2.7 Database safety

If a real backend/database already exists:

- Use additive migrations.
- Never edit an already-applied production migration.
- Never drop tables or columns during Release 0 without approval.
- Use expand-and-contract migrations for contract changes.
- Backfill new required values safely before enforcing non-null constraints.
- Preserve identifiers and historical ownership data.
- Validate rollback or recovery procedures.

## 2.8 User work and seeded data

- Preserve existing user-entered data and seed scenarios.
- Add data migrations when field shapes change.
- Keep legacy seed IDs stable where tests or URLs use them.
- Add new seed data without silently changing the meaning of existing records.

## 2.9 Deletion approval rule

Any proposed deletion must be documented before execution with:

- File/entity/route to remove
- Why removal is necessary
- Replacement implementation
- Compatibility impact
- Data migration
- Tests proving parity
- Rollback method

Without approval, keep the old item deprecated but functional or isolated.

---

# 3. Source of Truth and Conflict Resolution

Use the following precedence:

1. This Release 0 contract for core scope, preservation, architecture, and acceptance
2. The current functional-requirements document
3. The screen/navigation/validation document
4. The strict compact/mobile UI document
5. The Angular framework/UI architecture document
6. The prototype implementation document
7. The multi-role/access document where access is more specific
8. Existing working behavior where requirements are silent

When a true contradiction remains:

1. Preserve existing data and working behavior.
2. Prefer the safer and more secure interpretation.
3. Prefer the more accessible behavior.
4. Prefer the interpretation that reduces unnecessary clicks and data entry.
5. Record the decision in `implementation/DECISIONS.md`.
6. Do not stop for minor ambiguity.
7. Ask the user only when the choice materially changes architecture, security, or contractual behavior.

---

# 4. Release 0 Scope Boundary

## 4.1 Included

### Platform and application foundation

- Angular application integration
- Backend integration or creation
- Persistence and migrations
- API contracts
- Environment and secrets configuration
- Feature flags and entitlements
- Error handling and resilience
- Docker/local deployment
- CI verification

### Elegant ERP UI framework

- Design tokens
- Light theme and optional dark-ready token architecture
- Application shell
- Context selector
- Compact navigation
- Page archetypes
- Enterprise data grid
- Form framework
- Drawers, overlays, and bottom sheets
- Status and exception components
- Responsive/mobile compositions
- Accessibility foundations
- Visual-regression and density tests

### Company and facility core

Visible operating structure:

```text
Tenant / Company
→ Facilities
```

Supporting legal structure:

```text
Tenant / Company
→ Organizations
```

Each facility shall include:

- Owning organization
- Facility type
- Enabled programs/service lines
- Address or service area
- Time zone
- Operating hours
- Facility status
- Capacity metadata
- Configuration-template assignment

### Identity, access, and roles

- Application users
- Tenant memberships
- Authentication integration
- Sessions/devices
- Multiple role assignments
- Facility and program scopes
- Delegations
- Case grants framework
- Separation of duties
- Effective access explanation
- Break-glass framework

### Shared operational foundations

- My Work
- Tasks and approvals
- Drafts and autosave
- Workflow runtime
- Typed rules and validation
- Template-first customization
- Notifications
- Secure messages
- Documents
- Audit
- Search
- Offline/sync foundations
- Jobs and integration transactions
- Administration and observability

## 4.2 Explicitly excluded

Do not implement the following complete business modules during Release 0:

- Participant clinical record
- Referral/intake business process
- Program enrollment business process
- Care/treatment plans
- ABA programs, targets, trials, or clinical graphs
- Adult-day attendance, meals, or activities
- IDD residential shift operations
- Home-care visits or real EVV
- Medication administration
- Transportation dispatch and routing
- Authorizations and claims
- Incident investigations and CAPA
- Pharmacy order processing
- Advanced analytics and recommendations
- Real AI, RAG, or voice inference
- Full report designer
- Unrestricted workflow designer

Release 0 may include neutral extension points and acceptance fixtures for these future capabilities, but not incomplete menu pages or placeholders.

---

# 5. Technology Preservation and Selection Rules

## 5.1 Preserve existing technology first

The coding agent shall inspect and preserve the existing:

- Angular version
- Workspace structure
- State-management approach
- Component library
- Backend technology
- Database provider
- Authentication provider
- Testing framework
- CI/CD platform
- Container structure

Changes require a documented reason and must not be performed solely for preference.

## 5.2 Frontend

The frontend shall remain Angular and use:

- Standalone components where compatible with the existing application
- Strict TypeScript
- Signals for local and derived application state where compatible
- RxJS for true event streams and asynchronous composition
- Angular CDK primitives for overlays, portals, drag/drop, a11y, and virtualization
- Existing component library only through platform-owned wrappers for core UI
- Lazy-loaded workspace routes

If existing code uses NgModules or another stable pattern, migrate incrementally rather than rewriting everything.

## 5.3 Backend

If a backend already exists, extend it.

If no backend exists, add an ASP.NET Core modular monolith in a separate project/folder without disturbing the Angular app.

The backend shall own:

- Authorization enforcement
- Tenant/facility scope enforcement
- Persistence
- Drafts
- Workflows
- Notifications
- Documents
- Audit
- Jobs
- Search registration

Angular guards are usability controls, not the security boundary.

## 5.4 Database

- Preserve the existing database provider.
- Do not switch MySQL to PostgreSQL, or PostgreSQL to MySQL, during Release 0 unless explicitly approved.
- Keep provider-specific queries behind repositories/query services.
- Keep authoritative data relational.
- Use JSON only for controlled configuration, snapshots, and extension values.
- Avoid EAV-heavy core modeling.

## 5.5 Object storage

Use Backblaze B2 as the default document/object-storage provider through:

```text
IObjectStorage
└── BackblazeB2ObjectStorage
```

Do not call Backblaze directly from domain modules.

## 5.6 Redis and optional infrastructure

If Redis already exists, use it for cache, distributed coordination, and real-time scale-out.

If it does not exist, design abstractions so the core remains correct without it. Do not make Redis authoritative.

Do not add RabbitMQ or Kubernetes solely because they are architecturally fashionable. A durable database-backed outbox/job queue is acceptable for the initial core.

---

# 6. Target Architectural Shape

Use a modular monolith unless the existing application already has a stable service architecture.

```text
Platform Core
├── Identity
├── Tenancy
├── OrganizationsAndFacilities
├── AccessControl
├── WorkManagement
├── Drafts
├── Workflow
├── Rules
├── ConfigurationTemplates
├── Notifications
├── SecureCommunication
├── Documents
├── Audit
├── Search
├── OfflineSync
├── Integrations
├── Jobs
└── Administration
```

Each module shall own:

- Domain models
- Application services
- Persistence mappings
- API endpoints
- Authorization policies
- Events
- Tests

Modules shall not query each other’s internal tables directly. Shared read models and explicit service contracts are permitted.

## 6.1 Suggested repository integration

Adapt to the existing structure. Do not force this tree if equivalent boundaries already exist.

```text
/src or /client
  /app
    /platform
    /design-system
    /shells
    /workspaces
    /features
    /shared

/server or /api
  /PlatformCore.Api
  /PlatformCore.Application
  /PlatformCore.Domain
  /PlatformCore.Infrastructure
  /Modules

/tests
  /unit
  /integration
  /e2e
  /visual
  /performance

/implementation
  CORE_IMPLEMENTATION_STATE.md
  CORE_ACCEPTANCE_MATRIX.csv
  EXISTING_CODE_INVENTORY.md
  DECISIONS.md
  DEVIATIONS.md
  DEPRECATION_LEDGER.md
```

---

# 7. Company, Organization, Facility, and Program Context

## 7.1 Visible hierarchy

Normal users shall experience:

```text
Tenant / Company
→ Facility
```

Organizations shall not be forced into normal navigation.

## 7.2 Supporting entities

### Tenant / Company

Principal subscription, configuration, and ordinary security boundary.

### Organization

Legal operating entity associated to facilities for:

- Tax and legal identity
- Provider identifiers
- Payer contracts
- Licenses
- Insurance
- Billing and remittance responsibility
- Accounting mappings

### Facility

Physical or operational location, including:

- Clinic
- Adult-day center
- Group home
- Office
- Transportation depot
- Home/community service area
- Virtual service location

### Facility program/service line

A facility may enable several programs. In normal UI, these appear as facility workspaces, not another mandatory navigation hierarchy.

## 7.3 Context contract

```ts
export interface ApplicationContext {
  tenantId: string;
  facilityId?: string;
  programCode?: string;
  workspaceId: string;
  timezone: string;
  organizationId?: string;
}
```

The selected context shall persist across refresh and compatible navigation.

Users with access to one facility shall not see unnecessary selectors.

## 7.4 Historical responsibility

Finalized transactional records in future modules must preserve:

- Responsible organization
- Facility
- Program/service line
- Effective configuration version
- Billing/provider responsibility

Historical records must not change when a facility later changes organization or configuration.

---

# 8. Core Domain and Scope Model

Do not use one scope interface that incorrectly requires organization/facility identifiers for parent entities.

```ts
export interface EntityBase {
  id: string;
  createdAt: string;
  createdBy: string;
  updatedAt: string;
  updatedBy: string;
  rowVersion: string;
}

export interface TenantScopedEntity extends EntityBase {
  tenantId: string;
}

export interface OrganizationScopedEntity extends TenantScopedEntity {
  organizationId: string;
}

export interface FacilityScopedEntity extends TenantScopedEntity {
  facilityId: string;
  organizationId?: string;
  programCode?: string;
}
```

Examples:

- Tenant extends `EntityBase`
- Organization extends `TenantScopedEntity`
- Facility extends `TenantScopedEntity`
- UserRoleAssignment extends `TenantScopedEntity` with optional facility/program scope
- WorkItem extends `TenantScopedEntity` with context fields

---

# 9. Elegant ERP UI Vision

The UI must feel calm, deliberate, modern, and professional without becoming a spacious marketing dashboard.

Use FormuLabz only as a conceptual reference for:

- One connected operating flow
- Role-based work in a shared source of truth
- Calm and clear navigation
- Contextual actions embedded in work
- Subtle, professional visual hierarchy

Do not clone protected visual designs or manufacturing terminology.

## 9.1 Visual personality

The UI shall communicate:

- Trust
- Operational control
- Quiet confidence
- Speed
- Precision
- Low cognitive friction
- Mature enterprise quality

It shall avoid:

- Oversized cards
- Cartoon illustrations
- Heavy gradients
- Glassmorphism
- Excessive shadows
- Excessive rounded corners
- Giant headings
- Sparse records
- Random color usage

## 9.2 Core UI principles

1. Information density without visual crowding
2. One obvious primary action
3. Exceptions more visible than normal state
4. Lists retain context while details open beside them
5. Common actions occur in place
6. Role and facility context remain visible but compact
7. Color communicates meaning, not decoration
8. Mobile pages are recomposed, not squeezed
9. Accessibility is never traded for density
10. Every visual token is centrally controlled

---

# 10. Design Tokens

Feature code may not introduce arbitrary colors, type sizes, spacing, radii, shadows, or control heights.

## 10.1 Typography

```scss
:root {
  --uc-font-ui: Inter, "Segoe UI", Roboto, Arial, sans-serif;
  --uc-font-mono: "SFMono-Regular", Consolas, "Liberation Mono", monospace;

  --uc-font-2xs: 0.6875rem; // 11px
  --uc-font-xs: 0.75rem;    // 12px
  --uc-font-sm: 0.8125rem;  // 13px
  --uc-font-md: 0.875rem;   // 14px
  --uc-font-lg: 1rem;       // 16px
  --uc-font-xl: 1.125rem;   // 18px
  --uc-font-2xl: 1.375rem;  // 22px
  --uc-font-3xl: 1.625rem;  // 26px exceptional only

  --uc-line-tight: 1.2;
  --uc-line-normal: 1.4;
  --uc-line-relaxed: 1.55;

  --uc-weight-regular: 400;
  --uc-weight-medium: 500;
  --uc-weight-semibold: 600;
  --uc-weight-bold: 700;
}
```

Rules:

- Desktop employee body: 13–14 px
- Table text: 12.5–13.5 px equivalent
- Page title: 20–24 px
- Section title: 15–18 px
- Authenticated page title: never above 28 px without explicit approval
- Safety-critical text: at least 14 px
- Use tabular numbers for KPIs, dates, times, and balances

## 10.2 Spacing

```scss
:root {
  --uc-space-0: 0;
  --uc-space-1: 4px;
  --uc-space-2: 8px;
  --uc-space-3: 12px;
  --uc-space-4: 16px;
  --uc-space-5: 20px;
  --uc-space-6: 24px;
  --uc-space-8: 32px;
}
```

Rules:

- Desktop page padding: 16–24 px
- Tablet page padding: 12–16 px
- Phone page padding: 10–14 px
- Compact panel padding: 10–12 px
- Form row gap: 8–12 px
- Major section gap: 16–20 px
- Internal padding above 24 px requires explicit justification

## 10.3 Radius and elevation

```scss
:root {
  --uc-radius-xs: 2px;
  --uc-radius-sm: 4px;
  --uc-radius-md: 6px;
  --uc-radius-lg: 8px;
  --uc-radius-pill: 999px;

  --uc-shadow-overlay: 0 8px 24px rgb(15 23 42 / 0.16);
  --uc-shadow-menu: 0 4px 12px rgb(15 23 42 / 0.12);
}
```

Rules:

- Panels, buttons, and inputs default to 4–6 px radius
- Core surfaces use borders/backgrounds before shadows
- Only overlays, menus, and drawers use noticeable shadows
- Avoid nested shadows

## 10.4 Control and row height

```scss
:root {
  --uc-control-dense: 28px;
  --uc-control-compact: 32px;
  --uc-control-standard: 36px;
  --uc-control-touch: 44px;

  --uc-table-header-dense: 30px;
  --uc-table-header-compact: 34px;
  --uc-table-row-dense: 28px;
  --uc-table-row-compact: 34px;
  --uc-table-row-comfortable: 42px;
}
```

Rules:

- Employee desktop default: compact
- Dense grids/toolbars: 28–32 px
- Phone/touch hit target: at least 44 px
- Two-line rows: 40–46 px only when meaningful secondary context exists

## 10.5 Color system

```scss
:root {
  --uc-bg-app: #f4f6f8;
  --uc-bg-surface: #ffffff;
  --uc-bg-subtle: #f8fafc;
  --uc-bg-selected: #edf4fb;

  --uc-border: #d7dee7;
  --uc-border-strong: #bcc7d5;

  --uc-text: #172033;
  --uc-text-secondary: #526174;
  --uc-text-muted: #718096;

  --uc-accent: #315f8f;
  --uc-accent-hover: #274f78;
  --uc-accent-soft: #e8f0f8;

  --uc-info: #2563a6;
  --uc-success: #2f7657;
  --uc-warning: #9a6516;
  --uc-danger: #b13a35;
  --uc-critical: #7f1d1d;

  --uc-focus: #2563eb;
}
```

All color combinations must pass applicable contrast requirements. Do not rely on color alone.

## 10.6 Density modes

Support:

- `comfortable`
- `compact`
- `dense`

Defaults:

- Desktop operational users: compact
- Billing/scheduling power users: optional dense
- Family/mobile/safety-critical workflows: comfortable or task-specific

Density changes spacing and row/control height, not permission or information visibility.

---

# 11. Approved Page Archetypes

Every page must use an approved archetype.

## 11.1 My Work

Purpose: consolidate urgent work, tasks, drafts, approvals, and exceptions across roles.

Composition:

- Compact page header
- Context/filter bar
- Severity summary strip
- Grouped work-item list
- Detail drawer
- Quick actions
- Optional recommendations area

## 11.2 Operational List

Purpose: manage high-volume records.

Composition:

- Page header
- Optional summary strip
- One-row filter toolbar
- Dense grid
- Detail drawer or split panel
- Saved views
- Bulk actions

## 11.3 Daily Command Center

Purpose: operate a live day/shift.

Composition:

- Date/context bar
- Compact metrics
- Primary operating board
- Exception panel
- Contextual quick actions

## 11.4 Record Workspace

Purpose: view and manage one record without fragmented pages.

Composition:

- Compact identity/status header
- Important alerts
- Five to seven primary tabs maximum
- Main content
- Optional right context panel
- Activity/audit timeline loaded on demand

## 11.5 Data Entry Workspace

Purpose: complete a meaningful form or workflow stage.

Composition:

- Progress/context header
- Form sections
- Progressive disclosure
- Inline validation
- Sticky save/submit actions
- Draft state

## 11.6 Configuration Editor

Purpose: edit templates and controlled settings.

Composition:

- Left category tree
- Central editor
- Right preview/explanation panel
- Source/inheritance inspector
- Sticky validate/publish controls

## 11.7 Analytical Workspace

Purpose: answer a defined operational question.

Composition:

- Compact filters
- Headline metrics
- One primary visualization where useful
- Detailed evidence table
- Last refresh and completeness

## 11.8 Mobile Task Workspace

Purpose: complete one role-specific operational task quickly.

Composition:

- Minimal header
- Current context
- Essential record information
- Primary action always reachable
- Bottom action bar or task-specific controls
- Offline/sync indicator

No new page archetype may be introduced without recording the reason in `DECISIONS.md`.

---

# 12. Application Shell and Navigation

## 12.1 Desktop shell

```text
┌─────────────────────────────────────────────────────────────────────┐
│ Product | Facility / Program | Search | + Create | Alerts | User   │
├───────────────┬─────────────────────────────────────────────────────┤
│ Contextual    │ Page header / summary / operational content        │
│ navigation    │                                                     │
│               │                                                     │
└───────────────┴─────────────────────────────────────────────────────┘
```

Top bar:

- 44–52 px
- No oversized logo block
- Facility/program selector compact
- Global search expands on demand
- Quick-create contains only allowed actions
- Notification badge is meaningful, not decorative

Left navigation:

- 200–232 px expanded
- 48–56 px collapsed
- Contextual to active workspace
- No user profile card
- No unrelated future modules
- Remembers collapse state
- Fully collapsible on operational pages

## 12.2 Mobile shell

- Compact top bar
- Back/context actions
- Bottom or drawer navigation with no more than five primary destinations
- More menu for secondary destinations
- No desktop sidebar squeezed into the viewport
- Context selector opens as a searchable bottom sheet

## 12.3 Workspace navigation

Core workspaces:

- My Work
- Administration
- Configuration
- Communication
- Documents
- System Health

Later modules register additional workspaces through a workspace registry.

## 12.4 Context preservation

Preserve:

- Facility/program context
- Filters
- Sort
- Selected row
- Scroll position
- Active tab
- Density
- Drawer state where appropriate

Do not return users to a blank dashboard after routine navigation.

---

# 13. Core Design-System Components

Create platform-owned wrappers. Feature code must not directly use third-party components when an approved wrapper exists.

Required components:

```text
uc-app-shell
uc-top-bar
uc-context-selector
uc-side-nav
uc-page-header
uc-summary-strip
uc-filter-bar
uc-data-grid
uc-mobile-record-list
uc-record-drawer
uc-split-view
uc-form-grid
uc-field
uc-validation-summary
uc-sticky-actions
uc-status-badge
uc-severity-indicator
uc-work-item-list
uc-work-item-card
uc-save-state
uc-offline-indicator
uc-notification-center
uc-command-palette
uc-audit-timeline
uc-empty-state
uc-error-state
uc-loading-state
uc-confirm-action
uc-permission-explanation
uc-config-source-inspector
```

## 13.1 Data grid contract

The core grid shall support:

- Server-side paging/filtering/sorting
- Cursor pagination where appropriate
- Column resize/reorder/visibility
- Frozen columns
- Saved views
- Bulk selection
- Inline and drawer actions
- Keyboard navigation
- Virtualization
- Density modes
- Accessible headers and row semantics
- Loading/empty/error states
- Mobile record template
- Stable selection and scroll on updates

Routine desktop grids must show at least 15 rows at 1920×1080.

## 13.2 Form framework

- Reactive typed forms
- Two-column desktop default
- Three-column short-field groups
- Single-column mobile composition
- Schema-driven standard forms where approved
- Progressive disclosure
- Draft-friendly validation
- Cross-field validation
- Sticky action bar
- Save-state indicator
- Error summary only after review/submit
- Preserve values when conditional sections hide

## 13.3 Drawers and overlays

- Use right drawer for quick detail and small/medium edits
- Use full page for complex workflows
- Use modal only for short confirmation or small atomic action
- Use bottom sheet on mobile
- Never nest modal dialogs

---

# 14. Responsive and Mobile Requirements

## 14.1 Breakpoints

Use logical layout breakpoints aligned with the existing design system. At minimum validate:

- 390×844 phone
- 768×1024 tablet
- 1366×768 laptop
- 1920×1080 desktop

## 14.2 Phone rules

- Primary action visible without opening navigation on task screens
- No routine horizontal scrolling
- Five or more meaningful list records visible where content permits
- Large enough touch targets
- Minimal typing
- Camera/file/voice affordances may be represented by platform abstractions
- Bottom sheets and full-screen forms preferred over small modals

## 14.3 Tablet rules

- Support split list/detail where useful
- Support facility operation at shared workstations
- Preserve touch target safety
- Do not merely stretch the phone layout

## 14.4 Desktop rules

- Use available width
- Do not constrain ERP pages to marketing-site maximum widths
- Use split views, comparisons, and dense tables
- Avoid empty horizontal space caused by oversized cards

## 14.5 Offline status

Always distinguish:

- Online
- Saved locally
- Pending sync
- Syncing
- Synced
- Conflict
- Rejected by server

Never imply server persistence when only local persistence exists.

---

# 15. Accessibility

Release 0 shall target WCAG 2.2 AA.

Required:

- Keyboard navigation
- Visible focus
- Logical tab order
- Screen-reader labels
- Semantic headings
- Accessible tables
- Color-independent statuses
- Sufficient contrast
- Text zoom/reflow
- Reduced motion
- Accessible error messages
- Touch targets
- Accessible charts where introduced
- Comfortable density option

Automated accessibility checks do not replace manual keyboard and screen-reader spot testing.

---

# 16. Identity, Authentication, Session, and Device Core

## 16.1 Application user

An application user is one identity. A user may have multiple tenant memberships and multiple scoped roles.

## 16.2 Tenant membership

```ts
export interface TenantMembership {
  id: string;
  userId: string;
  tenantId: string;
  accountType: 'internal' | 'participant' | 'family' | 'partner';
  status: 'invited' | 'active' | 'suspended' | 'expired' | 'revoked';
  defaultFacilityId?: string;
  effectiveFrom: string;
  effectiveTo?: string;
}
```

## 16.3 Authentication requirements

Integrate with the existing identity solution. If none exists, implement a standards-based solution supporting:

- Secure login
- Logout
- Password reset or external identity-provider flow
- MFA readiness
- Token/session renewal
- Session revocation
- Suspended-account enforcement
- Invitation and activation
- Account recovery
- Rate limiting
- Audit

## 16.4 Device and session management

Users shall see active sessions/devices and revoke them.

Store:

- Device/session ID
- Device display information
- Last activity
- Approximate location where lawful and available
- Creation time
- Expiration
- Revocation

Do not store unnecessary fingerprinting data.

---

# 17. Multiple Roles and Effective Access

## 17.1 Role assignment

```ts
export interface UserRoleAssignment {
  id: string;
  tenantId: string;
  userId: string;
  roleId: string;
  organizationId?: string;
  facilityId?: string;
  programCode?: string;
  effectiveFrom: string;
  effectiveTo?: string;
  assignmentSource: 'direct' | 'template' | 'delegation' | 'case-grant';
}
```

## 17.2 Effective access inputs

Calculate access from:

- Tenant membership
- Active roles
- Organization/facility/program scope
- Delegation
- Case-specific grants
- Sensitive-data restrictions
- Separation-of-duty constraints
- User status
- Effective dates

## 17.3 Permission composition

Role permissions normally combine within their valid scopes.

Do not require the user to log out or impersonate a role.

## 17.4 Separation of duties

Core must support policies such as:

- Creator cannot approve own item
- Submitter cannot finalize own high-risk correction
- Access administrator cannot approve own elevated access
- Document uploader cannot release quarantined content where independent review is configured

## 17.5 Permission explanation

When an action is unavailable, explain why:

```text
You can view this item, but approval requires the Core Approver role
and cannot be completed by the original submitter.
```

Do not expose raw policy expressions.

## 17.6 Access performance

Compile and cache an effective access profile by user/context. Invalidate on relevant role, membership, delegation, restriction, or status changes.

The backend must still scope every query; cache is an optimization, not authority.

---

# 18. My Work and Work-Item Framework

`My Work` is the default operating surface for multi-role users.

## 18.1 Work item

```ts
export interface WorkItem {
  id: string;
  tenantId: string;
  facilityId?: string;
  programCode?: string;
  type: string;
  sourceModule: string;
  sourceRecordId: string;
  title: string;
  summary: string;
  severity: 'informational' | 'normal' | 'important' | 'urgent' | 'critical';
  status: 'open' | 'in-progress' | 'waiting' | 'completed' | 'dismissed';
  ownerUserId?: string;
  dueAt?: string;
  primaryActionCode?: string;
  assignmentReasons: string[];
  createdAt: string;
  updatedAt: string;
}
```

## 18.2 Deduplication

If one user receives the same work through multiple roles, create one visible work item with multiple assignment reasons.

## 18.3 My Work UI

Required tabs/filters:

- Urgent
- Today
- Approvals
- Drafts
- Mentions
- All

Each item shall answer:

- What happened?
- Why does it matter?
- Where does it belong?
- Who owns it?
- When is it due?
- What is the next action?

## 18.4 Read model

Use a dedicated work-item projection rather than live cross-module joins.

Future modules publish work-item events into this shared projection.

---

# 19. Universal Draft and Record Lifecycle Framework

## 19.1 Required behavior

Every meaningful future data-entry process shall be able to save incomplete work as a draft.

Core shall provide:

- Autosave
- Manual Save Draft
- Current draft state
- Meaningful checkpoints
- Personal and shared drafts
- Draft owner and collaborators
- Draft provenance
- Offline local draft
- Sync and conflict handling
- Resume and stale-draft queues
- Submit/review/finalize transitions
- Final-record amendment

## 19.2 Lifecycle

```text
Draft
→ Ready for Review
→ Submitted
→ Approved
→ Finalized
→ Amended / Archived
```

Approval, signature, and finalization are distinct controls. Signature requirements shall be modeled independently.

## 19.3 Autosave

- Debounce writes
- Save after meaningful changes, section transitions, backgrounding, and connectivity loss
- Do not create a permanent full version for every keystroke
- Upsert current draft
- Create checkpoints at meaningful events

## 19.4 Draft validation

- Draft save permits missing required fields
- Review/submit enforces configured requirements
- Finalization enforces authority and separation of duties
- Preserve user input after validation failures

## 19.5 Provenance

Track source at record and field level where needed:

- Manual
- Voice
- AI
- Document extraction
- Import
- Integration
- Template

## 19.6 Immutable raw evidence

Raw system evidence such as audit events, actual timestamps, delivery receipts, and integration acknowledgments may be immutable even while the user-facing record remains a draft.

---

# 20. Workflow, Tasks, Approvals, and Escalation Runtime

Release 0 shall implement the runtime and a controlled template editor. It shall not implement an unrestricted low-code platform.

## 20.1 Workflow definition

- Definition
- Version
- Stage
- Transition
- Task template
- Approval requirement
- Assignment rule
- Deadline/SLA
- Escalation
- Checklist
- Conditional branch
- Event/action

## 20.2 Workflow instance

- Current stage
- Assigned owner
- Generated tasks
- Transition history
- Approval history
- Exceptions
- Attachments/comments references
- Definition version

## 20.3 Approved primitives

Customers may configure:

- Add approved optional stage
- Assign role
- Set deadline
- Add checklist
- Require approval
- Add simple conditional path
- Send notification
- Generate task

Customers may not add:

- Arbitrary scripts
- SQL
- C# or JavaScript execution
- Infinite loops
- Direct database actions
- Unapproved external calls

## 20.4 Versioning

Existing workflow instances remain on their original version unless an explicit migration is approved.

---

# 21. Typed Rules and Validation Framework

Separate workflow from rules.

Core rules shall support:

- Applicability
- Required data
- Allowed values
- Blocking versus warning result
- Effective dates
- Context scope
- Approved comparison/logical operators
- Explanation
- Rule version
- Execution result

Compile published rule sets for runtime performance.

Do not parse large arbitrary rule JSON on every action.

---

# 22. Template-First Customization Framework

Templates are the primary customization surface.

## 22.1 Template layers

```text
Vendor base template
+ Operating-model template
+ Capability packs
+ Customer master overrides
+ Limited facility overrides
= Compiled effective configuration
```

## 22.2 Template content

A template may coordinate:

- Enabled platform features
- Facility types and program choices
- Navigation/workspaces
- Role bundles
- Forms and fields
- Workflow definitions
- Validation parameters
- Notifications
- Dashboards
- Reports/read models
- Mobile behavior
- Family/partner access defaults
- Optional AI/voice entitlements

## 22.3 Configuration modes

### Basic

- Select template
- Answer guided questions
- Preview
- Publish

### Advanced

- Adjust approved fields
- Add internal approval
- Configure notification timing
- Adjust role bundles
- Add controlled extension fields

### Expert

- Compare versions
- Inspect inheritance
- Review dependencies
- Promote between environments
- Manage facility exceptions

## 22.4 Compile on publish

Do not merge template layers for every request.

```text
Draft layers
→ validate
→ resolve inheritance
→ detect conflicts
→ compile immutable snapshot
→ publish
→ cache
```

## 22.5 Effective configuration inspector

For every value, show:

```text
Effective value: 12 hours
Vendor default: 24 hours
Customer override: 12 hours
Facility override: none
```

## 22.6 Existing-code integration

Existing settings/configuration must be imported or adapted. Do not discard current configuration data.

Provide migration mapping from legacy settings to the new effective snapshot model.

---

# 23. Notification and Reminder Framework

## 23.1 Severity

Standard internal values:

- Informational
- Normal
- Important
- Urgent
- Critical

Customers may change display labels but may not redefine the technical meaning of critical delivery behavior.

## 23.2 Channels

- In-app
- Mobile push abstraction
- Email abstraction
- SMS abstraction
- Desktop/browser notification
- On-call escalation abstraction

At least one real outbound channel should be wired in the production core if credentials are available. Otherwise provide a production adapter with a local development provider and clear configuration errors.

## 23.3 Notification lifecycle

- Queued
- Sent/attempted
- Delivered
- Failed
- Opened
- Acknowledged
- Escalated
- Resolved

## 23.4 Routing

Support:

- User
- Role
- Facility
- Program
- Workflow owner
- On-call assignment
- Delegated coverage

## 23.5 Deduplication and grouping

- One user receives one alert even if several roles match
- Group similar routine alerts
- Suppress resolved alerts
- Prevent critical alerts from being delayed behind bulk reminders

## 23.6 Privacy-safe external text

Lock-screen/SMS/email subject content shall contain minimum necessary information.

Full sensitive content appears after authentication.

---

# 24. Secure Contextual Communication

## 24.1 Audiences

Core shall support communication identities for:

- Internal employees
- Participants
- Family/guardians
- Partners/suppliers

Future modules define specific disclosure policies.

## 24.2 Contextual thread

Every thread may link to a source record/context.

```ts
export interface SecureThread {
  id: string;
  tenantId: string;
  facilityId?: string;
  contextType: string;
  contextId: string;
  subject: string;
  participantUserIds: string[];
  status: 'open' | 'resolved' | 'archived';
  sensitivity: 'normal' | 'sensitive' | 'restricted';
}
```

## 24.3 Security

- Authenticated access
- Permission re-evaluation when opening thread
- Minimum necessary disclosure
- Pagination
- Immutable sent message body
- Draft composition
- Attachment authorization
- Read/acknowledgment tracking
- Retention and legal-hold readiness
- Audit of view/download/export

## 24.4 External channel behavior

Email/SMS/push normally notify the recipient to open the secure portal. Do not send sensitive body content by default.

---

# 25. Backblaze B2 Document Management

## 25.1 Storage separation

Database stores metadata and authority. Backblaze stores bytes.

Never list/filter documents by scanning B2.

## 25.2 Object-storage abstraction

```csharp
public interface IObjectStorage
{
    Task<UploadAuthorization> CreateUploadAuthorizationAsync(...);
    Task<DownloadAuthorization> CreateDownloadAuthorizationAsync(...);
    Task<ObjectMetadata> GetMetadataAsync(...);
    Task DeleteObjectAsync(...);
}
```

## 25.3 Document metadata

- Document ID
- Tenant/facility/context
- Object key
- Original filename
- Safe display filename
- MIME type
- Size
- Checksum
- Version
- Classification
- Sensitivity
- Scan status
- Retention rule
- Legal hold
- Created/uploaded by
- Availability state

## 25.4 Upload pipeline

```text
Create document draft
→ authorize upload
→ upload to quarantine
→ checksum verification
→ file-type validation
→ malware scan
→ metadata/preview processing
→ mark available
```

## 25.5 Private access

- Private buckets only
- No permanent public URLs
- Short-lived scoped access
- Permission check before issuing download
- Audit download and preview

## 25.6 Storage outage

B2 failure shall not stop unrelated workflows.

Show:

- Pending upload
- Storage unavailable
- Retry queued
- Upload failed

## 25.7 Existing document preservation

If the existing app stores documents elsewhere:

- Keep old provider accessible
- Add a composite/legacy adapter
- Migrate incrementally
- Verify checksums
- Do not delete source objects until approved reconciliation

---

# 26. Audit and Record Integrity

## 26.1 Audit event

Capture:

- User
- Effective authority/role
- Tenant/facility/program context
- Action
- Record type/ID
- Before/after values or change summary
- Timestamp
- Device/session
- Reason
- Source: user, AI, integration, worker
- Delegation/break-glass details

## 26.2 Properties

- Append-only
- Queryable through dedicated read model
- Not eagerly loaded with normal records
- Retention-aware
- Exportable under permission
- Protected from ordinary edit/delete

## 26.3 Break-glass

- Reason required
- Limited scope/time
- Reauthentication
- Immediate compliance notification
- Post-access review
- Complete audit

---

# 27. Global Search and Command Palette

## 27.1 Search foundation

Core shall provide:

- Search provider interface
- Permission/security trimming
- Tenant/facility filtering
- Record-type registration
- Recent items
- Search suggestions
- Direct actions

Future modules register searchable entities.

## 27.2 Command palette

Keyboard-accessible and mobile-accessible commands:

- Switch facility
- Open My Work
- Open notifications
- Create Demo Case
- Search users/facilities/documents
- Open administration

Commands must enforce permissions.

## 27.3 Degraded fallback

If an external search index is unavailable, provide a limited database-backed search for core entities.

---

# 28. Offline and Delta Synchronization Foundation

## 28.1 Scope

Release 0 proves offline behavior for:

- Draft DemoCase
- Draft secure message
- Core task update where permitted
- Pending attachment metadata/upload queue

## 28.2 Local storage

Use an encrypted/durable abstraction appropriate to the existing application target.

Do not store more data than required.

## 28.3 Delta sync

```text
Last sync token
→ send local operations with idempotency keys
→ receive authorized changes
→ apply changes
→ return new token
```

## 28.4 Conflict handling

- Automatic merge of non-conflicting fields
- User-guided conflict resolution
- Supervisor-required conflict where configured
- Never silently overwrite immutable evidence

## 28.5 Revocation

Offline data shall expire and become unavailable according to user/session/assignment revocation policy.

---

# 29. Background Jobs, Outbox, and Integrations

## 29.1 Transactional outbox

Business transaction and required event intent must commit atomically.

Workers process outbox events asynchronously.

## 29.2 Job requirements

- Durable
- Idempotent
- Retryable
- Backoff
- Dead-letter state
- Manual rerun
- Tenant-aware fairness
- Observable
- Cancellation where safe

## 29.3 Integration transaction

```text
Queued
→ Sent
→ Acknowledged
→ Completed
or
→ Failed
→ Retrying
→ Reconciliation required
```

## 29.4 Dependency isolation

One failed provider must not consume all worker capacity.

Separate concurrency/rate limits by provider or queue class.

---

# 30. Core Administration Screens

Required production screens:

## 30.1 Company and organizations

- Company profile
- Organizations list/detail
- Legal identifiers
- Status
- Facility associations

## 30.2 Facilities

- Facility list
- Facility detail
- Facility type
- Owning organization
- Address/service area
- Time zone and hours
- Enabled programs
- Template assignment
- Status

## 30.3 Users and memberships

- User list/detail
- Invitations
- Tenant membership
- Account status
- Sessions/devices
- Access history

## 30.4 Roles and access

- Role bundles
- User role assignments
- Facility/program scope
- Effective-access preview
- Toxic-combination warning
- Delegation
- Access review

## 30.5 My Work

- Unified work queue
- Drafts
- Approvals
- Mentions
- Urgent items

## 30.6 Configuration templates

- Template library
- Guided setup
- Capability selection
- Customer overrides
- Preview
- Difference/inheritance inspector
- Validate/publish
- Rollback

## 30.7 Workflow/rule administration

- Workflow template list/detail
- Controlled stage editor
- Rule list/detail
- Version/effective dates
- Test/simulation
- Publish

## 30.8 Notifications

- Notification center
- Policy/configuration
- User preferences
- On-call assignments
- Delivery failures

## 30.9 Communication

- Secure inbox
- Thread
- Compose draft
- Attachments
- Resolve/archive

## 30.10 Documents

- Document library
- Upload
- Metadata
- Versions
- Access
- Retention/legal hold
- Scan/status

## 30.11 Audit

- Audit explorer
- Filters
- Record history
- Access history
- Export under permission

## 30.12 Operations and health

- Job monitor
- Integration transactions
- Dependency health
- Storage status
- Notification delivery health
- Recent errors
- Manual retry

## 30.13 User preferences

- Default facility/workspace
- Density
- Saved views
- Notification preferences
- Quiet hours
- Accessibility preferences
- Active sessions/devices

No administration page may be an empty route or generic placeholder.

---

# 31. DemoCase Acceptance Fixture

`DemoCase` exists only to prove the platform core.

## 31.1 DemoCase fields

- ID
- Tenant/facility
- Title
- Description
- Severity
- Status
- Owner
- Due date
- Custom template values
- Attachments
- Workflow state
- Draft state

## 31.2 Required proof workflow

1. User logs in.
2. User has two simultaneous roles.
3. User selects facility.
4. User opens My Work.
5. User creates DemoCase.
6. Draft autosaves.
7. User refreshes and draft restores.
8. User adds an attachment.
9. B2 pipeline completes or shows a realistic processing state.
10. User assigns another user.
11. User sends a secure contextual message.
12. An important notification is generated.
13. User submits the workflow stage.
14. Same user attempts self-approval and is blocked.
15. Second authorized user approves.
16. Work item resolves.
17. Audit shows all material events.
18. User goes offline and edits a separate draft.
19. User reconnects and synchronizes.
20. A simulated conflict is resolved.

This workflow must be demonstrated on desktop and mobile.

---

# 32. API Contract Families

Preserve existing API routes where present. Add versioned contracts for new core APIs.

Suggested families:

```text
/api/v1/auth
/api/v1/sessions
/api/v1/tenants
/api/v1/organizations
/api/v1/facilities
/api/v1/facility-programs
/api/v1/users
/api/v1/tenant-memberships
/api/v1/roles
/api/v1/access-assignments
/api/v1/delegations
/api/v1/effective-access
/api/v1/work-items
/api/v1/drafts
/api/v1/workflows
/api/v1/tasks
/api/v1/rules
/api/v1/configuration-templates
/api/v1/notifications
/api/v1/secure-threads
/api/v1/documents
/api/v1/audit
/api/v1/search
/api/v1/sync
/api/v1/jobs
/api/v1/integrations
/api/v1/health
/api/v1/demo-cases
```

Requirements:

- Consistent error format
- Correlation ID
- Optimistic concurrency
- Server-side validation
- Authorization policy
- Pagination/filtering
- Idempotency where applicable
- OpenAPI generation where backend supports it

---

# 33. Error and Resilience Framework

## 33.1 Standard error model

Include:

- User-safe message
- Error code
- Correlation/reference ID
- Field validation errors
- Retryability
- Dependency status where relevant

Do not expose stack traces or secrets.

## 33.2 Graceful degradation

| Dependency unavailable | Required behavior |
|---|---|
| Backblaze | Save metadata/pending state; unrelated work continues |
| Email/SMS/push | In-app notification remains; retry/fallback |
| Redis | Correctness preserved with reduced performance |
| Search index | Basic core search fallback |
| Optional real-time channel | Poll/refresh fallback |
| AI/voice | Manual workflows unaffected |

## 33.3 User recovery

- Preserve entered data
- Show partial success
- Offer retry
- Avoid duplicate submission
- Explain whether server save completed
- Preserve route/filter context

---

# 34. Security Requirements

Release 0 must include:

- Server-side tenant and facility scope enforcement
- Least privilege
- Secure authentication/session handling
- MFA readiness
- Secret management
- Encryption in transit
- At-rest controls appropriate to chosen providers
- Input validation
- Output encoding
- CSRF strategy where applicable
- Rate limiting
- Security headers
- File validation and malware-scan integration
- Dependency scanning
- Container scanning where containers are used
- Audit of sensitive actions
- Break-glass controls
- Export/download controls
- Data-retention hooks

The product must not advertise automatic regulatory compliance. It provides configurable controls and evidence.

---

# 35. Performance Requirements

Suggested core targets under agreed test conditions:

| Operation | Target |
|---|---:|
| Routine read API | p95 under 300 ms |
| Routine write API | p95 under 500 ms |
| Draft server acknowledgment | p95 under 1 second |
| My Work interactive load | under 2–3 seconds |
| Core global search | p95 under 1 second |
| Real-time visible update | under 2 seconds internally |
| Saved operational report | under 5 seconds or async |

## 35.1 Required techniques

- Compiled configuration snapshots
- Compiled/cached effective access
- Dedicated My Work read model
- Server-side paging/filtering
- Lazy audit and attachment loading
- Coalesced autosave
- Outbox/async side effects
- Direct authorized B2 transfer where appropriate
- Lazy route bundles
- Aggregated workspace endpoints

## 35.2 UI performance

- Avoid rendering hidden tabs
- Stable track keys
- Virtualize long lists
- Avoid large row component trees
- Defer heavy editors/previews
- No 20 independent dashboard requests

---

# 36. Observability and Operational Readiness

Implement:

- Structured logs
- Metrics
- Distributed traces where backend exists
- Correlation IDs
- Health checks
- Readiness/liveness distinction
- Job queue age/depth
- Notification delivery metrics
- Document-processing metrics
- API latency/error metrics
- Database slow-query visibility
- Mobile sync lag
- Storage/integration failure dashboards

Do not log sensitive bodies or secrets.

---

# 37. Backup, Restore, and Deployment

## 37.1 Clean environment

The application must build and run from documented clean-environment steps.

## 37.2 Database

- Automated backups
- Restore procedure
- Migration procedure
- Rollback/recovery procedure
- Test restore before release acceptance

## 37.3 Backblaze

- Preserve object metadata/key mapping
- Verify restore/reconciliation process
- Preserve encryption-key recovery where applicable

## 37.4 Deployment

Preserve existing deployment approach. If none exists, provide a practical containerized local/production package without making Kubernetes mandatory.

Include:

- Environment-variable reference
- Secrets setup
- Health validation
- Migration runner
- Startup order
- Backup instructions
- Upgrade instructions

---

# 38. Implementation Milestones

The coding agent may run continuously but shall implement these milestones sequentially.

## Milestone 0 — Baseline and preservation

Deliver:

- Backup branch/tag
- Existing code inventory
- Baseline build/test results
- Baseline screenshots
- Route inventory
- Preservation/refactor classification
- Initial ExecPlan

Gate: No destructive changes before this milestone is complete.

## Milestone 1 — Design system and shell

Deliver:

- Tokens
- Core components
- Desktop/tablet/mobile shell
- Context selector
- Navigation
- Page archetype demos
- Visual/density tests

Gate: Human review strongly recommended before broad screen implementation.

## Milestone 2 — Tenant, organization, and facility core

Deliver:

- Models/migrations/APIs
- Company/org/facility screens
- Facility programs
- Context persistence
- Historical responsibility foundation

## Milestone 3 — Authentication and multi-role access

Deliver:

- Auth/session integration
- Tenant membership
- Role assignments
- Effective access
- Delegation
- Separation of duties
- Permission explanation
- Tests

## Milestone 4 — My Work, tasks, and DemoCase base

Deliver:

- Work-item projection
- My Work UI
- DemoCase CRUD/draft
- Assignments
- Severity

## Milestone 5 — Drafts, workflow, rules, and templates

Deliver:

- Universal drafts
- Version/checkpoint
- Workflow runtime
- Rule runtime
- Template compilation
- Configuration inspector

## Milestone 6 — Notifications and secure communication

Deliver:

- Notification policies/worker
- In-app center
- Delivery abstraction
- Secure threads
- Draft messages
- Read/acknowledgment

## Milestone 7 — Documents and audit

Deliver:

- B2 abstraction/integration
- Upload pipeline
- Document library
- Audit framework/explorer
- Retention/legal hold foundations

## Milestone 8 — Search, offline sync, jobs, and integrations

Deliver:

- Search/command palette
- Delta sync
- Conflict handling
- Outbox/jobs
- Integration transactions
- Health UI

## Milestone 9 — Complete proof workflow and hardening

Deliver:

- Full DemoCase workflow
- Desktop/mobile proof
- Performance/accessibility/security testing
- Backup/restore test
- Documentation
- Acceptance matrix completion

The agent shall update `CORE_IMPLEMENTATION_STATE.md` after every milestone.

---

# 39. Testing Requirements

## 39.1 Unit tests

- Stores
- Rules
- Access calculation
- Deduplication
- Draft state
- Workflow transitions
- Template compilation
- Notification routing

## 39.2 Integration tests

- Database migrations
- Tenant isolation
- Facility scope
- API authorization
- Draft persistence
- Outbox idempotency
- B2 adapter contract
- Notification worker
- Audit writes
- Offline operation application

## 39.3 End-to-end tests

- Login/session
- Context switch
- My Work
- DemoCase draft/restore/submit/approve
- Self-approval block
- Secure message
- Notification
- Document upload/download
- Audit review
- Offline/reconnect/conflict
- User/role/facility administration
- Configuration template publish

## 39.4 Visual tests

Viewports:

- 390×844
- 768×1024
- 1366×768
- 1920×1080

Verify:

- No overflow
- Density
- Page-header budget
- Grid row visibility
- Drawer layout
- Mobile task flow
- Consistent tokens

## 39.5 Accessibility tests

- Automated audit
- Keyboard paths
- Focus management
- Screen-reader spot checks
- Color/contrast
- Error announcements

## 39.6 Security tests

- Tenant isolation
- Facility isolation
- Role composition
- Toxic combinations
- Separation of duties
- Revoked session
- Unauthorized B2 access
- Secure-thread access trimming
- Rate limits
- File validation

## 39.7 Existing-code regression tests

- Existing routes still load
- Existing documented workflows retain behavior
- Existing local data migrates
- Existing public component/service contracts remain compatible or adapted
- No unexplained test deletion

---

# 40. Automated Quality Gates

Provide commands appropriate to the repository, conceptually equivalent to:

```text
verify:format
verify:lint
verify:typecheck
verify:unit
verify:integration
verify:e2e
verify:visual
verify:a11y
verify:routes
verify:placeholders
verify:access
verify:migrations
verify:seed
verify:coverage
verify:existing-code-regression
```

The verification pipeline shall fail for:

- Placeholder pages
- Buttons without working handlers
- TODO markers substituting for required behavior
- Missing route tests
- Empty required lists
- Direct third-party component use where wrappers are required
- Non-token core styling
- Mobile horizontal overflow
- Browser console errors
- Broken existing routes
- Unauthorized destructive changes

---

# 41. Definition of Done

Release 0 is complete only when all blocking criteria pass.

## 41.1 Existing code

- Existing repository was not reinitialized
- Existing code inventory exists
- No unapproved deletion occurred
- Existing routes and public contracts are preserved or adapted
- Existing user data/seed data is preserved or migrated
- Deprecations are recorded

## 41.2 Functional

- All core screens are operational
- All visible actions work
- DemoCase proof workflow works end to end
- Data persists in the real configured persistence layer
- Drafts restore after refresh/restart
- Workflow/approval rules execute correctly
- Notifications/messages/documents/audit work
- Offline proof works

## 41.3 Security

- Backend/API enforces tenant/facility/role scope
- Self-approval rules work
- Session revocation works
- Sensitive external text is privacy-safe
- B2 objects are private and access-controlled
- Secrets are externalized
- Security tests pass

## 41.4 UI

- Elegant, compact, consistent ERP shell
- At least 15 ordinary rows visible on standard desktop operational lists
- No giant marketing cards or headings
- Responsive phone/tablet compositions
- No routine mobile horizontal scrolling
- All states complete
- Accessibility checks pass
- No console errors

## 41.5 Reliability and operations

- Migrations work on clean environment
- Jobs are durable/idempotent
- Graceful degradation works
- Health checks are meaningful
- Backup and restore tested
- Deployment/runbook complete
- Observability available

## 41.6 Engineering quality

- Unit/integration/E2E/visual/accessibility/security tests pass
- No required tests were removed to obtain green status
- Architecture boundaries validated
- `CORE_ACCEPTANCE_MATRIX.csv` complete
- `CORE_IMPLEMENTATION_STATE.md` complete
- Release notes and final commit exist

---

# 42. Prohibited Completion Shortcuts

The following never count as completed:

- Empty pages
- “Coming soon”
- Placeholder cards
- Buttons that only log
- Services returning empty arrays where records are required
- Angular-only security
- In-memory-only production persistence
- Tests that only instantiate components
- Static status badges with no lifecycle
- Notification records without a worker/delivery state
- Audit events created only in UI
- Offline UI without durable local operations
- Direct public Backblaze URLs
- Hard-coded tenant/facility permissions
- Replacing existing code with a new blank project
- Claiming completion while existing routes are broken

---

# 43. Required Repository Memory Files

## 43.1 CORE_IMPLEMENTATION_STATE.md

Maintain:

- Current milestone
- Completed work
- Files changed
- Routes/screens complete
- APIs/migrations complete
- Tests complete
- Known failures
- Next action

## 43.2 DECISIONS.md

Record:

- Decision
- Alternatives
- Reason
- Compatibility impact
- Date
- Files affected

## 43.3 DEVIATIONS.md

Record every intentional difference from this contract with reason and approval status.

## 43.4 DEPRECATION_LEDGER.md

Record old code retained temporarily, replacement, compatibility adapter, planned removal gate, and status.

## 43.5 CORE_ACCEPTANCE_MATRIX.csv

Suggested columns:

```text
RequirementId,Status,Route,FrontendFiles,BackendFiles,Migration,Tests,Evidence,Notes
```

---

# 44. Autonomous Codex Controller Prompt

The following prompt can be used to start the Release 0 implementation after this document is committed to the repository.

```text
You are the autonomous lead engineer for Release 0 of the Unified Care Operations Platform.

Read AGENTS.md and CORE_RELEASE_0_PRODUCTION_IMPLEMENTATION_CONTRACT.md first.
Then read the repository memory files under implementation/.

Your assignment is to implement the Production Platform Core completely and incrementally inside the existing repository.

NON-DESTRUCTIVE RULE:
Do not erase, reinitialize, or broadly replace existing code. Do not run ng new over the workspace. Do not delete existing routes, components, services, tests, assets, configuration, migrations, or seed data. Begin by creating a backup branch/tag, running the existing build/tests, capturing the current route/UI baseline, and populating implementation/EXISTING_CODE_INVENTORY.md. Use additive integration, adapters, feature flags, and deprecation records. Removal requires an approved deletion proposal.

EXECUTION:
1. Inspect the repository.
2. Complete Milestone 0 and create/update PLANS.md as a self-contained living ExecPlan.
3. Begin coding immediately after the plan.
4. Implement milestones sequentially without waiting for user approval.
5. Run each milestone’s verification and fix failures before advancing.
6. Update CORE_IMPLEMENTATION_STATE.md, DECISIONS.md, DEVIATIONS.md, DEPRECATION_LEDGER.md, and CORE_ACCEPTANCE_MATRIX.csv continuously.
7. Resolve minor ambiguities autonomously.
8. Ask a question only for a genuine architecture/security contradiction that cannot safely be resolved.

SCOPE:
Implement only the production platform core: elegant compact Angular UI framework, shell, tenant/company, organizations, facilities, authentication/session foundations, multi-role access, My Work, universal drafts, workflow/task/approval runtime, rules, template-first customization, notifications, secure communication, Backblaze B2 documents, audit, search, offline/sync foundations, durable jobs/integrations, administration, observability, deployment, backup, and restore.

Do not implement later clinical/business modules except the neutral DemoCase acceptance fixture.

QUALITY:
Do not stop after scaffolding. Empty routes, placeholder pages, dead buttons, console-log handlers, in-memory-only persistence, Angular-only authorization, TODO implementations, and tests that only instantiate components are prohibited.

Complete the required DemoCase workflow on desktop and mobile. Run formatting, linting, type checks, unit, integration, end-to-end, visual, accessibility, authorization, migration, performance, and existing-code regression checks. Repair every blocking failure.

Do not claim completion until the full Definition of Done and CORE_ACCEPTANCE_MATRIX pass.
```

---

# 45. Recommended Human Review Gates

Codex may continue autonomously, but human review is strongly recommended at:

## Gate A — after Milestone 1

Review:

- Existing-code preservation
- Visual direction
- Design tokens
- Shell and page archetypes
- Responsive/mobile pattern

## Gate B — after Milestone 5

Review:

- Data/scope model
- Authentication/access
- Drafts
- Workflow/rules
- Template compilation

## Gate C — after Milestone 9

Review:

- Full proof workflow
- Security
- Performance
- Deployment
- Backup/restore
- Regression behavior

The agent should not require guidance for routine implementation between gates.

---

# 46. Final Governing Principles

1. **Preserve before replacing.**
2. **Extend the existing repository; do not recreate it.**
3. **Core contracts are stable foundations for later modules.**
4. **Shared architecture must not leak complexity into daily UX.**
5. **Use template-first controlled flexibility, not unrestricted low-code behavior.**
6. **Use compact, elegant, professional ERP layouts.**
7. **One user may hold several roles seamlessly.**
8. **Every meaningful data-entry flow supports drafts.**
9. **Security and authorization are enforced server-side.**
10. **Side effects are durable, observable, and asynchronous where appropriate.**
11. **Optional dependencies must fail gracefully.**
12. **No module may later bypass drafts, access, notifications, documents, audit, or UI framework contracts.**
13. **No page is considered complete merely because it renders.**
14. **Production readiness requires proof through tests, deployment, restore, and observable behavior.**
15. **The core is complete only when the application is both technically sound and visibly polished.**

---

# Appendix A — Existing Code Inventory Template

```markdown
# Existing Code Inventory

## Repository baseline
- Commit:
- Branch:
- Angular version:
- Backend:
- Database:
- Build command:
- Test command:
- Existing baseline failures:

## Routes
| Route | Current screen | Status | Preservation class | Release 0 action |
|---|---|---|---|---|

## Components
| File | Public contract | Used by | Classification | Action |
|---|---|---|---|---|

## Services
| File | Responsibility | Consumers | Classification | Action |
|---|---|---|---|---|

## Models/data
| File/entity | Persistence | Compatibility risk | Action |
|---|---|---|---|

## Configuration
| File | Purpose | Allowed change | Planned change |
|---|---|---|---|
```

---

# Appendix B — Core Acceptance Matrix Categories

```text
CORE-PRESERVE
CORE-UI
CORE-CONTEXT
CORE-AUTH
CORE-ACCESS
CORE-WORK
CORE-DRAFT
CORE-WORKFLOW
CORE-RULES
CORE-TEMPLATES
CORE-NOTIFY
CORE-COMMS
CORE-DOCS
CORE-AUDIT
CORE-SEARCH
CORE-OFFLINE
CORE-JOBS
CORE-ADMIN
CORE-SECURITY
CORE-PERFORMANCE
CORE-DEPLOY
CORE-REGRESSION
```

---

# Appendix C — Official Codex Workflow References

These references support the execution structure used in this contract:

- OpenAI, “Using PLANS.md for multi-hour problem solving”  
  https://developers.openai.com/cookbook/articles/codex_exec_plans

- OpenAI, “Run long horizon tasks with Codex”  
  https://developers.openai.com/blog/run-long-horizon-tasks-with-codex

- OpenAI, “Using skills to accelerate OSS maintenance”  
  https://developers.openai.com/blog/skills-agents-sdk

The repository files and deterministic verification scripts remain the source of truth during implementation.
