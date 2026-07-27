import { Injectable } from '@angular/core';
import { AccessDecision, Facility, MockDatabase, OperationalRecord, Participant, TemplateRecord, WorkItem } from '../../domain';
import { PageFamilyItem } from './page-family.models';
import { ScreenOperationalSpec } from './screen-specs';
import { SpecializedOperationsView } from './specialized-operations-panel.component';

export interface ScreenField {
  label: string;
  value: string;
  required: boolean;
  warning?: string;
}

export type ScreenRecord = Participant | OperationalRecord | WorkItem | TemplateRecord | Facility | Record<string, unknown>;

@Injectable({ providedIn: 'root' })
export class ScreenWorkspaceService {
  recordsForScreen(db: MockDatabase, screen: string, tenantId: string): ScreenRecord[] {
    const source = screen === 'participants' || screen === 'family'
      ? db.participants.filter((x) => x.tenantId === tenantId)
      : screen === 'intake'
        ? db.intakes.filter((x) => x.tenantId === tenantId)
        : screen === 'operations'
          ? db.schedules.filter((x) => x.tenantId === tenantId)
          : screen === 'schedule'
            ? db.schedules.filter((x) => x.tenantId === tenantId)
            : screen === 'transport'
              ? db.routes.filter((x) => x.tenantId === tenantId)
              : screen === 'medication'
                ? db.medication.filter((x) => x.tenantId === tenantId)
                : screen === 'incidents'
                  ? db.incidents.filter((x) => x.tenantId === tenantId)
                  : screen === 'capa'
                    ? db.capas.filter((x) => x.tenantId === tenantId)
                    : screen === 'billing'
                      ? db.billing.filter((x) => x.tenantId === tenantId)
                      : screen === 'documents'
                        ? db.documents.filter((x) => x.tenantId === tenantId)
                        : screen === 'partners'
                          ? db.partners.filter((x) => x.tenantId === tenantId)
                          : screen === 'analytics'
                            ? db.analytics.filter((x) => x.tenantId === tenantId)
                            : screen === 'plans'
                              ? db.plans.filter((x) => x.tenantId === tenantId)
                              : screen === 'services'
                                ? db.services.filter((x) => x.tenantId === tenantId)
                                : screen === 'workforce'
                                  ? db.workforce.filter((x) => x.tenantId === tenantId)
                                  : screen === 'notifications'
                                    ? db.notifications.filter((x) => x.tenantId === tenantId)
                                    : screen === 'compliance'
                                      ? db.compliance.filter((x) => x.tenantId === tenantId)
                                      : screen === 'configuration'
                                        ? db.templates.filter((x) => x.tenantId === tenantId)
                                        : screen === 'company' || screen === 'admin'
                                          ? db.facilities.filter((x) => x.tenantId === tenantId)
                                          : db.workItems.filter((x) => x.tenantId === tenantId);
    return source;
  }

  primaryAction(screen: string): string {
    return ({
      work: 'Resolve Selected',
      company: 'New Facility',
      participants: 'Add Participant',
      intake: 'Create Referral',
      operations: 'Record Attendance',
      schedule: 'Schedule Service',
      transport: 'Assign Driver',
      medication: 'Review Pass',
      incidents: 'Quick Report',
      capa: 'Create CAPA',
      billing: 'Build Claim Batch',
      documents: 'Upload Document',
      partners: 'Send Request',
      family: 'Send Update',
      analytics: 'Generate Brief',
      plans: 'Review Plan',
      services: 'Validate Service',
      workforce: 'Open Credential',
      notifications: 'Review Delivery',
      compliance: 'Build Evidence',
      configuration: 'Validate & Publish',
      admin: 'Preview Access',
    } satisfies Record<string, string>)[screen] ?? 'Open';
  }

  guidedFields(screen: string, context: { tenantCode: string; facilityCode: string; saveState: string; offline: boolean; storageUnavailable: boolean; access: AccessDecision }): ScreenField[] {
    const common: ScreenField[] = [
      { label: 'Tenant scope', value: context.tenantCode, required: true },
      { label: 'Facility scope', value: context.facilityCode, required: true },
      { label: 'Autosave', value: context.saveState, required: true, warning: context.offline ? 'Local-only until sync completes' : undefined },
    ];
    const map: Record<string, ScreenField[]> = {
      intake: [
        { label: 'Referral source', value: 'Family portal / payer document', required: true },
        { label: 'Duplicate check', value: '2 possible matches reviewed', required: true },
        { label: 'Eligibility decision', value: 'Missing diagnostic report', required: true, warning: 'Submit blocked until document is available' },
      ],
      operations: [
        { label: 'Attendance state', value: 'Arrived 71 / Expected 86', required: true },
        { label: 'Medication exception', value: 'John Smith refusal draft', required: true, warning: 'Nurse review required' },
        { label: 'Family update', value: 'Draft privacy preview', required: false },
      ],
      transport: [
        { label: 'Route status', value: 'Route B missing driver', required: true, warning: 'Replacement must pass credential and vehicle checks' },
        { label: 'Family ETA', value: 'Queued push with SMS fallback', required: false },
        { label: 'Handoff', value: 'PIN/signature required', required: true },
      ],
      medication: [
        { label: 'Identity verification', value: 'Photo + DOB confirmed', required: true },
        { label: 'Order status', value: 'Active order; pharmacy clarification open', required: true },
        { label: 'Exception handling', value: 'Refusal reason required', required: true },
      ],
      incidents: [
        { label: 'Immediate safety action', value: 'Captured in quick report', required: true },
        { label: 'Reportability facts', value: 'Missing medical follow-up', required: true, warning: 'Triage cannot close while missing' },
        { label: 'Voice provenance', value: 'Transcript retained with draft', required: true },
      ],
      capa: [
        { label: 'Root cause', value: 'Guided Five Whys in progress', required: true },
        { label: 'Evidence', value: '2 of 4 actions have evidence', required: true, warning: 'Effectiveness review cannot close yet' },
        { label: 'Independent review', value: 'Required by policy', required: true },
      ],
      billing: [
        { label: 'Claim readiness', value: 'Blocked - note / EVV / credential', required: true },
        { label: 'Authorization ledger', value: '32 units remain; 7 sessions affected', required: true },
        { label: 'Appeal draft', value: 'AI-assisted; human submit required', required: false },
      ],
      documents: [
        { label: 'Storage state', value: 'Private object key available', required: true },
        { label: 'Scan status', value: 'Quarantine -> scanning -> available', required: true },
        { label: 'Retention', value: 'Legal hold prevents purge', required: true },
      ],
      partners: [
        { label: 'Partner scope', value: 'Assigned transaction only', required: true },
        { label: 'SLA state', value: 'Clarification due today', required: true },
        { label: 'Minimum necessary', value: 'Rider requirements only; no clinical narrative', required: true },
      ],
      family: [
        { label: 'Dependent authority', value: 'Emily: signature/billing; Noah: scheduling only', required: true },
        { label: 'Privacy preview', value: 'Push text excludes sensitive content', required: true },
        { label: 'Upload', value: 'Document queued if storage unavailable', required: false },
      ],
      configuration: [
        { label: 'Template', value: 'Adult Day with Transportation/Medication/Meals', required: true },
        { label: 'Validation score', value: '91 / 100', required: true },
        { label: 'Attestation', value: 'Required before publish', required: true, warning: 'Reauthentication required' },
      ],
      admin: [
        { label: 'Effective permission preview', value: context.access.allowed ? 'Allowed' : 'Denied', required: true },
        { label: 'High-risk combinations', value: 'Self approval blocked', required: true },
        { label: 'Last admin safeguard', value: 'Enabled', required: true },
      ],
      plans: [
        { label: 'Assessment version', value: 'Current template locked to historical scoring', required: true },
        { label: 'Plan signature gate', value: 'Guardian and internal approval required', required: true, warning: 'Finalization blocks if any signature is stale' },
        { label: 'Goal evidence', value: 'Service notes mapped to plan goals', required: true },
      ],
      services: [
        { label: 'Service definition', value: 'Rate, unit, credential, authorization, and payer mappings present', required: true },
        { label: 'Package conflict', value: 'Transportation + medication overlap reviewed', required: true, warning: 'Publish blocked until conflict resolution' },
        { label: 'Historical reproducibility', value: 'Effective date/version locked', required: true },
      ],
      workforce: [
        { label: 'Credential matrix', value: '7 credentials expiring in 30 days', required: true, warning: 'Scheduling blocks affected staff' },
        { label: 'Delegation scope', value: 'Temporary coverage excludes protected close/submit actions', required: true },
        { label: 'Availability conflict', value: 'Time-off overlaps uncovered services', required: true },
      ],
      notifications: [
        { label: 'Recipient expansion', value: 'One delivery with many role reasons', required: true },
        { label: 'Disclosure audit', value: 'Push text privacy preview passed', required: true },
        { label: 'Fatigue control', value: 'Escalation and digest policies active', required: true },
      ],
      compliance: [
        { label: 'Requirement registry', value: 'Rule version and evidence packet linked', required: true },
        { label: 'Survey response', value: 'Finding owner and due date assigned', required: true, warning: 'Attestation required before closure' },
        { label: 'Risk register', value: 'Accepted risk has reviewer and expiration', required: true },
      ],
    };
    if (screen === 'documents' && context.storageUnavailable) {
      map['documents'][0] = { ...map['documents'][0], value: 'Backblaze unavailable - queued' };
    }
    return [...common, ...(map[screen] ?? [])];
  }

  guidedActions(screen: string): string[] {
    return ({
      work: ['Open grouped work item', 'Resolve low-risk item', 'Require reason for high-risk dismissal'],
      company: ['Compare facilities', 'Open urgent issue', 'Mask sensitive details'],
      participants: ['Open profile', 'Message authorized contact', 'Report incident', 'Upload document'],
      intake: ['Save referral draft', 'Run duplicate check', 'Request missing document', 'Move stage after validation'],
      operations: ['Record attendance', 'Review medication exception', 'Send family update after privacy preview'],
      schedule: ['Check credential', 'Check authorization', 'Rank eligible staff', 'Schedule service'],
      transport: ['View eligible replacements', 'Assign driver', 'Push ETA update', 'Record no-show'],
      medication: ['Verify person/order', 'Record administration/refusal', 'Create incident draft'],
      incidents: ['Quick report', 'Triage', 'Assign investigator', 'Create CAPA draft'],
      capa: ['Build root cause', 'Assign action', 'Attach evidence', 'Run effectiveness review'],
      billing: ['Resolve claim blocker', 'Build batch', 'Simulate denial', 'Review AI appeal draft'],
      documents: ['Create metadata', 'Queue upload', 'Simulate scan', 'Apply legal hold'],
      partners: ['Offer request', 'Accept/clarify', 'Reconcile invoice', 'Open secure thread'],
      family: ['Switch dependent', 'Confirm appointment', 'Sign allowed document', 'Send secure message'],
      analytics: ['Generate morning brief', 'Accept recommendation as draft', 'Mark incorrect with reason'],
      plans: ['Open assessment', 'Edit plan draft', 'Request signature', 'Run plan compliance'],
      services: ['Open service definition', 'Validate payer mapping', 'Compose service package', 'Publish version'],
      workforce: ['Open staff profile', 'Review credential matrix', 'Assign delegation', 'Export payroll review'],
      notifications: ['Review notification', 'Change preference', 'Escalate delivery', 'Open disclosure audit'],
      compliance: ['Open evidence packet', 'Review rule attestation', 'Assign survey response', 'Update risk register'],
      configuration: ['Answer questionnaire', 'Preview role/device', 'Validate conflicts', 'Publish with attestation'],
      admin: ['Preview user access', 'Review toxic combinations', 'Audit action', 'Revoke session'],
    } satisfies Record<string, string[]>)[screen] ?? ['Open record'];
  }

  specializedView(screen: string, records: OperationalRecord[]): SpecializedOperationsView | undefined {
    const screens = ['plans', 'services', 'workforce', 'notifications', 'compliance'];
    if (!screens.includes(screen)) return undefined;
    const statusCount = (needle: string) => records.filter((record) => record.status.toLowerCase().includes(needle)).length;
    const severe = records.filter((record) => record.severity === 'urgent' || record.severity === 'critical').length;
    const blocked = records.filter((record) => record.blockers.length > 0).length;
    const commonLanes = [
      { label: 'Urgent / critical', count: severe, severity: severe > 0 ? 'urgent' : 'normal' },
      { label: 'Validation blockers', count: blocked, severity: blocked > 0 ? 'important' : 'normal' },
    ];
    const map: Record<string, SpecializedOperationsView> = {
      plans: {
        title: 'Assessment and Plan Control Board',
        subtitle: 'SCR-PLAN-001 to SCR-PLAN-007',
        lanes: [
          { label: 'Assessment due', count: statusCount('assessment'), severity: 'important' },
          { label: 'Signature pending', count: statusCount('signature'), severity: 'urgent' },
          { label: 'Goal review', count: statusCount('goal'), severity: 'normal' },
          ...commonLanes,
        ],
        validations: ['Assessment template version is immutable after finalization.', 'Plan finalization requires signature, approval, and goal linkage.', 'Plan compliance queue blocks stale evidence.'],
        securityControls: ['Clinical edits require scoped plan authority.', 'Family signatures expose only allowed relationship context.', 'Audit preserves original plan and amendments.'],
        nextActions: ['Open assessment workspace', 'Request signature', 'Run compliance queue', 'Create amendment'],
      },
      services: {
        title: 'Service Catalog Publishing Board',
        subtitle: 'SCR-SVC-001 to SCR-SVC-003',
        lanes: [
          { label: 'Draft definitions', count: statusCount('draft'), severity: 'important' },
          { label: 'Rate review', count: statusCount('rate'), severity: 'urgent' },
          { label: 'Package conflicts', count: statusCount('conflict'), severity: 'critical' },
          ...commonLanes,
        ],
        validations: ['Unit, rate, credential, authorization, and payer mappings are required.', 'Package composer blocks incompatible capability combinations.', 'Effective versions preserve historical billing reproducibility.'],
        securityControls: ['Service publish requires services.manage.', 'Preview does not alter production definitions.', 'Rate changes are audit-significant configuration records.'],
        nextActions: ['Validate mapping', 'Resolve package conflict', 'Preview effective version', 'Publish service'],
      },
      workforce: {
        title: 'Workforce Credential and Coverage Board',
        subtitle: 'SCR-WF-001 to SCR-WF-008',
        lanes: [
          { label: 'Credential expiring', count: statusCount('credential'), severity: 'urgent' },
          { label: 'Delegation pending', count: statusCount('delegation'), severity: 'important' },
          { label: 'Availability conflict', count: statusCount('availability'), severity: 'critical' },
          ...commonLanes,
        ],
        validations: ['Scheduling blocks expired credentials and invalid staff-service combinations.', 'Delegation cannot include protected close or submit actions.', 'Payroll export waits for time review approval.'],
        securityControls: ['Role assignment changes require independent review for toxic combinations.', 'Last-admin safeguards stay enabled.', 'Credential files remain employee-confidential.'],
        nextActions: ['Open credential matrix', 'Assign coverage', 'Preview effective access', 'Export payroll review'],
      },
      notifications: {
        title: 'Notification and Communication Governance',
        subtitle: 'SCR-NOT-001 to SCR-COM-005',
        lanes: [
          { label: 'Queued delivery', count: statusCount('queued'), severity: 'important' },
          { label: 'Preference conflict', count: statusCount('preference'), severity: 'urgent' },
          { label: 'Disclosure logged', count: statusCount('disclosure'), severity: 'normal' },
          ...commonLanes,
        ],
        validations: ['Recipient authority and preference policies run before send.', 'Push/SMS preview removes sensitive content.', 'One delivery can carry multiple routing reasons without duplicate notifications.'],
        securityControls: ['Search trims unauthorized people and counts.', 'Secure thread access follows participant/partner/family scope.', 'Disclosure audit is retained for external communications.'],
        nextActions: ['Review notification', 'Open secure thread', 'Escalate delivery', 'View disclosure audit'],
      },
      compliance: {
        title: 'Compliance Evidence and Risk Board',
        subtitle: 'SCR-COMP-001 to SCR-COMP-009',
        lanes: [
          { label: 'Evidence due', count: statusCount('evidence'), severity: 'urgent' },
          { label: 'Survey finding', count: statusCount('survey'), severity: 'critical' },
          { label: 'Attestation required', count: statusCount('attestation'), severity: 'important' },
          ...commonLanes,
        ],
        validations: ['Closure requires current rule version, complete evidence, attestation, and reviewer independence.', 'Survey response cannot close without owner and due date.', 'Accepted risks require reviewer and expiration date.'],
        securityControls: ['Restricted evidence needs quality/case authority.', 'Internal audit records cannot be silently edited.', 'CAPA and survey response audit remains linked.'],
        nextActions: ['Build evidence packet', 'Assign survey finding', 'Review attestation', 'Update risk register'],
      },
    };
    return map[screen];
  }

  pageFamilies(spec: ScreenOperationalSpec): PageFamilyItem[] {
    const statusCycle: PageFamilyItem['status'][] = ['ready', 'review', 'draft', 'blocked'];
    return spec.pageFamilies.map((page, index) => ({
      id: `${spec.screenId}-${page.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`,
      screenId: spec.screenId,
      label: this.toTitle(page),
      routeFamily: `${spec.routeFamily}/${page.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`,
      permission: spec.primaryPermission,
      mobileMode: spec.mobileMode,
      status: statusCycle[index % statusCycle.length],
      validation: index % 3 === 0 ? spec.validationPass : index % 3 === 1 ? 'Draft save is looser than submit validation.' : 'Stale record/version is rechecked before final action.',
      security: index % 2 === 0 ? spec.securityPass : 'Minimum necessary fields and scoped permissions are re-evaluated on open.',
      action: index % 4 === 0 ? 'Open workspace' : index % 4 === 1 ? 'Review gate' : index % 4 === 2 ? 'Resume draft' : 'Audit access',
    }));
  }

  private toTitle(value: string): string {
    return value.replace(/\b\w/g, (match) => match.toUpperCase());
  }
}
