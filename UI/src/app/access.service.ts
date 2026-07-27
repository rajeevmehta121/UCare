import { Injectable, computed } from '@angular/core';
import { AccessDecision, PermissionCode } from './domain';
import { AuthService } from './auth.service';
import { MockDataService } from './mock-data.service';

const personaPermissions: Record<string, PermissionCode[]> = {
  'user-raj-mehta': ['work.view', 'company.view', 'company.manage', 'people.view', 'intake.view', 'scheduling.view', 'transport.dispatch', 'medication.review', 'incident.triage', 'capa.manage', 'billing.view', 'documents.view', 'partner.manage', 'reports.view', 'plans.view', 'services.manage', 'workforce.view', 'notifications.manage', 'compliance.view', 'configuration.publish', 'users.manage', 'ai.use'],
  'user-maria-lopez': ['work.view', 'company.view', 'people.view', 'intake.view', 'intake.edit', 'scheduling.view', 'transport.dispatch', 'incident.triage', 'capa.manage', 'billing.view', 'documents.view', 'reports.view', 'plans.view', 'workforce.view', 'notifications.manage', 'compliance.view'],
  'user-maya-patel': ['work.view', 'people.view', 'people.edit', 'intake.view', 'scheduling.view', 'service.submit', 'incident.report', 'documents.view', 'reports.view', 'plans.view', 'services.manage', 'ai.use'],
  'user-sarah-nguyen': ['work.view', 'people.view', 'service.submit', 'incident.report', 'documents.upload', 'ai.use'],
  'user-luis-ramirez': ['work.view', 'transport.drive', 'incident.report'],
  'user-james-carter': ['work.view', 'company.view', 'people.view', 'scheduling.view', 'medication.review', 'incident.triage', 'capa.manage', 'documents.view', 'reports.view', 'plans.view', 'workforce.view', 'compliance.view'],
  'user-david-chen': ['work.view', 'partner.manage', 'documents.view'],
  'user-elaine-carter': ['work.view', 'family.access', 'documents.upload'],
};

@Injectable({ providedIn: 'root' })
export class AccessService {
  readonly permissions = computed(() => {
    const session = this.auth.session();
    const selectedPersonaId = this.data.selectedPersonaId();
    const selectedTenantId = this.data.selectedTenantId();
    const sessionMatchesSelection =
      session &&
      session.personaId === selectedPersonaId &&
      session.tenantId === selectedTenantId;

    return new Set(
      sessionMatchesSelection
        ? session.permissions
        : personaPermissions[selectedPersonaId] ?? [],
    );
  });

  constructor(private readonly data: MockDataService, private readonly auth: AuthService) {}

  evaluate(permissionCode: PermissionCode, recordOwnerUserId?: string): AccessDecision {
    const allowedByRole = this.permissions().has(permissionCode);
    const current = this.data.persona();
    const currentFacility = this.data.currentFacility();
    const sameActor = recordOwnerUserId !== undefined && recordOwnerUserId === current.id;
    const separationBlocked =
      (permissionCode === 'incident.close' || permissionCode === 'billing.submit') && sameActor;
    const allowed = allowedByRole && !separationBlocked;

    return {
      allowed,
      permissionCode,
      authoritySources: allowedByRole ? [current.roleSummary] : [],
      scope: `${this.data.tenant().code} / ${currentFacility?.code ?? 'company'} / ${currentFacility?.facilityType ?? 'tenant'}`,
      restrictions: [
        'Tenant membership must be active',
        'Record tenant and facility scope must match selected context',
        'Sensitive fields are minimum-necessary by workspace',
      ],
      denialReason: allowed
        ? undefined
        : separationBlocked
          ? 'Separation of duties blocks the creator/reporter from approving the same protected record.'
          : `Missing permission ${permissionCode} in the current tenant context.`,
      requiresReauthentication: permissionCode === 'configuration.publish' || permissionCode === 'incident.close' || permissionCode === 'billing.submit',
      requiresIndependentApprover: separationBlocked,
    };
  }
}
