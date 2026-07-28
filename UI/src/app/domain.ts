export type EntityId = string;
export type Severity = 'informational' | 'normal' | 'important' | 'urgent' | 'critical';
export type Density = 'comfortable' | 'compact' | 'dense';
export type CareEdition = 'aba' | 'adult-day' | 'idd-hcbs' | 'home-care' | 'residential' | 'shared';

export interface LookType {
  id: EntityId;
  code: string;
  name: string;
  description: string;
  locked: boolean;
}

export interface LookupValue {
  id: EntityId;
  lookTypeId: EntityId;
  code: string;
  label: string;
  sortOrder: number;
  active: boolean;
  parentLookupValueId?: EntityId;
  metadata?: Record<string, string | number | boolean>;
}

export interface Tenant {
  id: EntityId;
  name: string;
  code: string;
  subscriptionTier: 'standard' | 'premium' | 'enterprise';
  defaultTimeZone: string;
  active: boolean;
}

export interface Organization {
  id: EntityId;
  tenantId: EntityId;
  legalName: string;
  dbaName?: string;
  phone: string;
  email: string;
  taxIdentifierMasked: string;
  active: boolean;
}

export interface Facility {
  id: EntityId;
  tenantId: EntityId;
  organizationId: EntityId;
  name: string;
  code: string;
  lifecycleStatus: 'draft' | 'approved' | 'active' | 'suspended';
  facilityType: string;
  primaryAdministrator?: string;
  address?: string;
  serviceAreaDescription?: string;
  regionTags: string[];
  timeZone: string;
  capacity: number;
  active: boolean;
  licenseNumber?: string;
  medicaidProviderId?: string;
  npi?: string;
  accreditation?: string;
  goLiveDate?: string;
  operatingHours?: string;
  localContactName?: string;
  localContactPhone?: string;
  transportationEnabled?: boolean;
  medicationEnabled?: boolean;
  enabledFacilityProgramIds: EntityId[];
  templateInstallationId: EntityId;
}

export interface FacilityProgram {
  id: EntityId;
  tenantId: EntityId;
  organizationId: EntityId;
  facilityId: EntityId;
  name: string;
  programType: string;
  edition: CareEdition;
  capabilityPacks: string[];
  capacity: number;
  active: boolean;
}

export interface Persona {
  id: EntityId;
  displayName: string;
  tenantIds: EntityId[];
  defaultTenantId: EntityId;
  roleSummary: string;
  density: Density;
  demoOnly?: boolean;
}

export interface Participant {
  id: EntityId;
  tenantId: EntityId;
  facilityId: EntityId;
  facilityProgramId: EntityId;
  identifier: string;
  legalName: string;
  preferredName: string;
  age: number;
  primaryPayer: string;
  status: 'active' | 'pending' | 'on-hold' | 'discharged';
  authRisk: Severity;
  alerts: string[];
  nextServiceAt: string;
  familyContact: string;
  transportation: string;
  planStatus: string;
}

export interface WorkItem {
  id: EntityId;
  tenantId: EntityId;
  facilityId?: EntityId;
  facilityProgramId?: EntityId;
  title: string;
  type: 'task' | 'approval' | 'exception' | 'draft' | 'message' | 'recommendation';
  severity: Severity;
  due: string;
  owner: string;
  context: string;
  whyItMatters: string;
  action: string;
  routingReasons: string[];
  status: 'open' | 'waiting' | 'in-progress' | 'resolved';
}

export interface OperationalRecord {
  id: EntityId;
  tenantId: EntityId;
  facilityId: EntityId;
  personId?: EntityId;
  label: string;
  category: string;
  owner: string;
  status: string;
  severity: Severity;
  dueOrTime: string;
  blockers: string[];
  value?: number;
}

export interface TemplateRecord {
  id: EntityId;
  tenantId: EntityId;
  name: string;
  status: 'draft' | 'published' | 'superseded';
  version: string;
  packs: string[];
  conflicts: string[];
  validationScore: number;
}

export interface TemplateSetupState {
  id: EntityId;
  tenantId: EntityId;
  facilityId: EntityId;
  programId: EntityId;
  selectedTemplateId: EntityId;
  sourceTemplateId?: EntityId;
  draftOrigin: 'template-import' | 'blank';
  draftVersion: number;
  publishedVersion?: number;
  importedAt?: string;
  importedBy?: EntityId;
  answers: TemplateSetupAnswer[];
  availablePacks: string[];
  selectedPacks: string[];
  rolePreview: TemplateRolePreview[];
  devicePreview: TemplateDevicePreview[];
  validationFindings: TemplateValidationFinding[];
  attestedBy?: EntityId;
  publishedAt?: string;
  status: 'draft' | 'validated' | 'published';
  effectiveSummary: string[];
}

export interface TemplateSetupAnswer {
  code: string;
  question: string;
  answer: string;
  required: boolean;
}

export interface TemplateRolePreview {
  role: string;
  permissionCount: number;
  visibleWorkspaces: string[];
  restrictedFields: string[];
}

export interface TemplateDevicePreview {
  device: 'Desktop' | 'Tablet' | 'Phone';
  mode: string;
  enabledActions: string[];
}

export interface TemplateValidationFinding {
  code: string;
  label: string;
  severity: Severity;
  resolved: boolean;
}

export interface IntakeConfigurationState {
  id: EntityId;
  tenantId: EntityId;
  facilityId: EntityId;
  facilityTypeLabel: string;
  intakeTemplate: string;
  sourceTemplateId?: EntityId;
  draftOrigin: 'template-import' | 'blank';
  draftVersion: number;
  publishedVersion?: number;
  publishedAt?: string;
  importedAt?: string;
  importedBy?: EntityId;
  moduleStatus: 'draft' | 'validated' | 'published';
  requiredSections: IntakeRequiredSection[];
  referralChannels: IntakeReferralChannel[];
  requiredDocuments: IntakeRequiredDocument[];
  duplicateRules: IntakeDuplicateRule[];
  stagePolicies: IntakeStagePolicy[];
  routingBundles: IntakeRoutingBundle[];
  waitlistPolicy: IntakeWaitlistPolicy;
  enrollmentPolicy: IntakeEnrollmentPolicy;
  decisionAuthorities: IntakeDecisionAuthority[];
  simulationChecks: IntakeSimulationCheck[];
  validationFindings: IntakeConfigurationFinding[];
  effectiveSummary: string[];
}

export interface IntakeRequiredSection {
  id: EntityId;
  label: string;
  required: boolean;
  applicability: string;
}

export interface IntakeReferralChannel {
  id: EntityId;
  name: string;
  enabled: boolean;
  intakeOwnerRole: string;
  slaHours: number;
}

export interface IntakeRequiredDocument {
  id: EntityId;
  name: string;
  stage: 'referral' | 'eligibility' | 'enrollment';
  required: boolean;
  source: 'family' | 'payer' | 'provider' | 'internal';
}

export interface IntakeDuplicateRule {
  id: EntityId;
  label: string;
  threshold: 'review' | 'hard-stop';
  enabled: boolean;
}

export interface IntakeStagePolicy {
  id: EntityId;
  stage: string;
  ownerRole: string;
  maxAgeHours: number;
  autoAdvance: boolean;
}

export interface IntakeRoutingBundle {
  id: EntityId;
  trigger: string;
  roles: string[];
  escalationHours: number;
}

export interface IntakeWaitlistPolicy {
  prioritizationModel: string;
  holdDays: number;
  overbookPercentage: number;
}

export interface IntakeEnrollmentPolicy {
  revalidateBeforeEnrollment: boolean;
  requireClinicalApproval: boolean;
  requireFinancialClassReview: boolean;
}

export interface IntakeDecisionAuthority {
  id: EntityId;
  decision: string;
  role: string;
  independentReview: boolean;
}

export interface IntakeSimulationCheck {
  id: EntityId;
  name: string;
  status: 'ready' | 'warning' | 'blocked';
  detail: string;
}

export interface IntakeConfigurationFinding {
  code: string;
  label: string;
  severity: Severity;
  resolved: boolean;
}

export interface FailureSimulationState {
  offline: boolean;
  slowNetwork: boolean;
  saveFailure: boolean;
  conflictOnNextSave: boolean;
  backblazeUnavailable: boolean;
  documentMalwareRejection: boolean;
  aiUnavailable: boolean;
  aiSlow: boolean;
  pushDeliveryFailure: boolean;
  smsDeliveryFailure: boolean;
  partnerApiUnavailable: boolean;
  evvAggregatorRejection: boolean;
  overnightAnalyticsStale: boolean;
}

export interface MorningBrief {
  id: EntityId;
  tenantId: EntityId;
  generatedAt?: string;
  status: 'not-generated' | 'generated' | 'stale';
  facts: MorningBriefFact[];
  signals: MorningBriefSignal[];
  recommendations: MorningBriefRecommendation[];
}

export interface MorningBriefFact {
  label: string;
  value: string;
  source: string;
}

export interface MorningBriefSignal {
  label: string;
  value: string;
  direction: 'up' | 'down' | 'flat';
  evidence: string;
}

export interface MorningBriefRecommendation {
  id: EntityId;
  title: string;
  rationale: string;
  riskLevel: Severity;
  status: 'suggested' | 'accepted-as-draft' | 'dismissed' | 'marked-incorrect';
  draftWorkItemId?: EntityId;
}

export interface SecureCommunicationThread {
  id: EntityId;
  tenantId: EntityId;
  facilityId: EntityId;
  participantId: EntityId;
  subject: string;
  audience: 'family' | 'partner' | 'staff';
  recipientName: string;
  recipientAuthority: string;
  preferredChannel: 'push' | 'sms' | 'email' | 'in-app';
  fallbackChannel: 'sms' | 'email' | 'in-app';
  status: 'draft' | 'previewed' | 'queued' | 'delivered' | 'escalated' | 'blocked';
  privacyPreview: string;
  internalContext: string;
  validationFindings: SecureCommunicationFinding[];
  deliveryEvents: SecureCommunicationDeliveryEvent[];
  messages: SecureCommunicationMessage[];
  disclosureAudit: SecureCommunicationDisclosure[];
}

export interface SecureCommunicationFinding {
  code: string;
  label: string;
  severity: Severity;
  resolved: boolean;
}

export interface SecureCommunicationDeliveryEvent {
  at: string;
  channel: string;
  status: 'queued' | 'delivered' | 'failed' | 'fallback' | 'escalated';
  reason: string;
}

export interface SecureCommunicationMessage {
  sender: string;
  body: string;
  at: string;
  draft: boolean;
}

export interface SecureCommunicationDisclosure {
  id: EntityId;
  at: string;
  actorUserId: EntityId;
  channel: string;
  minimumNecessary: boolean;
  recipientAuthority: string;
  contentHash: string;
}

export interface PartnerServiceRequest {
  id: EntityId;
  tenantId: EntityId;
  facilityId: EntityId;
  partnerName: string;
  partnerType: 'pharmacy' | 'transportation' | 'equipment' | 'clearinghouse' | 'staffing';
  assignedPartnerUserId: EntityId;
  participantName: string;
  requestType: string;
  status: 'offered' | 'accepted' | 'clarification-requested' | 'in-progress' | 'reconciled' | 'retry-queued' | 'invoice-exception';
  slaDue: string;
  scopeSummary: string;
  integrationState: 'not-configured' | 'ready' | 'sent' | 'failed' | 'retry-queued' | 'manual-portal';
  invoiceState: 'not-started' | 'pending' | 'matched' | 'exception';
  validationFindings: PartnerRequestFinding[];
  statusHistory: PartnerRequestHistory[];
}

export interface PartnerRequestFinding {
  code: string;
  label: string;
  severity: Severity;
  resolved: boolean;
}

export interface PartnerRequestHistory {
  at: string;
  actor: string;
  action: string;
  note: string;
}

export interface FamilyPortalState {
  id: EntityId;
  tenantId: EntityId;
  familyUserId: EntityId;
  selectedDependentId: EntityId;
  dependents: FamilyDependentAccess[];
}

export interface FamilyDependentAccess {
  participantId: EntityId;
  participantName: string;
  relationship: string;
  authorityStatus: 'active' | 'expired' | 'limited' | 'review-required';
  authorityExpires: string;
  permittedCategories: string[];
  restrictedCategories: string[];
  scheduleStatus: string;
  transportStatus: string;
  pickupAuthority: string;
  signatureQueue: FamilySignatureItem[];
  approvedUpdates: FamilyCareUpdate[];
  billingSummary: string;
  messagesDue: number;
  feedbackDrafts: FamilyFeedbackItem[];
  sharingRequests: FamilySharingRequest[];
}

export interface FamilySignatureItem {
  id: EntityId;
  title: string;
  version: string;
  due: string;
  requiredAuthority: string;
  status: 'due' | 'signed' | 'blocked' | 'pending-review';
  attestedAt?: string;
}

export interface FamilyCareUpdate {
  id: EntityId;
  title: string;
  summary: string;
  approvedBy: string;
  approvedAt: string;
  sourceRecords: string[];
}

export interface FamilyFeedbackItem {
  id: EntityId;
  category: string;
  urgency: Severity;
  details: string;
  status: 'draft' | 'submitted-review' | 'escalated';
  sourceAttribution: string;
  attachmentState: 'none' | 'pending-upload' | 'available';
  trackingId?: string;
}

export interface FamilySharingRequest {
  id: EntityId;
  label: string;
  status: 'active' | 'requested' | 'blocked' | 'expired';
  reason: string;
}

export interface AdminAccessProfile {
  id: EntityId;
  tenantId: EntityId;
  displayName: string;
  email: string;
  status: 'active' | 'invited' | 'suspended' | 'locked';
  roleBundles: string[];
  facilities: string[];
  permissionCount: number;
  mfaStatus: 'required' | 'verified' | 'reset-required';
  lastLogin: string;
  riskFindings: AdminRiskFinding[];
  sessions: AdminSession[];
  pendingRoleChange?: string;
}

export interface AdminRiskFinding {
  code: string;
  label: string;
  severity: Severity;
  resolved: boolean;
}

export interface AdminSession {
  id: EntityId;
  device: string;
  location: string;
  lastSeen: string;
  status: 'active' | 'revoked';
}

export interface ParticipantManagementState {
  id: EntityId;
  tenantId: EntityId;
  selectedParticipantId: EntityId;
  participants: ParticipantWorkspace[];
}

export interface ParticipantWorkspace {
  participantId: EntityId;
  legalName: string;
  identifier: string;
  payer: string;
  status: string;
  duplicateRisk: 'none' | 'review' | 'high';
  relationshipAuthorities: ParticipantRelationshipAuthority[];
  timeline: ParticipantTimelineEvent[];
  mergeCandidates: ParticipantMergeCandidate[];
}

export interface ParticipantRelationshipAuthority {
  id: EntityId;
  personName: string;
  relationship: string;
  authority: string[];
  expires: string;
  status: 'active' | 'expired' | 'review-required';
}

export interface ParticipantTimelineEvent {
  id: EntityId;
  at: string;
  label: string;
  detail: string;
  visibility: 'staff' | 'family-approved' | 'restricted';
}

export interface ParticipantMergeCandidate {
  id: EntityId;
  label: string;
  matchReasons: string[];
  status: 'open' | 'queued-review' | 'merged' | 'rejected';
}

export interface BillingWorkbenchState {
  id: EntityId;
  tenantId: EntityId;
  facilityId: EntityId;
  authorizationCards: BillingAuthorizationCard[];
  claimBlockers: BillingClaimBlocker[];
  denialReviews: BillingDenialReview[];
}

export interface BillingAuthorizationCard {
  id: EntityId;
  participantName: string;
  payer: string;
  service: string;
  unitsRemaining: number;
  unitsAtRisk: number;
  expires: string;
  status: 'active' | 'renewal-needed' | 'expired';
}

export interface BillingClaimBlocker {
  id: EntityId;
  participantName: string;
  claimLabel: string;
  blocker: string;
  value: number;
  status: 'blocked' | 'ready' | 'queued-batch';
}

export interface BillingDenialReview {
  id: EntityId;
  participantName: string;
  denialCode: string;
  rationale: string;
  appealDraft: string;
  status: 'draft' | 'reviewed' | 'queued-submit';
}

export type PermissionCode =
  | 'work.view'
  | 'company.view'
  | 'company.manage'
  | 'people.view'
  | 'people.edit'
  | 'intake.view'
  | 'intake.edit'
  | 'scheduling.view'
  | 'scheduling.edit'
  | 'service.submit'
  | 'transport.dispatch'
  | 'transport.drive'
  | 'medication.review'
  | 'incident.report'
  | 'incident.triage'
  | 'incident.close'
  | 'capa.manage'
  | 'billing.view'
  | 'billing.submit'
  | 'documents.view'
  | 'documents.upload'
  | 'partner.manage'
  | 'family.access'
  | 'reports.view'
  | 'plans.view'
  | 'services.manage'
  | 'workforce.view'
  | 'notifications.manage'
  | 'compliance.view'
  | 'configuration.publish'
  | 'users.manage'
  | 'ai.use';

export interface AccessDecision {
  allowed: boolean;
  permissionCode: PermissionCode;
  authoritySources: string[];
  scope: string;
  restrictions: string[];
  denialReason?: string;
  requiresReauthentication: boolean;
  requiresIndependentApprover: boolean;
}

export interface DraftEnvelope {
  id: EntityId;
  tenantId: EntityId;
  entityType: string;
  entityId?: EntityId;
  ownerUserId: EntityId;
  sourceType: 'manual' | 'voice-command' | 'voice-dictation' | 'ai-generated' | 'document-extraction';
  title: string;
  saveState: 'Saving...' | 'Saved as draft' | 'Waiting to sync' | 'Conflict requires review' | 'Save failed - retrying';
  missingItems: string[];
  syncStatus: 'local-only' | 'pending' | 'synced' | 'failed' | 'conflict';
  updatedAt: string;
  provenance: string[];
}

export interface SyncQueueItem {
  id: EntityId;
  draftId: EntityId;
  tenantId: EntityId;
  ownerUserId: EntityId;
  action: 'create-draft' | 'update-draft' | 'submit-draft';
  status: 'queued' | 'syncing' | 'synced' | 'conflict' | 'failed';
  attempts: number;
  lastError?: string;
  queuedAt: string;
  syncedAt?: string;
}

export interface WorkflowScenario {
  id: EntityId;
  tenantId: EntityId;
  name: string;
  workspace: string;
  currentStep: number;
  steps: string[];
  validationFindings: string[];
  securityFindings: string[];
  mobileMode: 'M-Full' | 'M-Simplified' | 'M-ViewApprove' | 'D-Preferred' | 'D-Required';
}

export interface AuditEvent {
  id: EntityId;
  tenantId: EntityId;
  actorUserId: EntityId;
  action: string;
  recordType: string;
  recordId: EntityId;
  authority: string;
  result: 'allowed' | 'denied' | 'queued' | 'drafted';
  at: string;
  reason: string;
}

export interface WorkflowRun {
  id: EntityId;
  tenantId: EntityId;
  facilityId: EntityId;
  scenarioId: EntityId;
  name: string;
  participantName: string;
  primaryActor: string;
  workspace: string;
  status: 'draft' | 'in-progress' | 'blocked' | 'ready-for-review' | 'complete';
  currentStep: number;
  steps: WorkflowRunStep[];
  artifacts: WorkflowArtifact[];
  validationGates: string[];
  securityGates: string[];
  offlineBehavior: string;
  aiVoiceBehavior: string;
}

export interface WorkflowRunStep {
  label: string;
  owner: string;
  state: 'done' | 'current' | 'blocked' | 'pending';
  action: string;
}

export interface WorkflowArtifact {
  label: string;
  kind: 'draft' | 'document' | 'message' | 'claim' | 'audit' | 'task' | 'recommendation';
  state: string;
}

export interface WorkflowFieldEdit {
  id: EntityId;
  tenantId: EntityId;
  runId: EntityId;
  fieldLabel: string;
  previousValue: string;
  newValue: string;
  actorUserId: EntityId;
  action: 'save-draft' | 'submit';
  at: string;
}

export interface DocumentStorageItem {
  id: EntityId;
  tenantId: EntityId;
  ownerType: 'participant' | 'employee' | 'partner' | 'facility' | 'workflow';
  ownerLabel: string;
  category: string;
  filename: string;
  sensitivity: 'routine' | 'confidential' | 'restricted';
  storageState: 'metadata-draft' | 'queued' | 'uploading' | 'quarantine' | 'scanning' | 'available' | 'rejected' | 'legal-hold';
  version: number;
  objectKey: string;
  retention: string;
  blocker?: string;
}

export interface AiVoiceJob {
  id: EntityId;
  tenantId: EntityId;
  taskType: 'session-note' | 'incident-summary' | 'capa-suggestion' | 'family-message' | 'denial-appeal' | 'morning-brief' | 'voice-command';
  sourceRecord: string;
  status: 'queued' | 'processing' | 'draft-ready' | 'failed' | 'reviewed' | 'rejected';
  riskLevel: 1 | 2 | 3 | 4;
  outputTitle: string;
  provenance: string[];
  requiredReview: string;
  externalProcessing: boolean;
}

export interface MockDatabase {
  lookTypes: LookType[];
  lookupValues: LookupValue[];
  tenants: Tenant[];
  organizations: Organization[];
  facilities: Facility[];
  programs: FacilityProgram[];
  personas: Persona[];
  participants: Participant[];
  workItems: WorkItem[];
  intakes: OperationalRecord[];
  schedules: OperationalRecord[];
  routes: OperationalRecord[];
  medication: OperationalRecord[];
  incidents: OperationalRecord[];
  capas: OperationalRecord[];
  billing: OperationalRecord[];
  documents: OperationalRecord[];
  partners: OperationalRecord[];
  messages: OperationalRecord[];
  analytics: OperationalRecord[];
  plans: OperationalRecord[];
  services: OperationalRecord[];
  workforce: OperationalRecord[];
  notifications: OperationalRecord[];
  compliance: OperationalRecord[];
  templates: TemplateRecord[];
  templateSetups: TemplateSetupState[];
  morningBriefs: MorningBrief[];
  secureThreads: SecureCommunicationThread[];
  partnerRequests: PartnerServiceRequest[];
  familyPortals: FamilyPortalState[];
  adminAccessProfiles: AdminAccessProfile[];
  participantManagement: ParticipantManagementState[];
  billingWorkbenches: BillingWorkbenchState[];
  intakeConfigurations: IntakeConfigurationState[];
  drafts: DraftEnvelope[];
  scenarios: WorkflowScenario[];
  auditEvents: AuditEvent[];
  workflowFieldEdits: WorkflowFieldEdit[];
  workflowRuns: WorkflowRun[];
  storageItems: DocumentStorageItem[];
  aiVoiceJobs: AiVoiceJob[];
}
