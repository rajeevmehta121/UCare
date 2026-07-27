# Unified Care Operations Platform
## Full Angular Working Prototype Specification

**Document role:** Complete build contract for an AI coding agent to create a fully working Angular prototype with realistic workflows and mock services.  
**Important:** This is not a static wireframe and not a collection of placeholder pages. All listed routes, primary actions, guards, draft behavior, role behavior, and mock state transitions must work.

---

## 1. Prototype Objective

Build a production-style Angular prototype demonstrating the full product architecture without a backend API.

The prototype shall:

- Run locally with one command after install.
- Use typed in-memory/IndexedDB-like mock persistence.
- Seed three realistic organizations with 3–5 facilities each.
- Support industry-native ABA, adult day/memory, IDD/residential, home-care, and transportation experiences.
- Support one user with multiple simultaneous roles and seamless consolidated work.
- Implement all major routes and representative workflows.
- Implement universal draft/autosave behavior.
- Simulate mobile/offline/sync states.
- Simulate AI/voice, Backblaze document states, partner integrations, notifications, and overnight analytics.
- Use the strict compact UI design system.
- Contain no nonfunctional core TODO pages.

---

## 2. Non-Negotiable Coding Rules

1. Use Angular 22+ standalone architecture and strict TypeScript.
2. Do not place business logic in components.
3. Do not use `any` for domain or service contracts.
4. Do not hard-code current user permissions in templates.
5. Do not hard-code one organization or industry into shared components.
6. Do not import PrimeNG/third-party UI components directly from feature pages; wrap approved controls.
7. Do not use giant cards, headings, padding, or table rows.
8. Do not create one desktop layout and merely scale it down for phone.
9. Do not use separate logins for a multi-role user.
10. Do not use route guards as the sole authorization check; mock service operations revalidate.
11. Do not lose entered data during route change, timeout simulation, offline transition, or error.
12. AI/voice-created material records must remain drafts.
13. Finalized records cannot be edited without an amendment workflow.
14. All mock background actions must be idempotent.
15. Keep seed generation deterministic.
16. Use meaningful empty/loading/error/degraded states.
17. Build and test after every work package.

---

## 3. Technology

### 3.1 Required

- Angular 22+
- TypeScript strict
- Standalone components
- Angular Signals and computed signals
- RxJS for async streams and simulated real-time only
- Angular CDK
- SCSS with design tokens
- Reactive Forms
- IndexedDB wrapper or a prototype persistence service that can run fully in browser
- Playwright for E2E
- Vitest/Jasmine according to Angular setup

### 3.2 Approved optional packages

- PrimeNG for grid/select/calendar/dialog primitives, only behind wrappers
- `date-fns` or Luxon for time-zone/date utilities
- `idb` for IndexedDB
- `zod` or equivalent for mock schema validation
- `@faker-js/faker` only in the development seed generator; generated seed must remain deterministic
- Lightweight chart library behind `cp-chart` wrapper
- Capacitor packages may be scaffolded with browser mock adapters

### 3.3 Do not add

- NgRx unless a clear requirement cannot be met with signal stores/facades
- A generic low-code renderer
- A full backend server
- Microfrontends
- A heavy UI theme that defeats density requirements

---

## 4. Commands and Project Setup

The generated project shall document and support:

```bash
npm install
npm start
npm test
npm run lint
npm run e2e
npm run build
npm run seed:validate
```

Suggested app name:

```text
care-operations-prototype
```

Use path aliases:

```json
{
  "@platform/*": ["src/app/platform/*"],
  "@ui/*": ["src/app/ui/*"],
  "@domain/*": ["src/app/domain/*"],
  "@features/*": ["src/app/features/*"],
  "@mock/*": ["src/app/mock/*"],
  "@mobile/*": ["src/app/mobile/*"]
}
```

---

## 5. Required Folder Structure

```text
src/app/
├── platform/
│   ├── auth/
│   ├── access/
│   ├── context/
│   ├── configuration/
│   ├── entitlements/
│   ├── drafts/
│   ├── notifications/
│   ├── communication/
│   ├── documents/
│   ├── ai/
│   ├── telemetry/
│   ├── errors/
│   └── storage/
├── ui/
│   ├── tokens/
│   ├── primitives/
│   ├── navigation/
│   ├── data-grid/
│   ├── forms/
│   ├── overlays/
│   ├── feedback/
│   ├── mobile/
│   └── archetypes/
├── domain/
│   ├── shared/
│   ├── organization/
│   ├── people/
│   ├── intake/
│   ├── planning/
│   ├── services/
│   ├── scheduling/
│   ├── delivery/
│   ├── aba/
│   ├── adult-day/
│   ├── idd/
│   ├── home-care/
│   ├── transportation/
│   ├── medication/
│   ├── workforce/
│   ├── family/
│   ├── partners/
│   ├── incidents/
│   ├── compliance/
│   ├── billing/
│   ├── analytics/
│   └── administration/
├── features/
│   └── one route/page tree per domain
├── mobile/
│   ├── offline/
│   ├── sync/
│   ├── device/
│   ├── voice/
│   └── adapters/
├── mock/
│   ├── mock-database.ts
│   ├── mock-repository.ts
│   ├── mock-clock.ts
│   ├── mock-event-bus.ts
│   ├── seed/
│   ├── services/
│   ├── scenarios/
│   └── failure-simulator/
├── shells/
│   ├── authenticated-shell/
│   ├── engagement-shell/
│   └── partner-shell/
├── app.routes.ts
└── app.config.ts
```

---

## 6. Core Shared Types

Implement common branded ID aliases or consistent string IDs.

```ts
export type EntityId = string;
export type IsoDate = string;
export type IsoDateTime = string;
export type TimeZoneId = string;

export interface EntityBase {
  id: EntityId;
  createdAt: IsoDateTime;
  createdByUserId: EntityId;
  updatedAt: IsoDateTime;
  updatedByUserId: EntityId;
  version: number;
  isArchived: boolean;
}

export interface TenantScopedEntity extends EntityBase {
  tenantId: EntityId;
}

export interface OrganizationScopedEntity extends TenantScopedEntity {
  organizationId: EntityId;
}

export interface FacilityScopedEntity extends OrganizationScopedEntity {
  facilityId: EntityId;
  facilityProgramId?: EntityId;
}

/**
 * Convenience alias for operational records scoped to one facility and,
 * optionally, one enabled facility program. Do not use this type for Tenant,
 * Organization, Facility, or other entities above the operational level.
 */
export interface ScopedEntity extends OrganizationScopedEntity {
  facilityId?: EntityId;
  facilityProgramId?: EntityId;
}
```

### 6.1 Standard status and severity enums

```ts
export type RecordLifecycleStatus =
  | 'draft'
  | 'ready-for-review'
  | 'submitted'
  | 'approved'
  | 'finalized'
  | 'returned'
  | 'amended'
  | 'archived';

/**
 * Signature is deliberately not a universal lifecycle status. A record may be
 * approved while awaiting signatures, or signed while awaiting internal approval.
 * Finalization evaluates all configured validation, approval, signature, and
 * publication requirements.
 */
export interface SignatureRequirement extends TenantScopedEntity {
  recordType: string;
  recordId: EntityId;
  signerType: 'participant' | 'guardian' | 'employee' | 'provider' | 'partner';
  requiredSignerPersonId?: EntityId;
  requiredRoleCode?: string;
  status: 'pending' | 'signed' | 'declined' | 'expired' | 'waived';
  requestedAt: IsoDateTime;
  signedAt?: IsoDateTime;
  signatureDocumentId?: EntityId;
  attestationTextVersion?: string;
}

export type Severity =
  | 'informational'
  | 'normal'
  | 'important'
  | 'urgent'
  | 'critical';

export type SyncStatus =
  | 'local-only'
  | 'pending'
  | 'syncing'
  | 'synced'
  | 'failed'
  | 'conflict'
  | 'rejected';

export type DraftSourceType =
  | 'manual'
  | 'voice-dictation'
  | 'voice-command'
  | 'ai-generated'
  | 'ai-assisted'
  | 'document-extraction'
  | 'import'
  | 'integration'
  | 'template-copy'
  | 'prior-record-copy';
```

---

## 7. Company, Organization, and Facility Models

```ts
export interface Tenant extends EntityBase {
  name: string;
  code: string;
  subscriptionTier: 'standard' | 'premium' | 'enterprise';
  defaultTimeZone: TimeZoneId;
  active: boolean;
}

export interface Organization extends TenantScopedEntity {
  legalName: string;
  dbaName?: string;
  taxIdentifierMasked: string;
  providerIdentifiers: ProviderIdentifier[];
  address: Address;
  phone: string;
  active: boolean;
}

export type FacilityType =
  | 'aba-clinic'
  | 'adult-day-center'
  | 'group-home'
  | 'residential-facility'
  | 'home-community-service-area'
  | 'employment-community-hub'
  | 'transportation-depot'
  | 'administrative-office'
  | 'multi-service-care-center'
  | 'virtual-operating-facility';

export interface Facility extends TenantScopedEntity {
  organizationId: EntityId;
  name: string;
  code: string;
  facilityType: FacilityType;
  address?: Address;
  serviceAreaDescription?: string;
  regionTags: string[];
  timeZone: TimeZoneId;
  capacity?: number;
  operatingHours: OperatingHours[];
  enabledFacilityProgramIds: EntityId[];
  templateInstallationId: EntityId;
  active: boolean;
}

/**
 * Internal program record used when one facility runs multiple care programs.
 * Normal users navigate Company → Facility and select a program workspace;
 * FacilityProgram is not exposed as another mandatory hierarchy level.
 */
export interface FacilityProgram extends TenantScopedEntity {
  organizationId: EntityId;
  facilityId: EntityId;
  name: string;
  programType: ProgramType;
  edition: CareEdition;
  capabilityPacks: CapabilityPack[];
  capacity?: number;
  billingProviderOrganizationId?: EntityId;
  templateInstallationId: EntityId;
  active: boolean;
}

export type ProgramType =
  | 'aba-clinic'
  | 'aba-home-community'
  | 'adult-day'
  | 'senior-wellness'
  | 'memory-support'
  | 'idd-day-hab'
  | 'community-hab'
  | 'community-participation'
  | 'personal-assistance'
  | 'vocational-training'
  | 'service-coordination'
  | 'group-home'
  | 'supported-living'
  | 'home-care'
  | 'respite'
  | 'supported-employment'
  | 'transportation';
```

The prototype shall display the hierarchy as `Tenant/Company → Facility`. Every facility belongs to one active organization for a given effective period. Programs are enabled within the facility and selected as workspaces rather than exposed as a required hierarchy level.

## 8. User, Role, and Access Models

```ts
export interface ApplicationUser extends EntityBase {
  personId: EntityId;
  username: string;
  email: string;
  displayName: string;
  active: boolean;
  mfaEnabled: boolean;
  preferredDensity: 'comfortable' | 'compact' | 'dense';
  defaultContextId?: EntityId;
}

export interface TenantMembership extends TenantScopedEntity {
  userId: EntityId;
  accountType: 'internal' | 'family' | 'participant' | 'partner';
  status: 'invited' | 'active' | 'suspended' | 'expired' | 'revoked';
  defaultOrganizationId?: EntityId;
  invitedAt?: IsoDateTime;
  acceptedAt?: IsoDateTime;
  effectiveFrom: IsoDateTime;
  effectiveTo?: IsoDateTime;
}

export interface RoleDefinition extends EntityBase {
  code: string;
  name: string;
  description: string;
  roleType: 'system' | 'industry-template' | 'customer';
  permissionCodes: PermissionCode[];
}

export interface UserRoleAssignment extends TenantScopedEntity {
  tenantMembershipId: EntityId;
  userId: EntityId;
  roleId: EntityId;
  organizationId?: EntityId;
  facilityId?: EntityId;
  facilityProgramId?: EntityId;
  effectiveFrom: IsoDate;
  effectiveTo?: IsoDate;
  primary: boolean;
  sensitivityScopes: DataSensitivity[];
}

export interface Delegation extends EntityBase {
  fromUserId: EntityId;
  toUserId: EntityId;
  roleOrResponsibilityCode: string;
  scope: AccessScope;
  effectiveFrom: IsoDateTime;
  effectiveTo: IsoDateTime;
  reason: string;
  approvedByUserId?: EntityId;
  active: boolean;
}

export interface CaseAccessGrant extends EntityBase {
  userId: EntityId;
  caseType: string;
  caseId: EntityId;
  permissionCodes: PermissionCode[];
  expiresAt?: IsoDateTime;
}
```

Define an explicit `PermissionCode` union with at least:

- Company/organization/facility view/manage
- People view/edit/merge
- Intake view/create/edit/decide
- Plans view/edit/approve/sign
- Scheduling view/edit/override
- Service delivery start/edit/submit/sign/review
- ABA clinical edit/review
- Transportation dispatch/drive/manage fleet
- Medication profile/administer/review/order
- Workforce view/manage roles/manage credentials
- Incident report/triage/investigate/reportability/close
- CAPA create/manage/verify/close
- Billing view/manage/submit/adjust
- Compliance configure/attest/audit
- Family access manage
- Partner manage/assign/reconcile
- Documents view/upload/download/legal hold
- Reports view/export/design
- AI use/admin
- Configuration view/edit/publish

---

## 9. Person and Relationship Models

```ts
export interface Person extends EntityBase {
  tenantId: EntityId;
  legalFirstName: string;
  legalLastName: string;
  preferredName?: string;
  dateOfBirth?: IsoDate;
  photoUrl?: string;
  pronouns?: string;
  languageCodes: string[];
  phones: ContactPoint[];
  emails: ContactPoint[];
  addresses: Address[];
  externalIdentifiers: ExternalIdentifier[];
  alerts: PersonAlert[];
  deceased?: boolean;
}

export interface PersonRelationship extends EntityBase {
  tenantId: EntityId;
  subjectPersonId: EntityId;
  relatedPersonId: EntityId;
  relationshipType: RelationshipType;
  effectiveFrom: IsoDate;
  effectiveTo?: IsoDate;
  legalAuthority: LegalAuthority;
  allowedInformationCategories: InformationCategory[];
  maySign: boolean;
  mayPay: boolean;
  mayPickup: boolean;
  sourceDocumentIds: EntityId[];
}

export interface ProgramEnrollment extends ScopedEntity {
  personId: EntityId;
  facilityId: EntityId;
  facilityProgramId: EntityId;
  status: 'pending' | 'active' | 'on-hold' | 'transferred' | 'discharged';
  admissionDate?: IsoDate;
  effectiveFrom: IsoDate;
  effectiveTo?: IsoDate;
  primaryPayerId?: EntityId;
  careTeamUserIds: EntityId[];
  transportationProfileId?: EntityId;
  currentPlanId?: EntityId;
}
```

Implement contact, authority, alert, information-category, duplicate-match, and merge-audit models.

---

## 10. Intake, Assessment, and Plan Models

```ts
export interface IntakeCase extends ScopedEntity {
  personId: EntityId;
  requestedFacilityIds: EntityId[];
  requestedProgramTypes: ProgramType[];
  referralSourceId?: EntityId;
  ownerUserId: EntityId;
  stageCode: string;
  status: 'open' | 'waiting' | 'waitlisted' | 'approved' | 'declined' | 'closed';
  severity: Severity;
  requestedStartDate?: IsoDate;
  payerIds: EntityId[];
  checklistItemIds: EntityId[];
  assessmentIds: EntityId[];
  documentRequirementIds: EntityId[];
  workflowInstanceId: EntityId;
}

export interface Assessment extends ScopedEntity {
  personId: EntityId;
  enrollmentId?: EntityId;
  templateVersionId: EntityId;
  assessmentType: string;
  status: RecordLifecycleStatus;
  assessorUserId: EntityId;
  answers: AssessmentAnswer[];
  scoreResults: AssessmentScoreResult[];
  effectiveDate?: IsoDate;
  reviewDueDate?: IsoDate;
  draftId?: EntityId;
}

export interface CarePlan extends ScopedEntity {
  personId: EntityId;
  enrollmentId: EntityId;
  planType: 'aba-treatment-plan' | 'service-plan' | 'isp' | 'care-plan' | 'behavior-support-plan' | 'safety-plan';
  status: RecordLifecycleStatus;
  versionNumber: number;
  effectiveFrom?: IsoDate;
  effectiveTo?: IsoDate;
  goalIds: EntityId[];
  requiredSignerRelationshipIds: EntityId[];
  signatureIds: EntityId[];
  reviewDueDate?: IsoDate;
  draftId?: EntityId;
}

export interface PlanGoal extends EntityBase {
  planId: EntityId;
  title: string;
  description: string;
  category: string;
  status: 'planned' | 'active' | 'mastered' | 'on-hold' | 'discontinued';
  measurementType?: string;
  targetDate?: IsoDate;
  responsibleRoleCodes: string[];
  interventionIds: EntityId[];
}
```

---

## 11. Service, Scheduling, and Delivery Models

```ts
export interface ServiceDefinition extends ScopedEntity {
  code: string;
  displayName: string;
  programType: ProgramType;
  unitType: 'minute' | 'hour' | 'day' | 'session' | 'trip' | 'mile' | 'unit';
  deliverySettings: ServiceSetting[];
  defaultDurationMinutes?: number;
  requiresAuthorization: boolean;
  requiresAttendance: boolean;
  requiresEvv: boolean;
  requiredCredentialCodes: string[];
  requiredDocumentationTemplateId?: EntityId;
  billingMappings: BillingCodeMapping[];
  effectiveFrom: IsoDate;
  effectiveTo?: IsoDate;
}

export interface ScheduledService extends ScopedEntity {
  enrollmentId: EntityId;
  personId: EntityId;
  serviceDefinitionId: EntityId;
  startAt: IsoDateTime;
  endAt: IsoDateTime;
  timeZone: TimeZoneId;
  assignedStaffUserIds: EntityId[];
  supervisorUserId?: EntityId;
  serviceAddressId?: EntityId;
  serviceSetting: ServiceSetting;
  roomOrResourceIds: EntityId[];
  authorizationId?: EntityId;
  transportationRequired: boolean;
  status: 'draft' | 'scheduled' | 'uncovered' | 'confirmed' | 'cancelled' | 'completed';
  recurrenceSeriesId?: EntityId;
  warningCodes: string[];
}

export interface ServiceDelivery extends ScopedEntity {
  scheduledServiceId?: EntityId;
  enrollmentId: EntityId;
  personId: EntityId;
  serviceDefinitionId: EntityId;
  actualStartAt?: IsoDateTime;
  actualEndAt?: IsoDateTime;
  staffUserIds: EntityId[];
  serviceSetting: ServiceSetting;
  serviceAddressId?: EntityId;
  attendanceStatus: AttendanceStatus;
  evvEventIds: EntityId[];
  documentationIds: EntityId[];
  planGoalIds: EntityId[];
  authorizationId?: EntityId;
  claimReadiness: ClaimReadinessStatus;
  blockingReasons: ClaimBlockingReason[];
  status: RecordLifecycleStatus;
}

export interface EvvEvent extends ScopedEntity {
  serviceDeliveryId: EntityId;
  eventType: 'clock-in' | 'clock-out' | 'correction';
  originalTimestamp: IsoDateTime;
  correctedTimestamp?: IsoDateTime;
  locationType: 'home' | 'community' | 'facility' | 'other';
  latitude?: number;
  longitude?: number;
  captureMethod: 'gps' | 'telephony' | 'manual' | 'offline';
  correctionReason?: string;
  approvedByUserId?: EntityId;
  aggregatorStatus: 'not-required' | 'pending' | 'accepted' | 'rejected';
}
```

Implement `ScheduleAvailability`, `ScheduleConflict`, `CandidateRecommendation`, `RecurringSchedule`, `RoomResource`, `AttendanceEvent`, `ServiceDocumentation`, and `Signature`.

---

## 12. ABA Models

```ts
export interface AbaProgram extends ScopedEntity {
  personId: EntityId;
  carePlanId: EntityId;
  title: string;
  programType: 'skill-acquisition' | 'behavior-reduction';
  operationalDefinition?: string;
  status: 'draft' | 'active' | 'mastered' | 'maintenance' | 'on-hold' | 'discontinued';
  measurementType: AbaMeasurementType;
  promptHierarchyId?: EntityId;
  masteryCriteria: MasteryCriteria;
  reinforcementPlan?: string;
  instruction: string;
  effectiveFrom: IsoDate;
  effectiveTo?: IsoDate;
  targetIds: EntityId[];
}

export interface AbaTarget extends EntityBase {
  abaProgramId: EntityId;
  name: string;
  instruction?: string;
  status: 'baseline' | 'active' | 'mastered' | 'generalization' | 'maintenance' | 'archived';
  effectiveFrom: IsoDate;
  effectiveTo?: IsoDate;
  sortOrder: number;
}

export interface AbaDataPoint extends ScopedEntity {
  serviceDeliveryId: EntityId;
  personId: EntityId;
  programId: EntityId;
  targetId?: EntityId;
  observedAt: IsoDateTime;
  measurementType: AbaMeasurementType;
  value: number | string | boolean;
  promptLevel?: string;
  trialOutcome?: 'correct' | 'incorrect' | 'prompted' | 'no-response';
  note?: string;
}

export interface ProtocolModification extends ScopedEntity {
  personId: EntityId;
  abaProgramId: EntityId;
  changedByUserId: EntityId;
  effectiveFrom: IsoDateTime;
  reason: string;
  changeSummary: string;
  requiredAcknowledgmentUserIds: EntityId[];
  acknowledgedUserIds: EntityId[];
  status: RecordLifecycleStatus;
}

export interface SupervisionRequirement extends ScopedEntity {
  subjectUserId: EntityId;
  supervisorUserId?: EntityId;
  periodStart: IsoDate;
  periodEnd: IsoDate;
  requiredMinutes: number;
  completedMinutes: number;
  requirementType: 'rbt' | 'trainee-fieldwork' | 'client-specific' | 'organizational';
}
```

Define all ABA measurement types, prompt levels, mastery criteria, session data summary, graph series, parent training, and treatment integrity/IOA models.

---

## 13. Adult Day, Memory, IDD, Home Care Models

```ts
export interface DailyCareObservation extends ScopedEntity {
  personId: EntityId;
  enrollmentId: EntityId;
  observedAt: IsoDateTime;
  category: 'adl' | 'cognition' | 'behavior' | 'nutrition' | 'hydration' | 'sleep' | 'continence' | 'mobility' | 'skin' | 'other';
  valueCode?: string;
  narrative?: string;
  baselineComparison: 'expected' | 'improved' | 'declined' | 'unknown';
  followUpRequired: boolean;
  source: DraftSourceType;
}

export interface ActivitySession extends ScopedEntity {
  title: string;
  activityType: string;
  startAt: IsoDateTime;
  endAt: IsoDateTime;
  roomId?: EntityId;
  staffUserIds: EntityId[];
  capacity: number;
  participantIds: EntityId[];
  status: 'planned' | 'in-progress' | 'completed' | 'cancelled';
}

export interface ActivityParticipation extends ScopedEntity {
  activitySessionId: EntityId;
  personId: EntityId;
  attendance: 'participated' | 'partial' | 'refused' | 'absent';
  engagementLevel?: 'low' | 'moderate' | 'high';
  assistanceLevel?: string;
  goalIds: EntityId[];
  narrative?: string;
}

export interface ResidentialShift extends ScopedEntity {
  facilityId: EntityId;
  startAt: IsoDateTime;
  endAt: IsoDateTime;
  assignedUserIds: EntityId[];
  residentIds: EntityId[];
  handoffId?: EntityId;
  status: 'planned' | 'active' | 'handoff-pending' | 'completed';
}

export interface PersonalFundsAccount extends ScopedEntity {
  personId: EntityId;
  currentBalance: number;
  currencyCode: string;
  lastReconciledAt?: IsoDateTime;
  transactionIds: EntityId[];
}

export interface HomeCareTask extends ScopedEntity {
  enrollmentId: EntityId;
  personId: EntityId;
  taskType: 'adl' | 'iadl' | 'medication-reminder' | 'meal' | 'mobility' | 'community' | 'other';
  title: string;
  instructions: string;
  required: boolean;
  completionStatus: 'pending' | 'completed' | 'refused' | 'not-applicable' | 'exception';
  completionNote?: string;
}
```

Implement meal, hydration, life-story, baseline profile, shift handoff, community activity, household expense, visit exception, and mileage models.

---

## 14. Transportation Models

```ts
export interface TransportationProfile extends ScopedEntity {
  personId: EntityId;
  required: boolean;
  serviceModel: 'internal' | 'partner' | 'family' | 'mixed';
  pickupAddressId?: EntityId;
  dropOffAddressId?: EntityId;
  alternateAddressIds: EntityId[];
  pickupWindowStart?: string;
  pickupWindowEnd?: string;
  mobilityNeeds: string[];
  wheelchairRequired: boolean;
  transferAssistance: string;
  aideRequired: boolean;
  maximumRideMinutes?: number;
  authorizedHandoffRelationshipIds: EntityId[];
  safetyInstructions?: string;
  payerAuthorizationId?: EntityId;
}

export interface Vehicle extends ScopedEntity {
  code: string;
  make: string;
  model: string;
  year: number;
  vinMasked: string;
  licensePlate: string;
  standardSeatCapacity: number;
  wheelchairCapacity: number;
  totalOccupantCapacity: number;
  accessibilityFeatures: string[];
  status: 'available' | 'assigned' | 'maintenance' | 'out-of-service';
  assignedFacilityId?: EntityId;
  odometer: number;
  documentIds: EntityId[];
}

export interface RouteTemplate extends ScopedEntity {
  name: string;
  daysOfWeek: number[];
  routeType: 'morning' | 'return' | 'outing' | 'individual';
  depotFacilityId?: EntityId;
  stopTemplateIds: EntityId[];
  defaultVehicleId?: EntityId;
  defaultDriverUserId?: EntityId;
  effectiveFrom: IsoDate;
  effectiveTo?: IsoDate;
}

export interface RouteRun extends ScopedEntity {
  routeTemplateId?: EntityId;
  serviceDate: IsoDate;
  plannedDepartureAt: IsoDateTime;
  actualDepartureAt?: IsoDateTime;
  driverUserId?: EntityId;
  aideUserIds: EntityId[];
  vehicleId?: EntityId;
  stopIds: EntityId[];
  passengerAssignmentIds: EntityId[];
  status: 'draft' | 'ready' | 'dispatched' | 'in-progress' | 'completed' | 'cancelled' | 'interrupted';
  delayMinutes: number;
  exceptionCodes: string[];
}

export interface RouteStop extends ScopedEntity {
  routeRunId: EntityId;
  sequence: number;
  stopType: 'pickup' | 'dropoff' | 'depot' | 'destination';
  address: Address;
  plannedAt: IsoDateTime;
  actualAt?: IsoDateTime;
  status: 'pending' | 'arrived' | 'completed' | 'skipped' | 'failed';
}

export interface PassengerAssignment extends ScopedEntity {
  routeRunId: EntityId;
  personId: EntityId;
  pickupStopId: EntityId;
  dropoffStopId: EntityId;
  status: 'assigned' | 'boarded' | 'no-show' | 'dropped-off' | 'cancelled';
  handoffRecordId?: EntityId;
}
```

Implement inspection, maintenance, fuel/mileage, driver qualification, handoff, transportation authorization, vendor trip offer, and trip billing models.

---

## 15. Medication and Pharmacy Models

```ts
export interface MedicationProfile extends ScopedEntity {
  personId: EntityId;
  medicationName: string;
  strength: string;
  route: string;
  indication?: string;
  prescriberName?: string;
  pharmacyPartnerId?: EntityId;
  effectiveFrom: IsoDate;
  effectiveTo?: IsoDate;
  active: boolean;
}

export interface MedicationOrder extends ScopedEntity {
  personId: EntityId;
  medicationProfileId: EntityId;
  dose: string;
  route: string;
  frequency: string;
  scheduledTimes: string[];
  prn: boolean;
  effectiveFrom: IsoDate;
  effectiveTo?: IsoDate;
  orderStatus: 'draft' | 'pending-approval' | 'active' | 'discontinued';
  sourceDocumentId?: EntityId;
}

export interface MedicationAdministration extends ScopedEntity {
  personId: EntityId;
  medicationOrderId: EntityId;
  scheduledAt: IsoDateTime;
  administeredAt?: IsoDateTime;
  administeredByUserId?: EntityId;
  status: 'due' | 'administered' | 'refused' | 'omitted' | 'late' | 'held';
  doseConfirmed?: string;
  note?: string;
  prnReason?: string;
  prnEffectiveness?: string;
  incidentId?: EntityId;
}

export interface PharmacyRequest extends ScopedEntity {
  partnerId: EntityId;
  personId: EntityId;
  requestType: 'new-order' | 'refill' | 'change' | 'discontinue' | 'clarification' | 'delivery' | 'missing-medication';
  status: 'draft' | 'sent' | 'acknowledged' | 'processing' | 'ready' | 'delivered' | 'failed' | 'cancelled';
  medicationOrderId?: EntityId;
  messageThreadId: EntityId;
  dueAt?: IsoDateTime;
}
```

Implement delivery reconciliation, controlled count, pharmacy discrepancy, and inventory models.

---

## 16. Workforce Models

```ts
export interface EmployeeProfile extends ScopedEntity {
  personId: EntityId;
  employeeNumber: string;
  employmentType: 'employee' | 'contractor' | 'agency' | 'volunteer' | 'intern';
  jobTitle: string;
  homeFacilityId?: EntityId;
  eligibleFacilityIds: EntityId[];
  eligibleFacilityProgramIds: EntityId[];
  supervisorUserId?: EntityId;
  hireDate: IsoDate;
  terminationDate?: IsoDate;
  status: 'onboarding' | 'active' | 'leave' | 'restricted' | 'terminated';
}

export interface CredentialRequirement extends ScopedEntity {
  code: string;
  name: string;
  applicableRoleCodes: string[];
  applicableServiceDefinitionIds: EntityId[];
  applicablePayerIds: EntityId[];
  renewalMonths?: number;
  blockingBehavior: 'none' | 'warning' | 'approval-required' | 'block';
}

export interface EmployeeCredential extends ScopedEntity {
  employeeProfileId: EntityId;
  requirementId: EntityId;
  credentialNumberMasked?: string;
  issuer?: string;
  effectiveFrom?: IsoDate;
  expiresOn?: IsoDate;
  verificationStatus: 'pending' | 'verified' | 'rejected' | 'expired';
  documentId?: EntityId;
}
```

Implement availability, time off, competency, training, supervision event, time entry, mileage, and agency relationship.

---

## 17. Incident, CAPA, and Compliance Models

```ts
export interface Incident extends ScopedEntity {
  incidentNumber: string;
  incidentType: string;
  occurredAt?: IsoDateTime;
  occurredAddressId?: EntityId;
  involvedPersonIds: EntityId[];
  involvedUserIds: EntityId[];
  partnerId?: EntityId;
  severity: Severity;
  status: 'draft' | 'reported' | 'triage' | 'investigation' | 'reportability-review' | 'capa' | 'closure-review' | 'closed';
  immediateAction?: string;
  reporterUserId: EntityId;
  ownerUserId?: EntityId;
  reportabilityStatus: 'not-reviewed' | 'not-reportable' | 'reportable' | 'uncertain';
  regulatoryDueAt?: IsoDateTime;
  draftId?: EntityId;
}

export interface Investigation extends ScopedEntity {
  incidentId?: EntityId;
  complaintId?: EntityId;
  investigatorUserId: EntityId;
  timelineEvents: InvestigationTimelineEvent[];
  witnessStatementIds: EntityId[];
  evidenceDocumentIds: EntityId[];
  contributingFactors: string[];
  rootCauseAnalysisId?: EntityId;
  findings: string;
  status: RecordLifecycleStatus;
}

export interface Capa extends TenantScopedEntity {
  organizationId?: EntityId;
  capaNumber: string;
  sourceType: 'incident' | 'complaint' | 'audit' | 'survey' | 'security' | 'quality-trend' | 'partner';
  sourceId: EntityId;
  title: string;
  problemStatement: string;
  severity: Severity;
  scopeDescription: string;
  scopeLevel: 'company' | 'organization' | 'facility-set' | 'facility-program' | 'partner';
  affectedFacilityIds: EntityId[];
  affectedFacilityProgramIds?: EntityId[];
  rollupPolicy: 'all-required-actions-verified' | 'weighted-progress' | 'manual-corporate-review';
  localActionRequired: boolean;
  immediateContainment?: string;
  rootCauseAnalysisId?: EntityId;
  actionIds: EntityId[];
  effectivenessCriteria: string;
  effectivenessReviewDueAt?: IsoDateTime;
  effectivenessOutcome?: 'effective' | 'partially-effective' | 'ineffective' | 'insufficient-evidence' | 'extended-monitoring';
  ownerUserId: EntityId;
  status: 'draft' | 'review' | 'approved' | 'implementation' | 'effectiveness-review' | 'closed' | 'reopened';
}

export interface CapaAction extends FacilityScopedEntity {
  capaId: EntityId;
  actionType: 'corrective' | 'preventive' | 'containment';
  title: string;
  ownerUserId: EntityId;
  dueAt: IsoDateTime;
  status: 'not-started' | 'in-progress' | 'blocked' | 'completed' | 'verified';
  evidenceDocumentIds: EntityId[];
  reviewerUserId?: EntityId;
}

export interface CapaFacilityRollup {
  capaId: EntityId;
  facilityId: EntityId;
  facilityProgramId?: EntityId;
  totalActions: number;
  completedActions: number;
  verifiedActions: number;
  overdueActions: number;
  progressPercent: number;
}

export interface ComplianceRequirement extends ScopedEntity {
  code: string;
  title: string;
  authorityType: 'regulatory' | 'payer' | 'license' | 'accreditation' | 'organization-policy' | 'vendor-suggestion';
  sourceReference: string;
  applicabilitySummary: string;
  effectiveFrom: IsoDate;
  effectiveTo?: IsoDate;
  customerDecision: 'suggested' | 'under-review' | 'accepted' | 'modified' | 'rejected' | 'confirmed' | 'superseded';
  controlDescription: string;
  evidenceType: string;
  ownerUserId?: EntityId;
}
```

Implement complaint, root-cause, audit, finding, risk register, obligation/calendar, attestation, and evidence packet models.

---

## 18. Authorization and Billing Models

```ts
export interface Payer extends EntityBase {
  tenantId: EntityId;
  name: string;
  payerType: 'commercial' | 'medicaid' | 'waiver' | 'private-pay' | 'grant' | 'contract';
  active: boolean;
}

export interface Authorization extends ScopedEntity {
  personId: EntityId;
  enrollmentId: EntityId;
  payerId: EntityId;
  authorizationNumberMasked: string;
  effectiveFrom: IsoDate;
  effectiveTo: IsoDate;
  serviceLimits: AuthorizationServiceLimit[];
  status: 'draft' | 'pending' | 'active' | 'exhausted' | 'expired' | 'denied' | 'cancelled';
  renewalWorkflowInstanceId?: EntityId;
  documentIds: EntityId[];
}

export interface AuthorizationServiceLimit {
  serviceDefinitionId: EntityId;
  approvedUnits: number;
  scheduledUnits: number;
  deliveredUnits: number;
  billableUnits: number;
  submittedUnits: number;
  paidUnits: number;
  unitType: string;
  settingRestrictions: ServiceSetting[];
}

export interface Claim extends ScopedEntity {
  claimNumber: string;
  payerId: EntityId;
  personId: EntityId;
  serviceDeliveryIds: EntityId[];
  totalAmount: number;
  status: 'draft' | 'ready' | 'submitted' | 'accepted' | 'rejected' | 'denied' | 'paid' | 'adjusted';
  filingDeadline?: IsoDate;
  submissionIds: EntityId[];
  paymentIds: EntityId[];
  denialIds: EntityId[];
}

export interface ClaimDenial extends ScopedEntity {
  claimId: EntityId;
  denialCode: string;
  category: string;
  description: string;
  receivedAt: IsoDateTime;
  appealDeadline?: IsoDate;
  ownerUserId?: EntityId;
  status: 'open' | 'research' | 'appeal-draft' | 'appealed' | 'overturned' | 'upheld' | 'closed';
}
```

Implement invoice, statement, payment, adjustment, billing hold, claim submission, remittance, vendor expense, and accounting export models.

---

## 19. Documents, Communication, Notifications, and Partner Models

```ts
export interface DocumentRecord extends ScopedEntity {
  ownerEntityType: string;
  ownerEntityId: EntityId;
  category: string;
  title: string;
  originalFileName: string;
  objectKey: string;
  contentType: string;
  sizeBytes: number;
  checksum: string;
  sensitivity: DataSensitivity;
  versionNumber: number;
  uploadStatus: 'draft' | 'local' | 'uploading' | 'quarantine' | 'scanning' | 'available' | 'rejected' | 'storage-unavailable';
  retentionUntil?: IsoDate;
  legalHold: boolean;
  expiresOn?: IsoDate;
}

export interface SecureMessageThread extends ScopedEntity {
  contextEntityType: string;
  contextEntityId: EntityId;
  subject: string;
  participantUserIds: EntityId[];
  participantPartnerRelationshipIds: EntityId[];
  sensitivity: DataSensitivity;
  lastMessageAt?: IsoDateTime;
  status: 'open' | 'resolved' | 'archived';
}

export interface SecureMessage extends ScopedEntity {
  threadId: EntityId;
  senderUserId: EntityId;
  body: string;
  status: 'draft' | 'sent' | 'delivered' | 'read' | 'acknowledged' | 'failed';
  sentAt?: IsoDateTime;
  attachmentDocumentIds: EntityId[];
  sourceType: DraftSourceType;
}

export interface NotificationInstance extends ScopedEntity {
  recipientUserId: EntityId;
  notificationType: string;
  severity: Severity;
  title: string;
  secureSummary: string;
  lockScreenSummary: string;
  relatedEntityType?: string;
  relatedEntityId?: EntityId;
  taskId?: EntityId;
  status: 'queued' | 'delivered' | 'opened' | 'acknowledged' | 'resolved' | 'escalated' | 'failed';
  dueAt?: IsoDateTime;
  routingReasons: string[];
}

export interface PartnerOrganization extends EntityBase {
  tenantId?: EntityId;
  name: string;
  partnerType: 'pharmacy' | 'transportation' | 'laboratory' | 'physician' | 'staffing' | 'equipment' | 'meal-vendor' | 'payer' | 'clearinghouse' | 'other';
  serviceAreaDescription: string;
  active: boolean;
}

export interface PartnerRelationship extends TenantScopedEntity {
  partnerOrganizationId: EntityId;
  customerOrganizationIds: EntityId[];
  facilityIds: EntityId[];
  facilityProgramIds?: EntityId[];
  serviceCodes: string[];
  effectiveFrom: IsoDate;
  effectiveTo?: IsoDate;
  contractStatus: 'draft' | 'active' | 'suspended' | 'expired' | 'terminated';
  accessPolicyId: EntityId;
  rateScheduleId?: EntityId;
  slaDefinitionId?: EntityId;
}

export interface PartnerServiceRequest extends ScopedEntity {
  partnerRelationshipId: EntityId;
  requestType: string;
  contextEntityType: string;
  contextEntityId: EntityId;
  offeredAt?: IsoDateTime;
  dueAt?: IsoDateTime;
  status: 'draft' | 'offered' | 'accepted' | 'rejected' | 'clarification' | 'in-progress' | 'completed' | 'cancelled' | 'failed';
  assignedPartnerUserId?: EntityId;
  messageThreadId: EntityId;
}
```

Implement delivery/read receipts, attachment access, reminder sequence, on-call schedule, partner credential, contract, SLA, invoice, performance metric, and integration transaction.

---

## 20. Configuration, Workflow, Work Item, and AI Models

```ts
export interface CustomizationTemplate extends EntityBase {
  tenantId?: EntityId;
  name: string;
  templateType: 'vendor-industry' | 'vendor-operating-model' | 'customer-master' | 'facility-variant' | 'sandbox';
  edition: CareEdition;
  capabilityPacks: CapabilityPack[];
  currentVersionId: EntityId;
  ownerType: 'vendor' | 'customer';
  status: 'draft' | 'published' | 'superseded' | 'archived';
}

export interface CustomizationTemplateVersion extends EntityBase {
  templateId: EntityId;
  versionNumber: number;
  changeSummary: string;
  effectiveFrom?: IsoDate;
  configuration: CustomizationConfiguration;
  status: 'draft' | 'review' | 'approved' | 'published' | 'superseded';
}

export interface EffectiveConfigurationSnapshot extends EntityBase {
  tenantId: EntityId;
  organizationId: EntityId;
  facilityId: EntityId;
  facilityProgramId?: EntityId;
  sourceTemplateVersionIds: EntityId[];
  snapshotHash: string;
  configuration: EffectiveUiConfiguration;
  effectiveFrom: IsoDate;
}

export interface WorkflowInstance extends ScopedEntity {
  workflowDefinitionCode: string;
  workflowVersion: number;
  contextEntityType: string;
  contextEntityId: EntityId;
  currentStageCode: string;
  ownerUserId?: EntityId;
  status: 'active' | 'waiting' | 'completed' | 'cancelled';
  taskIds: EntityId[];
  startedAt: IsoDateTime;
  completedAt?: IsoDateTime;
}

export interface WorkItem extends ScopedEntity {
  userId?: EntityId;
  assignedRoleCode?: string;
  workItemType: 'task' | 'approval' | 'exception' | 'draft' | 'message' | 'recommendation';
  title: string;
  description: string;
  severity: Severity;
  relatedEntityType: string;
  relatedEntityId: EntityId;
  dueAt?: IsoDateTime;
  ownerUserId?: EntityId;
  status: 'open' | 'in-progress' | 'waiting' | 'resolved' | 'dismissed';
  routingReasons: string[];
  primaryActionCode: string;
}

export interface AiJob extends ScopedEntity {
  taskType: string;
  requestedByUserId: EntityId;
  contextEntityType: string;
  contextEntityId: EntityId;
  status: 'queued' | 'processing' | 'completed' | 'failed' | 'cancelled';
  modelClass: 'slm' | 'llm' | 'statistical' | 'deterministic';
  externalProcessing: boolean;
  outputDraftId?: EntityId;
  startedAt?: IsoDateTime;
  completedAt?: IsoDateTime;
}

export interface Recommendation extends ScopedEntity {
  audienceUserId?: EntityId;
  audienceRoleCode?: string;
  title: string;
  factSummary: string;
  impactSummary: string;
  statisticalSignal?: string;
  aiSuggestion?: string;
  severity: Severity;
  confidence: 'low' | 'medium' | 'high';
  relatedEntityIds: EntityId[];
  suggestedOwnerUserId?: EntityId;
  status: 'new' | 'accepted' | 'modified' | 'assigned' | 'snoozed' | 'dismissed' | 'incorrect' | 'resolved';
}
```

Implement compiled form schema, navigation definition, feature entitlement, notification policy, workflow definition/stage/transition, task, approval, draft envelope, field provenance, sync operation, and analytics fact models.

---

## 21. Mock Database

### 21.1 Database contract

```ts
export interface MockDatabase {
  tenants: Tenant[];
  organizations: Organization[];
  facilities: Facility[];
  facilityPrograms: FacilityProgram[];
  people: Person[];
  relationships: PersonRelationship[];
  users: ApplicationUser[];
  tenantMemberships: TenantMembership[];
  roles: RoleDefinition[];
  userRoleAssignments: UserRoleAssignment[];
  delegations: Delegation[];
  employeeProfiles: EmployeeProfile[];
  employeeCredentials: EmployeeCredential[];
  enrollments: ProgramEnrollment[];
  intakes: IntakeCase[];
  assessments: Assessment[];
  carePlans: CarePlan[];
  planGoals: PlanGoal[];
  signatureRequirements: SignatureRequirement[];
  services: ServiceDefinition[];
  schedules: ScheduledService[];
  deliveries: ServiceDelivery[];
  evvEvents: EvvEvent[];
  documents: DocumentRecord[];
  abaPrograms: AbaProgram[];
  abaTargets: AbaTarget[];
  abaDataPoints: AbaDataPoint[];
  observations: DailyCareObservation[];
  activities: ActivitySession[];
  activityParticipation: ActivityParticipation[];
  residentialShifts: ResidentialShift[];
  personalFunds: PersonalFundsAccount[];
  homeCareTasks: HomeCareTask[];
  transportationProfiles: TransportationProfile[];
  vehicles: Vehicle[];
  routeTemplates: RouteTemplate[];
  routeRuns: RouteRun[];
  routeStops: RouteStop[];
  passengerAssignments: PassengerAssignment[];
  medications: MedicationProfile[];
  medicationOrders: MedicationOrder[];
  administrations: MedicationAdministration[];
  pharmacyRequests: PharmacyRequest[];
  incidents: Incident[];
  investigations: Investigation[];
  capas: Capa[];
  capaActions: CapaAction[];
  capaFacilityRollups: CapaFacilityRollup[];
  complianceRequirements: ComplianceRequirement[];
  payers: Payer[];
  authorizations: Authorization[];
  claims: Claim[];
  denials: ClaimDenial[];
  partners: PartnerOrganization[];
  partnerRelationships: PartnerRelationship[];
  partnerRequests: PartnerServiceRequest[];
  messageThreads: SecureMessageThread[];
  messages: SecureMessage[];
  notifications: NotificationInstance[];
  templates: CustomizationTemplate[];
  templateVersions: CustomizationTemplateVersion[];
  configurationSnapshots: EffectiveConfigurationSnapshot[];
  workflows: WorkflowInstance[];
  workItems: WorkItem[];
  aiJobs: AiJob[];
  recommendations: Recommendation[];
}
```

### 21.2 Persistence

- Initial seed loads from deterministic factories.
- Persist mutations to IndexedDB/local storage abstraction.
- Provide `Reset Demo Data` in a development-only menu.
- Provide scenario snapshots such as `Normal Day`, `Transportation Crisis`, `Authorization Risk`, `Incident Review`, `Offline Sync Backlog`.
- Never embed real credentials or real health information.

### 21.3 Repository behavior

Create generic low-level mock repository only for storage primitives. Business services remain explicit.

Repository features:

- Query with filter/sort/pagination
- Optimistic version check
- Transaction-like batch mutation through cloned state/commit
- Change events
- Artificial latency
- Configurable errors
- Idempotency key handling

Provide selectable prototype latency profiles:

| Profile | Simulated delay | Purpose |
|---|---:|---|
| Fast | 50–150 ms | Normal local behavior |
| Normal | 150–400 ms | Expected responsive interaction |
| Slow | 800–1,500 ms | Skeletons, optimistic UI, and autosave feedback |
| Degraded | 2–5 seconds | Timeout, retry, and dependency-health behavior |
| Failure | Error or timeout | Recovery and graceful degradation |

These profiles validate user experience under latency; they do not prove the production API p95 targets in File 01.

---

## 22. Required Mock Services

Implement explicit interfaces and mock implementations:

### Platform

- `AuthService`
- `CurrentUserService`
- `AccessEvaluationService`
- `ContextService`
- `EntitlementService`
- `ConfigurationService`
- `TerminologyService`
- `DraftService`
- `AuditService`
- `ClockService`
- `FeatureFlagService`

### Functional

- `OrganizationService`
- `PersonService`
- `RelationshipService`
- `IntakeService`
- `AssessmentService`
- `CarePlanService`
- `ServiceCatalogService`
- `SchedulingService`
- `EligibilityRecommendationService`
- `ServiceDeliveryService`
- `EvvService`
- `AbaClinicalService`
- `AdultDayService`
- `IddResidentialService`
- `HomeCareService`
- `TransportationService`
- `MedicationService`
- `WorkforceService`
- `CredentialService`
- `IncidentService`
- `CapaService`
- `ComplianceService`
- `AuthorizationService`
- `BillingService`
- `PartnerService`
- `SecureCommunicationService`
- `NotificationService`
- `DocumentService`
- `KnowledgeService`
- `AnalyticsService`

### Optional providers

- `AiGatewayService`
- `VoiceCommandService`
- `RealtimeEventService`
- `OfflineSyncService`
- `BackblazeStorageAdapter` mock
- `PartnerIntegrationAdapter` mock

### Service behavior requirement

Every command method shall:

1. Resolve current user and context.
2. Revalidate permission and scope.
3. Validate record version.
4. Apply deterministic business rules.
5. Persist mutation.
6. Create audit event.
7. Create/update work items.
8. Publish mock domain/realtime events.
9. Return structured result.

---

## 23. Authentication Personas

Provide a demo sign-in selector, not a password form, for prototype convenience.

Required personas:

1. **Raj Mehta — Development Demo Navigator (Prototype Only)**
   - Can explicitly switch among the three seeded tenant memberships so one login can tour the prototype.
   - Visibly marked `DEMO ONLY`; this is not a production role and does not establish cross-tenant standing authority.
   - Within the currently selected tenant, receives owner/administrator/analytics/configuration permissions appropriate to that tenant’s demo scenario.

2. **Maria Lopez — Multi-Role Adult Day Manager**
   - Center administrator, intake coordinator, transportation dispatcher, compliance reviewer, billing viewer across selected facilities.

3. **Dr. Maya Patel — ABA Clinical Director**
   - BCBA, clinical director, treatment-plan approver, supervision manager across ABA facilities.

4. **Sarah Nguyen — RBT**
   - Mobile ABA sessions and notes; limited client scope.

5. **James Carter — IDD Program Director**
   - Day/residential operations, incident triage, staffing, family communication.

6. **Tanya Brooks — DSP**
   - Mobile shift/community services; no billing access.

7. **Luis Ramirez — Transportation Driver**
   - Today’s assigned route only.

8. **Angela Reed — Central Biller**
   - Cross-facility authorizations, claim readiness, claims/denials; limited clinical content.

9. **Elaine Carter — Family/Guardian**
   - Emily Carter: clinical, scheduling, signature, and billing authority.
   - Noah Carter: scheduling, transportation, and secure-message authority only; no billing or treatment-plan signature authority.

10. **David Chen — Pharmacy Partner User**
    - CareRx Demo Pharmacy fulfillment coordinator.
    - Pharmacy requests, deliveries, discrepancies, and contextual messages only.

11. **Nina Foster — Transportation Partner Dispatcher**
    - Reliable Mobility Transport dispatcher.
    - Offered/accepted vendor trips, driver/vehicle assignment, delay updates, and contextual messages only.

Each persona must demonstrate different navigation and data visibility.

---

## 24. Required Guards

Implement functional guards:

- `authGuard`
- `accountActiveGuard`
- `contextGuard`
- `featureEntitlementGuard(featureCode)`
- `permissionGuard(permissionCode)`
- `workspaceGuard(workspaceCode)`
- `familyRelationshipGuard`
- `partnerRelationshipGuard`
- `desktopRequiredGuard`
- `draftSafetyGuard`

`draftSafetyGuard` normally allows navigation when autosave succeeded. It warns only when local save failed, conflict is unresolved, or action cannot be safely preserved.

Record access must also be checked inside page facades after data load.

---

## 25. Required Directives and Pipes

- `hasPermission`
- `hasFeature`
- `inEdition`
- `canActOnRecord`
- `sensitiveContent`
- `desktopOnlyHint`
- `term` pipe/directive for semantic terminology
- Local date/time and time-zone pipes
- Status/severity display pipes
- Safe display masking pipe

---

## 26. Required Route Tree

```text
/auth/demo-sign-in

/app/work
  /tasks
  /approvals
  /exceptions
  /drafts
  /recommendations
  /calendar

/app/company
  /overview
  /facilities
  /organizations
  /facilities/new
  /facilities/:facilityId/setup
  /facilities/:facilityId/programs

/app/facilities/:facilityId/people
  /participants
  /participants/:personId
  /participants/:personId/relationships
  /participants/:personId/timeline
  /duplicate-review/:matchId

/app/facilities/:facilityId/intake
  /new
  /:intakeId
  /:intakeId/forms
  /:intakeId/documents
  /:intakeId/decision
  /waitlist

/app/facilities/:facilityId/plans
  /assessments
  /assessments/:assessmentId
  /plans/:planId
  /goals/:goalId
  /review-queue

/app/facilities/:facilityId/scheduling
  /daily
  /weekly
  /uncovered
  /capacity
  /availability

/app/facilities/:facilityId/delivery
  /attendance
  /service/:deliveryId
  /evv-exceptions
  /notes/:documentationId
  /note-review
  /claim-readiness/:deliveryId

/app/facilities/:facilityId/aba
  /dashboard
  /clients/:personId/clinical
  /programs/:programId
  /sessions/:deliveryId/data
  /graphs/:personId
  /protocol-changes
  /supervision
  /parent-training

/app/facilities/:facilityId/adult-day
  /today
  /check-in
  /activities
  /meals
  /memory-support
  /care-conferences

/app/facilities/:facilityId/idd
  /dashboard
  /outcomes/:personId
  /community-service/:deliveryId

/app/facilities/:facilityId/residential
  /house
  /shift/:shiftId
  /handoff/:handoffId
  /personal-funds/:personId
  /visitors-outings

/app/facilities/:facilityId/home-care
  /dashboard
  /visits
  /visit/:deliveryId
  /exceptions
  /mileage

/app/facilities/:facilityId/transport
  /dispatch
  /route-templates
  /route-runs/:routeRunId
  /driver/:routeRunId
  /handoff/:passengerAssignmentId
  /vehicles
  /vehicles/:vehicleId
  /qualifications
  /billing
  /performance

/app/facilities/:facilityId/medication
  /dashboard
  /person/:personId
  /pass
  /orders/:orderId
  /pharmacy-requests
  /deliveries/:requestId
  /controlled-count

/app/workforce
  /staff
  /staff/:employeeId
  /roles/:employeeId
  /credentials
  /availability
  /time-review
  /delegation

/app/facilities/:facilityId/incidents
  /new
  /:incidentId
  /:incidentId/triage
  /:incidentId/investigation
  /:incidentId/reportability
  /complaints
  /capa
  /capa/:capaId
  /capa/:capaId/root-cause
  /capa/:capaId/effectiveness

/app/facilities/:facilityId/compliance
  /dashboard
  /profile
  /requirements
  /calendar
  /evidence
  /audits
  /findings
  /risks

/app/facilities/:facilityId/billing
  /authorizations
  /authorizations/:authorizationId
  /renewals/:authorizationId
  /claim-readiness
  /claim-batches
  /claims
  /claims/:claimId
  /denials/:denialId
  /private-pay
  /vendor-expenses

/app/facilities/:facilityId/communication
  /notifications
  /messages
  /messages/:threadId
  /preferences
  /on-call

/app/facilities/:facilityId/documents
  /center
  /:documentId

/app/facilities/:facilityId/knowledge
  /center
  /:documentId
  /rag-assistant (entitlement guarded)

/app/facilities/:facilityId/partners
  /directory
  /:partnerRelationshipId
  /requests/:requestId
  /invoices
  /performance
  /integrations

/app/facilities/:facilityId/analytics
  /morning-brief
  /dashboard
  /reports
  /report-designer (desktop required)
  /exports

/app/facilities/:facilityId/configuration
  /setup
  /templates
  /templates/:templateId
  /guided
  /effective-inspector
  /preview
  /validate
  /publish

/app/facilities/:facilityId/admin
  /users
  /roles
  /entitlements
  /integrations
  /notification-policies

/app/facilities/:facilityId/operations
  /health
  /jobs
  /integration-failures
  /mobile-sync
  /audit

/family/home
/family/schedule
/family/transportation
/family/forms
/family/updates
/family/messages
/family/billing
/family/access
/family/feedback

/partner/home
/partner/requests
/partner/requests/:requestId
/partner/messages
/partner/documents
/partner/invoices
/partner/incidents-capa
/partner/users
```

Routes may share page components where sensible, but all destinations shall render functional content.

---

## 27. Required Design-System Components

Implement and document Storybook-like demo routes or a development component gallery for:

- `cp-page-header`
- `cp-summary-strip`
- `cp-filter-toolbar`
- `cp-data-grid`
- `cp-mobile-record-list`
- `cp-split-workspace`
- `cp-detail-drawer`
- `cp-record-header`
- `cp-status-badge`
- `cp-alert-banner`
- `cp-work-item-list`
- `cp-exception-card`
- `cp-form-grid`
- `cp-field-shell`
- `cp-draft-status`
- `cp-sticky-action-bar`
- `cp-empty-state`
- `cp-error-panel`
- `cp-loading-skeleton`
- `cp-offline-indicator`
- `cp-timeline`
- `cp-secure-thread`
- `cp-context-selector`
- `cp-command-palette`
- `cp-confirm-action`
- `cp-ai-draft-review`
- `cp-voice-command-confirmation`
- `cp-responsive-record-list`

All feature pages shall compose these components.

---

## 28. Required Functional Workflows

### 28.1 Template-first organization setup

1. Sign in as Raj Mehta using the visibly development-only demo navigator.
2. Open configuration setup.
3. Select one of the predefined templates.
4. Answer guided questions.
5. Add capability packs.
6. Preview as different roles and devices.
7. Validate dependencies and conflicts.
8. Publish to a demo facility and selected program workspace.
9. Context navigation changes to reflect the template.
10. Effective configuration inspector explains each value.

### 28.2 Multi-role My Work

1. Sign in as Maria Lopez.
2. Show one consolidated list containing intake review, transportation gap, incident approval, billing exception, and compliance task.
3. Each item identifies company/facility/program.
4. No duplicate notification/task appears despite several routing roles.
5. Open and resolve items without role switching.
6. Switch workspace only for deeper specialized work.

### 28.3 ABA intake to first session

1. Create or open ABA referral.
2. Reuse existing person/guardian or create draft.
3. Upload diagnostic/insurance mock documents.
4. Complete screening and eligibility.
5. Schedule assessment.
6. Create draft treatment plan and goals.
7. Add authorization.
8. Assign RBT based on eligibility recommendation.
9. Schedule first session.
10. Start mobile session, enter target data, dictate note, review AI draft, submit.
11. Claim readiness changes after signature.

### 28.4 Adult day daily journey

1. Open Daily Operations.
2. See expected participants and routes.
3. Mark route passenger boarded/arrived.
4. Check participant in.
5. Record medication refusal and create incident draft.
6. Record meal intake and activity participation.
7. Family receives privacy-safe update.
8. Check out with authorized pickup PIN.

### 28.5 IDD residential shift

1. DSP opens shift mobile workspace.
2. Review handoff and tasks.
3. Record community activity and goal progress offline.
4. Record personal-funds purchase with receipt draft.
5. Sync later and resolve a simulated conflict.
6. Complete shift handoff; next staff acknowledges.

### 28.6 Transportation disruption

1. Open dispatch board.
2. Route has missing driver/vehicle conflict.
3. View eligible replacements with explanation.
4. Assign replacement.
5. Push update appears to active route/driver and family timeline.
6. Driver records a no-show and a delay.
7. Handoff is completed with PIN/signature.
8. Performance metrics update.

### 28.7 Pharmacy partner workflow

1. Medication refill request is created as draft.
2. User reviews and sends securely.
3. Pharmacy partner logs in and accepts.
4. Partner updates processing/ready/delivered.
5. Center reconciles delivery and records discrepancy if selected.
6. Secure contextual messages remain linked.

### 28.8 Incident and CAPA

1. Frontline user voice-creates a fall incident draft.
2. Required missing fields are highlighted.
3. Urgent preliminary alert routes to supervisor.
4. Supervisor triages and assigns investigator.
5. Investigator uses guided root-cause builder.
6. CAPA draft is created with actions.
7. Actions are completed with evidence.
8. Effectiveness reviewer closes or reopens.

### 28.9 Authorization and claim readiness

1. Open authorization dashboard.
2. Review future sessions affected by expiring authorization.
3. Start renewal workflow.
4. Claim readiness queue shows services blocked by note/EVV/credential.
5. Resolve blockers through direct links.
6. Generate mock claim batch asynchronously.
7. Simulate denial and create AI-assisted appeal draft.

### 28.10 Family portal

1. Elaine switches between two dependents.
2. Confirm appointment for one.
3. View transportation ETA for another.
4. Sign a plan document where authorized.
5. Upload a document.
6. Send secure scheduling message.
7. Financial access differs by dependent/relationship.

### 28.11 Offline draft and sync

1. Enable simulated offline mode.
2. Create/edit a service note or incident.
3. Show local save state.
4. Attach a local photo/document.
5. Reconnect and sync.
6. Simulate one conflict and guide resolution.
7. Preserve audit/provenance.

### 28.12 Overnight analytics

1. Run `Generate Morning Brief` development action.
2. Deterministic facts and statistical signals populate.
3. AI suggestion is visually separate.
4. Accepting a recommendation creates a draft task.
5. Dismissing/marking incorrect updates recommendation status.

---

## 29. Mock Rule and Validation Requirements

### 29.1 Scheduling eligibility

Implement deterministic checks for:

- Availability overlap
- Credential expiry
- Program eligibility
- Service qualification
- Payer enrollment flag
- Authorization date/units
- Room/resource conflict
- Vehicle/driver conflict
- Overtime threshold
- Supervision requirement

Return structured reasons and candidate ranking.

### 29.2 Claim readiness

A service becomes ready only when configured prerequisites are satisfied. Seed different blockers:

- Draft note
- Missing signature
- EVV rejected
- Expired authorization
- Unqualified staff
- Time mismatch
- Missing plan linkage

### 29.3 Separation of duties

Enforce examples:

- EVV correction requester cannot approve same correction.
- Incident reporter cannot final-close serious incident.
- Personal-funds transaction creator cannot reconcile it.
- Claim adjustment creator cannot approve it.

### 29.4 Draft behavior

- Required fields do not block draft save.
- Submit validates.
- AI/voice content marked by source.
- Finalized content becomes immutable.

### 29.5 Notification routing

- Deduplicate same user reached by multiple roles.
- Group related overdue notes.
- Critical alerts require acknowledgment.
- Simulate push failure and SMS/in-app fallback.

### 29.6 Partner access

Partner service returns only assigned customer relationship, request, and minimum necessary person fields.

### 29.7 Family access

Relationship authority and information category determine each page/field/action.

---

## 30. Offline and Failure Simulation

Provide a development toolbar restricted to demo admin with toggles:

- Offline
- Slow network
- Save failure
- Conflict on next save
- Backblaze unavailable
- Document malware rejection
- AI unavailable
- AI slow
- Push delivery failure
- SMS delivery failure
- Partner API unavailable
- EVV aggregator rejection
- Overnight analytics stale

Every affected screen shall degrade accurately and preserve core work.

---

## 31. Document/Backblaze Mock

`MockBackblazeStorageAdapter` shall simulate:

```text
requestUpload → local/pending → uploading → quarantine
→ scanning → available
```

Features:

- Progress
- Failure/retry
- Malware-rejected test file
- Storage-unavailable queue
- Short-lived mock download token
- Private object key generation
- Versioning
- Legal hold preventing purge

No actual Backblaze credentials are used in the prototype.

---

## 32. AI and Voice Mock

### 32.1 AI jobs

Simulate queued/processing/completed/failed states. Use deterministic fixture outputs based on scenario and input hash.

### 32.2 AI draft examples

- ABA session note from data
- Incident summary
- CAPA action suggestions
- Family message
- Denial appeal
- Morning brief

### 32.3 Voice

Browser microphone integration is optional for the prototype; a text-based `Simulate Voice Input` control is mandatory so workflows are testable everywhere.

Interpret commands into typed payloads and show risk-level confirmation.

### 32.4 AI audit

Record task type, model class, source records, external-processing mock flag, output draft, and user edits.

---

## 33. Real-Time Simulation

Use mock event bus with timed events for:

- Route status
- New urgent work item
- Family confirmation
- Pharmacy acknowledgment
- Document scan completion
- Claim batch completion
- AI job completion
- Mobile sync completion

Only active relevant workspace subscribers update.

---

## 34. Responsive Requirements

Every page component must specify a mobile implementation.

Required viewport tests:

- 390×844
- 768×1024
- 1366×768
- 1920×1080

At desktop routine lists show at least 15 rows. Phone routine lists show at least 5 meaningful items where content permits.

Complex pages:

- Weekly scheduler: phone exception/agenda equivalent.
- Report designer: desktop-required message with saved report view available.
- Template visual comparison: mobile view-only summary; desktop editing.

---

## 35. Seed Data Integration

Use the exact organization/facility/persona definitions in `06_Three_Organizations_and_Extensive_Dummy_Data.md`.

Seed generator shall:

- Use fixed random seed.
- Produce stable IDs.
- Generate internally consistent references.
- Validate counts and foreign keys.
- Generate dates relative to a fixed demo date, with a `MockClockService` allowing scenario time travel.
- Include normal, warning, urgent, error, empty, and historical records.

---

## 36. Required Tests

### 36.1 Unit

- Access composition
- Multi-scope role resolution
- Terminology resolution
- Template configuration selection
- Draft autosave and checkpoint
- Conflict detection
- Scheduling eligibility
- Claim readiness
- Notification deduplication
- Family/partner field filtering
- AI risk confirmation

### 36.2 Component

- Compact page header
- Data grid desktop/mobile
- Draft status
- Work item list
- Context selector
- Secure thread
- AI review
- Voice confirmation
- Form validation summary

### 36.3 E2E

Implement E2E for all workflows in Section 28.

### 36.4 Accessibility

- Automated axe checks on representative pages.
- Keyboard-only route through My Work, list, drawer, form, submit.
- Focus restoration after drawer/dialog.

### 36.5 Visual

Snapshots of each page archetype at required viewports and density modes.

---

## 37. Work Packages and Implementation Gates

The AI coding agent shall maintain a machine-readable running state file using `IMPLEMENTATION_STATE.md`. It shall record the current work package, completed routes/components, models/services added, seed scenarios implemented, tests added, deviations, deferred decisions, and prerequisites for the next package. Freeform session notes alone are not sufficient.

### WP1 — Foundation and design system

- Angular workspace
- Strict config
- Tokens
- Shells
- Archetype components
- Component gallery
- Responsive baseline

Acceptance: No oversized UI; visual tests pass.

### WP2 — Mock database and seed framework

- Correct tenant/company, organization-association, and facility scope model
- Tenant membership model
- Entity contracts
- Mock repository
- Deterministic generator
- Persistence/reset
- Mock clock and latency profiles

Acceptance: Seed validation passes and all foreign references resolve.

### WP3 — Authentication, tenant context, and multi-role access

- Demo sign-in
- Development-only cross-tenant demo navigator
- Tenant membership switching
- Personas
- Role/permission evaluator
- Context selector
- Guards/directives
- My Work

Acceptance: Maria sees consolidated roles without duplicate tasks; unrelated tenant data is cleared and inaccessible after tenant switching.

### Human Review Gate A — Required before WP4

A human reviewer shall approve:

- Design tokens and archetypes
- Scope hierarchy and tenant isolation
- Tenant membership and demo-navigator boundary
- Effective permission composition
- Mock persistence and draft strategy
- My Work projection and deduplication
- Build, lint, accessibility baseline, and seed referential integrity

Downstream work shall not continue until blocking findings are corrected.

### WP4 — Organization and configuration templates

- Company/facility/program-workspace pages
- Template library/questionnaire
- Preview/inspector/validation/publish

Acceptance: Applying a template changes navigation, features, and compiled configuration.

### WP5A — Person and relationship workspace

- Shared person identity
- Duplicate detection/merge demo
- Participant workspace
- Guardian/family/partner relationships
- Signature authority and information-category access

### WP5B — Intake, waitlist, and enrollment

- Intake pipeline/wizard
- Industry-specific intake templates
- Waitlist
- Enrollment and transfer

### WP5C — Assessments, care/treatment plans, and signatures

- Assessment editor
- Plan/goals editor
- Approval workflow
- Separate signature requirements/events
- Finalization validation

Acceptance for WP5A–WP5C: ABA and adult-day intake differ by template; Elaine’s two dependent relationships enforce different authority.

### WP6 — Scheduling and service delivery

- Daily/weekly/exception scheduler
- Eligibility recommendation
- Attendance/EVV
- Note drafts/review
- Claim readiness

### Human Review Gate B — Required before WP7

Approve person/enrollment semantics, intake and plan workflows, signature behavior, scheduling eligibility, service-delivery aggregate, drafts, and claim-readiness projection.

### WP7 — Industry workspaces

- ABA
- Adult day/memory
- IDD/residential
- Home care

Acceptance: Each feels industry-native and uses the expanded ProgramType taxonomy consistently.

### WP8A — Transportation

- Dispatch/driver/handoff/fleet
- Internal and partner transportation
- Family status updates

### WP8B — Medication and pharmacy

- Medication profile/pass
- Pharmacy request/delivery/discrepancy
- David Chen partner workflow

### WP9 — Workforce and credentials

- Staff workspace
- Multi-role assignment
- Credentials
- Time review/delegation

### WP10 — Incidents, CAPA, and compliance

- Incident quick report/triage/investigation
- CAPA/root cause/effectiveness
- Company-level CAPA with per-facility actions and roll-up
- Compliance profile/calendar/evidence

### Human Review Gate C — Required before WP11

Approve industry-native behavior, transportation and medication safety flows, credential enforcement, incident/CAPA scope and effectiveness, and compliance suggestion ownership.

### WP11 — Billing and authorizations

- Authorization dashboard/renewal
- Readiness/claims/denials/private pay/vendor expenses

### WP12A — Family and participant portal

- Dependent switching
- Relationship-specific authority
- Reminders, signatures, transportation, billing, and secure messages

### WP12B — Partner portal and secure communication

- Partner tenant memberships and relationships
- Pharmacy and transportation partner users
- Requests/assignments/messages/documents/invoice exceptions
- Nina Foster and David Chen scenarios

### WP13A — Documents and storage resilience

- Backblaze mock
- Quarantine/scan/availability state
- Storage outage and queued upload

### WP13B — AI, voice, and analytics

- AI jobs/drafts
- Voice simulation
- Morning brief/recommendations
- Reports/exports

### WP14 — Offline, failure modes, and hardening

- Sync queue/conflicts
- Dependency failure toolbar
- Accessibility
- Performance/latency-profile UX
- Full E2E

### Human Review Gate D — Final acceptance

Approve billing, portals, partner isolation, secure communication, document failure handling, AI/voice draft controls, mobile/offline behavior, accessibility, visual density, and complete E2E coverage.

After every work package:

1. Build.
2. Run unit/component tests.
3. Run lint.
4. Run affected E2E.
5. Fix all errors.
6. Update `IMPLEMENTATION_STATE.md` with structured inventory and deviations.
7. Confirm prerequisites before beginning the next work package.

---

## 38. Prototype Definition of Done

The prototype is complete only when:

- All required routes render functional pages.
- Three organizations and all facilities exist.
- All 11 required demo personas work.
- Multi-role permissions are seamless and audited.
- Industry editions display native terminology/screens.
- Template-first setup affects the UI.
- All meaningful entry autosaves.
- Offline/failure simulations preserve data.
- Transportation, medication, incidents/CAPA, family, and partner workflows work.
- Secure communication is contextual and permission-filtered.
- AI/voice creates drafts with review.
- Claim readiness and authorization scenarios work.
- Mobile/desktop layouts pass acceptance.
- No placeholder-only core screens remain.
- Unit, E2E, accessibility, visual, and build checks pass.

---

## 39. Final Instruction to the AI Coding Agent

This build contract is optimized for Codex but shall remain portable to another capable AI coding agent. Implement the prototype as a coherent working product, not a slideware dashboard. Use sensible explicit implementations, keep domain logic out of components, preserve all state transitions, and make each user persona capable of completing realistic work.

Do not reduce scope by replacing required pages with generic JSON viewers, TODO text, empty cards, or noninteractive mockups. When a repeated pattern exists, build a reusable framework component; when an industry workflow is genuinely different, build an industry-native page.
