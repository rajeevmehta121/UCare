# Unified Care Operations Platform
## Detailed Angular Framework and UI Architecture

**Purpose:** Define the reusable Angular framework, application shell, routing, state, design-system, workspace, configuration-template, responsive, mobile, offline, authorization, and UI composition architecture required before feature screens are built.

**Target:** Angular 22+ standalone application, TypeScript strict mode, signals, RxJS only for genuine streams, Angular CDK, wrapped PrimeNG/enterprise components, and Capacitor readiness.

---

## 1. Architectural Goals

The Angular framework shall:

1. Make compact professional ERP pages the default outcome.
2. Prevent feature teams or coding agents from inventing inconsistent layouts.
3. Render industry-native editions from shared framework services.
4. Support one user with several simultaneous scoped roles.
5. Support multi-organization, multi-location, and multi-program contexts.
6. Support phone, tablet, and dense desktop compositions.
7. Support offline drafts and queued operations.
8. Keep authorization enforcement in mock services now and API later, not only in route visibility.
9. Make customization template-driven rather than runtime free-form page building.
10. Keep optional AI, voice, RAG, documents, and integrations behind provider abstractions.

---

## 2. FormuLabz-Inspired Framework Principles

Use the successful conceptual qualities of FormuLabz:

- A connected lifecycle instead of unrelated feature silos
- One calmer working system for multiple teams
- Role-based access to one shared operational truth
- Context retained as work moves from planning into execution, quality, partners, and completion
- AI placed inside the workflow

Translate those principles into care operations:

```text
Referral → Enrollment → Plan → Authorization → Schedule
→ Transportation/Service → Documentation → Billing → Outcome
```

The Angular framework must make related states and actions visible without forcing users to navigate among disconnected modules.

---

## 3. Workspace Structure

Recommended repository structure:

```text
care-operations-platform/
├── apps/
│   └── care-web/
│       ├── src/app/
│       │   ├── app.config.ts
│       │   ├── app.routes.ts
│       │   ├── app.component.ts
│       │   └── bootstrap/
│       └── public/
├── libs/
│   ├── platform/
│   │   ├── auth/
│   │   ├── access/
│   │   ├── context/
│   │   ├── configuration/
│   │   ├── entitlements/
│   │   ├── routing/
│   │   ├── errors/
│   │   ├── telemetry/
│   │   └── storage/
│   ├── ui/
│   │   ├── tokens/
│   │   ├── primitives/
│   │   ├── data-grid/
│   │   ├── forms/
│   │   ├── navigation/
│   │   ├── overlays/
│   │   ├── feedback/
│   │   ├── charts/
│   │   └── archetypes/
│   ├── domain/
│   │   ├── organization/
│   │   ├── people/
│   │   ├── intake/
│   │   ├── planning/
│   │   ├── services/
│   │   ├── scheduling/
│   │   ├── delivery/
│   │   ├── aba/
│   │   ├── adult-day/
│   │   ├── idd/
│   │   ├── home-care/
│   │   ├── transportation/
│   │   ├── medication/
│   │   ├── workforce/
│   │   ├── incidents/
│   │   ├── billing/
│   │   ├── partners/
│   │   ├── communication/
│   │   ├── compliance/
│   │   └── analytics/
│   ├── mobile/
│   │   ├── offline/
│   │   ├── sync/
│   │   ├── device/
│   │   ├── camera/
│   │   ├── geolocation/
│   │   ├── voice/
│   │   └── notifications/
│   ├── mock/
│   │   ├── database/
│   │   ├── services/
│   │   ├── factories/
│   │   ├── scenarios/
│   │   └── latency-errors/
│   └── testing/
│       ├── fixtures/
│       ├── harnesses/
│       ├── accessibility/
│       └── visual/
└── tools/
    ├── design-lint/
    ├── seed-generator/
    └── schema-validation/
```

A standard Angular CLI workspace may be used instead of Nx, but library boundaries and path aliases shall remain explicit.

---

## 4. Angular Application Configuration

### 4.1 Standalone bootstrap

Use:

- `bootstrapApplication`
- Standalone components/directives/pipes
- Functional route guards
- Functional HTTP interceptors when the real API is introduced
- `provideRouter`
- `provideAnimationsAsync` only where animation is required
- `provideServiceWorker` or Capacitor/offline provider when enabled

### 4.2 Strict TypeScript

Enable:

- `strict`
- `noImplicitOverride`
- `noUncheckedIndexedAccess`
- `exactOptionalPropertyTypes` where practical
- Strict Angular templates
- No `any` in domain/UI contracts except a documented boundary adapter

### 4.3 Change detection

- Use signals for application UI state.
- Use computed signals for derived state.
- Use RxJS for network streams, real-time events, cancellation, and orchestration requiring stream semantics.
- Do not create global Subjects as an informal event bus.
- Use OnPush-compatible patterns throughout.

---

## 5. Layering Rules

### 5.1 UI components

UI components may depend on:

- UI contracts
- View models
- Application facades
- Platform context/access services

They may not contain:

- Business eligibility rules
- Authorization calculations
- Mock database queries
- Cross-module orchestration
- Hard-coded edition terminology

### 5.2 Domain feature libraries

Each feature library contains:

```text
feature/
├── models/
├── contracts/
├── data-access/
├── state/
├── pages/
├── components/
├── routes.ts
├── permissions.ts
└── testing/
```

### 5.3 Platform services

Platform services expose stable contracts for:

- Current user
- Effective access
- Organization/program context
- Edition terminology
- Feature entitlements
- Effective configuration snapshot
- Draft/autosave
- Secure storage
- Notifications
- Documents
- AI/voice
- Sync/offline

Feature libraries must not read local storage or environment globals directly.

---

## 6. Application Shell Architecture

### 6.1 Root component

`AppComponent` owns only:

- Root router outlet
- Global loading/fatal-state boundary
- Network/offline indicator
- Accessibility announcements
- Top-level modal/overlay host

### 6.2 Authenticated shell

`AuthenticatedShellComponent` composes:

- `CompactTopBarComponent`
- `ContextualNavigationComponent`
- `WorkspaceOutletComponent`
- `GlobalCommandPaletteComponent`
- `NotificationPanelComponent`
- `DraftRecoveryPromptComponent`
- `SyncStatusPanelComponent`

### 6.3 Family shell

A separate `EngagementShellComponent` uses comfortable density, simplified navigation, dependent switcher, and family-safe terminology.

### 6.4 Partner shell

A separate `PartnerShellComponent` shows customer relationship switcher, requests, assignments, messages, documents, invoices, and compliance.

### 6.5 Mobile shell

The same authenticated route may render mobile composition using:

- Responsive container queries/breakpoints
- Archetype-specific mobile slots
- `MobileBottomNavigationComponent`
- `StickyMobileActionBarComponent`

Do not duplicate all domain logic into a separate mobile application. Share facades/view models and permit distinct components/layout templates.

---

## 7. Context Engine

### 7.1 Context model

```ts
export interface OperationalContext {
  tenantId: string;
  tenantMembershipId: string;
  organizationId?: string;
  facilityId?: string;
  facilityProgramId?: string;
  workspaceId: WorkspaceId;
  edition: CareEdition;
  timeZone: string;
  terminologyProfileId: string;
  configurationSnapshotId: string;
}
```

### 7.1.1 Simplified company/facility boundary

The visible navigation hierarchy is `Tenant/Company → Facility`. `Organization` is a required administrative/legal association on the facility and is not a normal navigation parent. Company-wide workspaces may omit `organizationId` and `facilityId`. An optional `facilityProgramId` selects a program-specific workspace within a multi-program facility without creating another mandatory hierarchy level.

### 7.2 Context store

`ContextStore` uses signals:

- `availableContexts`
- `currentContext`
- `favorites`
- `recentContexts`
- `isSwitching`
- `contextError`

### 7.3 Context switching

Switch process:

1. Check unsynced draft impact.
2. Validate that the selected tenant membership is active and that the selected facility/workspace context is still authorized.
3. For a tenant change, clear tenant-scoped caches, drafts not eligible for transfer, secure-message state, and local sensitive data before loading the new tenant.
4. Load compiled access/configuration/terminology/entitlements.
5. Translate current route to an equivalent route if possible.
6. Preserve only global non-sensitive user preferences.
7. Restore workspace-specific saved view.

Standing access across unrelated tenants is not represented as one production operational context. The prototype may expose a visibly development-only demo navigator that switches among seeded tenant memberships for product tours.

### 7.4 Context route representation

Prefer context in state and stable URL segments where useful:

```text
/app/facilities/:facilityId/:workspaceId/...
```

Do not expose tenant-sensitive sequential IDs; prototype may use readable mock IDs.

---

## 8. Edition and Terminology Engine

### 8.1 Edition model

```ts
export type CareEdition =
  | 'aba'
  | 'adult-day'
  | 'idd-hcbs'
  | 'home-care'
  | 'residential'
  | 'shared';
```

Memory support and transportation are capability packs, not always standalone editions.

### 8.2 Terminology service

`TerminologyService` resolves semantic keys:

```ts
term('serviceRecipient') // Client, Participant, Individual, Resident
term('plan')             // Treatment Plan, Service Plan, ISP, Care Plan
term('frontlineStaff')   // RBT, DSP, Caregiver, Direct Care Staff
```

Rules:

- Templates reference semantic keys, not hard-coded labels.
- Domain TypeScript class names may remain neutral.
- Industry pages may use native class names for genuinely specialized concepts.
- User-entered custom labels shall be sanitized and length-limited.

### 8.3 Navigation composition

Navigation definitions are edition/workspace configuration objects filtered by effective access and entitlements. Components never hard-code all possible modules.

---

## 9. Configuration Template Runtime

### 9.1 Runtime principle

The browser receives one compiled `EffectiveUiConfiguration` for current context, not the entire template inheritance hierarchy.

```ts
export interface EffectiveUiConfiguration {
  snapshotId: string;
  edition: CareEdition;
  enabledFeatures: FeatureCode[];
  navigation: NavigationDefinition[];
  workspaces: WorkspaceDefinition[];
  forms: Record<string, CompiledFormSchema>;
  workflows: Record<string, WorkflowUiDefinition>;
  notificationPolicies: NotificationUiPolicy[];
  terminology: Record<string, string>;
  densityDefaults: DensityPreferences;
  mobileCapabilities: MobileCapabilityMap;
}
```

### 9.2 Configuration inspector

Administrative UI may load source layers for explainability, but ordinary runtime screens use compiled results.

### 9.3 Form schema boundaries

Dynamic forms may define:

- Approved field types
- Grid span
- Label/help
- Required-at-transition rules
- Conditional visibility up to approved depth
- Validation references
- Semantic binding
- Draft behavior

They may not execute arbitrary scripts.

### 9.4 Layout boundaries

Customization templates may:

- Select approved archetype
- Reorder approved sections
- Hide optional sections
- Choose visible columns
- Choose permitted quick actions

They may not freely position pixels or create arbitrary components.

---

## 10. Routing Architecture

### 10.1 Route groups

```text
/auth/*
/app/*
/family/*
/partner/*
/public/* (minimal, explicitly anonymous)
```

### 10.2 Feature routes

Each feature exports a route array loaded lazily:

```ts
export const intakeRoutes: Routes = [
  {
    path: '',
    canMatch: [featureEntitlementGuard('Intake')],
    children: [
      { path: '', component: IntakePipelinePage },
      { path: 'new', component: IntakeCreatePage },
      { path: ':intakeId', component: IntakeWorkspacePage }
    ]
  }
];
```

### 10.3 Guard order

1. Authentication
2. Account status/MFA requirement
3. Context availability
4. Feature entitlement
5. Scope permission
6. Record-specific access when record loads
7. Unsaved/draft navigation behavior

Route guard success is never considered sufficient authorization for a data operation.

### 10.4 Mobile route parity

Phone uses the same logical route where possible. The page chooses mobile composition. Complex desktop-only routes must show a clear mobile explanation and related simplified action—not a broken layout.

---

## 11. Access Framework

### 11.1 Effective access model

```ts
export interface EffectiveAccessProfile {
  userId: string;
  version: string;
  permissions: ReadonlySet<PermissionCode>;
  organizationScopes: AccessScope[];
  caseGrants: CaseAccessGrant[];
  delegations: DelegationGrant[];
  restrictions: AccessRestriction[];
  separationOfDutyRules: SeparationOfDutyRule[];
}
```

### 11.2 Permission directives

Provide:

- `*hasPermission`
- `*hasAnyPermission`
- `*hasFeature`
- `*inEdition`
- `*canActOnRecord`

Directives control presentation only. Facades/services revalidate actions.

### 11.3 Action availability

Buttons expose unavailable reasons when helpful:

> Final closure requires Compliance Approver and cannot be completed by the original reporter.

Do not merely hide all unavailable actions when the reason improves user understanding.

### 11.4 Multi-role navigation

Navigation aggregates workspaces from all roles but deduplicates shared destinations. `My Work` remains primary.

---

## 12. State Management

### 12.1 State categories

- **Global durable preferences:** context favorites, density, saved views.
- **Global session state:** user, access, context, entitlements, notifications.
- **Feature state:** list filters, selected row, loaded details.
- **Form/draft state:** autosaved document, local/server sync.
- **Transient UI state:** drawer open, menu, selected tab.

### 12.2 Signals stores

Use feature-specific signal stores/facades. Avoid a single giant global store.

Example:

```ts
@Injectable()
export class IntakeStore {
  private readonly _items = signal<readonly IntakeSummary[]>([]);
  private readonly _query = signal<IntakeQuery>(DEFAULT_QUERY);
  private readonly _loading = signal(false);

  readonly items = this._items.asReadonly();
  readonly query = this._query.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly urgentCount = computed(() =>
    this._items().filter(x => x.severity === 'urgent').length
  );
}
```

### 12.3 URL state

Filters/sort/page for shareable operational views should be represented in URL query parameters where practical. Large ephemeral UI state remains local.

### 12.4 View-state preservation

`WorkspaceViewStateService` persists per user/context/route:

- Filters
- Sort
- Columns
- Density
- Scroll anchor
- Selected record
- Expanded groups

---

## 13. Draft and Autosave Framework

### 13.1 Draft contract

```ts
export interface DraftEnvelope<T> {
  draftId: string;
  entityType: string;
  entityId?: string;
  temporaryEntityId?: string;
  ownerUserId: string;
  contextId: string;
  sourceType: DraftSourceType;
  version: number;
  content: T;
  validation: DraftValidationSummary;
  syncStatus: DraftSyncStatus;
  lastSavedAt: string;
  provenance: FieldProvenance[];
}
```

### 13.2 Draft service

`DraftService<T>` responsibilities:

- Create/open current draft
- Debounced autosave
- Manual checkpoint
- Local encrypted persistence abstraction
- Server/mock persistence
- Conflict comparison
- Abandon/restore
- Submit transition
- Provenance update

### 13.3 Form integration

Provide `DraftFormController` that binds Reactive Forms/signals to draft service and exposes:

- `saveState`
- `missingItems`
- `canSubmit`
- `saveNow()`
- `submit()`
- `recover()`

### 13.4 Navigation

Do not use generic “unsaved changes” prompts when changes are safely autosaved. Prompt only when:

- Local save failed
- Conflict unresolved
- User is about to discard/abandon
- Protected transient operation cannot be preserved

---

## 14. Design System Component Architecture

### 14.1 Component wrapping rule

Feature pages shall not import PrimeNG/third-party components directly except through an approved exception. Build platform wrappers so density, accessibility, styling, testing, and behavior remain consistent.

### 14.2 Required components

```text
ui/
├── cp-page-header
├── cp-summary-strip
├── cp-filter-toolbar
├── cp-data-grid
├── cp-mobile-record-list
├── cp-split-workspace
├── cp-detail-drawer
├── cp-record-header
├── cp-status-badge
├── cp-alert-banner
├── cp-work-item-list
├── cp-exception-card
├── cp-form-grid
├── cp-field
├── cp-draft-status
├── cp-sticky-action-bar
├── cp-empty-state
├── cp-loading-skeleton
├── cp-error-panel
├── cp-offline-indicator
├── cp-timeline
├── cp-activity-feed
├── cp-secure-thread
├── cp-context-selector
├── cp-command-palette
└── cp-responsive-shell
```

### 14.3 Data grid API

`cp-data-grid` supports typed column definitions, server query, mobile template, saved views, selection, bulk action, row action, quick drawer, density, accessibility, and loading states.

### 14.4 Form grid API

`cp-form-grid` uses responsive column spans and schema/explicit controls. It must not become a generic untyped JSON renderer that cannot support specialized industry components.

### 14.5 Page archetype components

Provide reusable layout components for:

- Operational list
- Command center
- Record workspace
- Data entry
- Configuration editor
- Analytics
- Family page
- Partner transaction

---

## 15. Responsive Component Contracts

Every operational component declares:

- Desktop representation
- Tablet representation
- Phone representation
- Mobile priority fields
- Available mobile actions
- Offline capability

Example typed definition:

```ts
export interface ResponsiveRecordPresentation<T> {
  desktopColumns: DataGridColumn<T>[];
  tabletColumns: DataGridColumn<T>[];
  mobileTitle: (row: T) => string;
  mobileSubtitle: (row: T) => string;
  mobileMeta: (row: T) => MobileMetaItem[];
  mobileActions: RowAction<T>[];
}
```

---

## 16. Mobile and Capacitor Architecture

### 16.1 Platform abstraction

Feature code uses interfaces:

- `CameraService`
- `LocationService`
- `BiometricService`
- `PushNotificationService`
- `SecureDeviceStorage`
- `VoiceCaptureService`
- `BarcodeScannerService`
- `NavigationHandoffService`

Web mock implementations and Capacitor implementations shall share contracts.

### 16.2 Offline database abstraction

The prototype may use IndexedDB/in-memory simulation. Production design should permit SQLite/native storage through an abstraction.

### 16.3 Sync engine

`SyncEngine` manages:

- Pending operations
- Temporary IDs
- Dependency order
- Retry/backoff
- Conflicts
- Rejection
- Attachment/audio queues
- Last sync token
- Assignment-scoped cache expiration

### 16.4 Mobile security UI

Display current user clearly on shared devices. Provide reauthentication before medication, signatures, approvals, and access changes.

---

## 17. Notification and Real-Time UI

### 17.1 Notification facade

Handles in-app list, unread counts, acknowledgment, grouping, and deep-link action.

### 17.2 Real-time abstraction

Use `RealtimeEventService` with mock event simulator initially and SignalR adapter later.

Channels are scoped by:

- User
- Context
- Workspace
- Route run/thread when open

### 17.3 Optimistic updates

Use optimistic UI only for reversible low-risk actions. High-risk changes wait for authoritative mock/API confirmation.

---

## 18. Secure Communication UI Architecture

### 18.1 Thread facade

Supports pagination, send draft, read/acknowledgment, attachments, recipient authorization, and context links.

### 18.2 Attachment facade

Uses `DocumentStorageService` abstraction. Prototype simulates Backblaze states:

- Pending upload
- Uploading
- Scanning
- Available
- Rejected
- Storage unavailable

### 18.3 Privacy preview

Before sending external communication, show:

- Secure message body
- Push/SMS/email notification text
- Recipient authority
- Attachments and sensitivity

---

## 19. AI and Voice Framework

### 19.1 AI facade

```ts
export interface AiTaskRequest<TInput> {
  taskType: AiTaskType;
  input: TInput;
  context: AiContext;
  sensitivity: DataSensitivityTier;
  expectedSchema: string;
}
```

`AiFacade` returns job/draft results. Feature components do not call model providers.

### 19.2 AI review component

Standard component displays:

- Source facts
- Generated text/fields
- Confidence/uncertainty
- Missing information
- User changes
- Accept/reject

### 19.3 Voice command registry

Pages register approved commands through a typed command registry. Voice interpretation resolves to registered application actions, not DOM clicking.

```ts
export interface VoiceCommandDefinition<TPayload> {
  commandId: string;
  riskLevel: 1 | 2 | 3 | 4;
  requiredPermission?: PermissionCode;
  parseSchema: Schema<TPayload>;
  preview: (payload: TPayload) => CommandPreview;
  execute: (payload: TPayload) => Promise<CommandResult>;
}
```

---

## 20. Error and Resilience Framework

### 20.1 Standard result/error

Mock and future HTTP services return a consistent result envelope with:

- Code
- User-safe message
- Field errors
- Retryable
- Correlation ID
- Preserved-state note

### 20.2 Global error boundary

Fatal page errors show retry/back navigation and do not destroy local drafts.

### 20.3 Dependency status

`DependencyHealthStore` exposes AI, document, notifications, search, and integration state so pages can degrade accurately.

---

## 21. Performance Architecture

### 21.1 Lazy loading

- Lazy-load editions/workspaces.
- Do not load administrative/report designer code for frontline users.
- Defer graphing, editor, preview, and export libraries.

### 21.2 View models

Pages request small purpose-built view models. Do not bind large domain graphs directly to grids.

### 21.3 Lists

- Server/mock-server query semantics.
- Keyset/page pagination.
- Virtual rendering.
- Stable `trackBy`/identity.
- Load row detail on demand.

### 21.4 Configuration/access cache

Load once per context/version and invalidate by explicit version change.

### 21.5 Dashboard

Use one summary facade call plus lazy secondary calls, not many independent startup requests.

---

## 22. Accessibility Architecture

- All wrappers own ARIA semantics.
- Focus management for drawers, dialogs, route changes, and validation.
- Live announcements for autosave, sync, AI result, and critical alert.
- Keyboard grid navigation.
- Accessible labels for icon actions.
- Reduced-motion token.
- Chart table fallback.
- Automated axe/Playwright tests.

---

## 23. Testing Architecture

### 23.1 Unit

- Stores and computed state
- Guards/access evaluator
- Template/configuration resolution adapters
- Draft autosave/conflict
- Responsive presentation
- Voice command risk behavior

### 23.2 Component

Use Angular Testing Library/component harnesses for design-system components.

### 23.3 E2E

Playwright scenarios:

- Multi-role login and My Work
- Context switch
- Intake draft/resume
- Schedule replacement
- Mobile offline service note
- Incident quick report/CAPA
- Family reminder/response
- Partner assignment/secure message
- AI/voice draft review
- Template preview/publish

### 23.4 Visual

Snapshot approved archetypes at required viewports and density modes.

---

## 24. Design Governance for Coding Agents

Every generated page must declare:

- Archetype
- Workspace and route
- Permissions
- Edition terminology
- Mobile coverage
- Draft behavior
- Loading/empty/error/offline states
- Quick actions
- Acceptance criteria

Agents must use design-system components and tokens. Direct third-party components, arbitrary CSS, or new page archetypes require explicit approval.

---

## 25. Framework Definition of Done

The framework is complete when it demonstrates:

1. Authenticated, family, and partner shells.
2. Compact context selector and contextual navigation.
3. One multi-role user receiving consolidated work.
4. Edition terminology and navigation switching.
5. Compiled customization-template configuration.
6. Responsive operational list with table/mobile templates.
7. Record workspace and quick detail drawer.
8. Universal draft/autosave/local sync simulation.
9. Permission/feature/record guards and action explanations.
10. Notifications and real-time mock updates.
11. Secure message and attachment-state simulation.
12. AI/voice draft review and confirmation.
13. Visual/accessibility/performance tests for archetypes.
14. No oversized page/card/control patterns.
