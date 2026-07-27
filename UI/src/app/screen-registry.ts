import { PermissionCode } from './domain';

export interface ScreenRouteDefinition {
  id: string;
  label: string;
  permission: PermissionCode;
  mobile: 'M-Full' | 'M-Simplified' | 'M-ViewApprove' | 'D-Preferred';
  section: 'Workspace' | 'Operations' | 'Coordination' | 'Governance' | 'Platform';
}

export const screenRoutes: ScreenRouteDefinition[] = [
  { id: 'work', label: 'My Work', permission: 'work.view', mobile: 'M-Full', section: 'Workspace' },
  { id: 'company', label: 'Company', permission: 'company.view', mobile: 'M-ViewApprove', section: 'Workspace' },
  { id: 'participants', label: 'Participants', permission: 'people.view', mobile: 'M-Full', section: 'Workspace' },
  { id: 'intake', label: 'Intake', permission: 'intake.view', mobile: 'M-Full', section: 'Workspace' },
  { id: 'operations', label: 'Daily Ops', permission: 'service.submit', mobile: 'M-Full', section: 'Operations' },
  { id: 'schedule', label: 'Scheduling', permission: 'scheduling.view', mobile: 'M-Simplified', section: 'Operations' },
  { id: 'transport', label: 'Transport', permission: 'transport.dispatch', mobile: 'M-Full', section: 'Operations' },
  { id: 'medication', label: 'Medication', permission: 'medication.review', mobile: 'M-Full', section: 'Operations' },
  { id: 'incidents', label: 'Incidents', permission: 'incident.triage', mobile: 'M-Full', section: 'Operations' },
  { id: 'capa', label: 'CAPA', permission: 'capa.manage', mobile: 'M-Full', section: 'Governance' },
  { id: 'billing', label: 'Billing', permission: 'billing.view', mobile: 'M-ViewApprove', section: 'Operations' },
  { id: 'documents', label: 'Documents', permission: 'documents.view', mobile: 'M-Full', section: 'Coordination' },
  { id: 'partners', label: 'Partners', permission: 'partner.manage', mobile: 'M-Full', section: 'Coordination' },
  { id: 'family', label: 'Family', permission: 'family.access', mobile: 'M-Full', section: 'Coordination' },
  { id: 'analytics', label: 'Analytics', permission: 'reports.view', mobile: 'M-ViewApprove', section: 'Governance' },
  { id: 'plans', label: 'Plans', permission: 'plans.view', mobile: 'M-Full', section: 'Operations' },
  { id: 'services', label: 'Services', permission: 'services.manage', mobile: 'D-Preferred', section: 'Platform' },
  { id: 'workforce', label: 'Workforce', permission: 'workforce.view', mobile: 'M-Simplified', section: 'Operations' },
  { id: 'notifications', label: 'Notifications', permission: 'notifications.manage', mobile: 'M-Full', section: 'Coordination' },
  { id: 'compliance', label: 'Compliance', permission: 'compliance.view', mobile: 'M-ViewApprove', section: 'Governance' },
  { id: 'configuration', label: 'Config', permission: 'configuration.publish', mobile: 'D-Preferred', section: 'Platform' },
  { id: 'admin', label: 'Admin', permission: 'users.manage', mobile: 'D-Preferred', section: 'Platform' },
];

export function getScreenRoute(screenId: string | null | undefined) {
  return screenRoutes.find((screen) => screen.id === screenId);
}
