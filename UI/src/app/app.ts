import { Component, ViewEncapsulation, computed, signal } from '@angular/core';
import { NgIf } from '@angular/common';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { AccessService } from './access.service';
import { AuthService } from './auth.service';
import { DraftService } from './draft.service';
import { AdminAccessPanelComponent } from './features/admin/admin-access-panel.component';
import { MorningBriefPanelComponent } from './features/analytics/morning-brief-panel.component';
import { BillingWorkbenchPanelComponent } from './features/billing/billing-workbench-panel.component';
import { FacilityManagementPanelComponent } from './features/company/facility-management-panel.component';
import { FacilityOnboardingDraftPayload, FacilityOnboardingWizardComponent } from './features/company/facility-onboarding-wizard.component';
import { SecureCommunicationsPanelComponent } from './features/communications/secure-communications-panel.component';
import { TemplateSetupPanelComponent } from './features/configuration/template-setup-panel.component';
import { CpControlPanelComponent } from './features/drafts/control-panel.component';
import { FamilyPortalPanelComponent } from './features/family/family-portal-panel.component';
import { IntakeConfigurationPanelComponent } from './features/intake/intake-configuration-panel.component';
import { PartnerRequestsPanelComponent } from './features/partners/partner-requests-panel.component';
import { ParticipantManagementPanelComponent } from './features/participants/participant-management-panel.component';
import { CpResiliencePanelComponent } from './features/resilience/resilience-panel.component';
import { CpDataGridComponent } from './features/records/data-grid.component';
import { CpDetailDrawerComponent } from './features/records/detail-drawer.component';
import { CpGuidedWorkspaceComponent } from './features/screens/guided-workspace.component';
import { PageFamilyItem } from './features/screens/page-family.models';
import { PageFamilyNavigatorComponent } from './features/screens/page-family-navigator.component';
import { ScreenAcceptancePanelComponent } from './features/screens/screen-acceptance-panel.component';
import { findScreenOperationalSpec } from './features/screens/screen-specs';
import { ScreenWorkspaceService } from './features/screens/screen-workspace.service';
import { SpecializedOperationsPanelComponent } from './features/screens/specialized-operations-panel.component';
import { AppSideNavComponent } from './features/shell/app-side-nav.component';
import { AppTopbarComponent } from './features/shell/app-topbar.component';
import { CpPageHeaderComponent } from './features/shell/page-header.component';
import { CpSummaryStripComponent } from './features/shell/summary-strip.component';
import { CpWorkListComponent } from './features/work-queue/work-list.component';
import { CpWorkflowDetailComponent } from './features/workflows/workflow-detail.component';
import { CpWorkflowRunbookComponent } from './features/workflows/workflow-runbook.component';
import { MockDataService } from './mock-data.service';
import { DraftEnvelope, Facility, OperationalRecord, Organization, Participant, PermissionCode, TemplateRecord, WorkItem, WorkflowFieldEdit, WorkflowRun } from './domain';
import { screenRoutes } from './screen-registry';

@Component({
  selector: 'app-root',
  imports: [
    NgIf,
    RouterOutlet,
    AdminAccessPanelComponent,
    AppSideNavComponent,
    AppTopbarComponent,
    BillingWorkbenchPanelComponent,
    FacilityManagementPanelComponent,
    FacilityOnboardingWizardComponent,
    CpControlPanelComponent,
    CpDataGridComponent,
    CpDetailDrawerComponent,
    CpGuidedWorkspaceComponent,
    FamilyPortalPanelComponent,
    IntakeConfigurationPanelComponent,
    MorningBriefPanelComponent,
    PartnerRequestsPanelComponent,
    ParticipantManagementPanelComponent,
    SecureCommunicationsPanelComponent,
    TemplateSetupPanelComponent,
    PageFamilyNavigatorComponent,
    ScreenAcceptancePanelComponent,
    SpecializedOperationsPanelComponent,
    CpPageHeaderComponent,
    CpResiliencePanelComponent,
    CpSummaryStripComponent,
    CpWorkflowDetailComponent,
    CpWorkListComponent,
    CpWorkflowRunbookComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  encapsulation: ViewEncapsulation.None,
})
export class App {
  readonly currentUrl = signal(globalThis.location?.pathname ?? '/work');
  readonly activeScreen = signal('work');
  readonly companyFacilityView = signal<'overview' | 'definition' | 'programs' | 'intake' | 'compliance' | 'review'>('overview');
  readonly selectedWorkflowRunId = signal<string | undefined>(undefined);
  readonly query = signal('');
  readonly selectedRecord = signal<Participant | OperationalRecord | WorkItem | Facility | TemplateRecord | DraftEnvelope | Record<string, unknown> | undefined>(undefined);
  readonly density = signal<'compact' | 'dense'>('compact');
  readonly facilityOnboardingOpen = signal(false);

  readonly screens = screenRoutes;

  readonly records = computed(() => {
    const q = this.query().toLowerCase().trim();
    const source = this.workspace.recordsForScreen(this.data.db(), this.activeScreen(), this.data.selectedTenantId());
    return q ? source.filter((x) => JSON.stringify(x).toLowerCase().includes(q)) : source;
  });

  readonly filteredWork = computed(() => this.data.work().filter((x) => x.status !== 'resolved').slice(0, 45));

  readonly selectedScenarioId = signal('scenario-adult-day');
  readonly scenario = computed(() => this.data.db().scenarios.find((x) => x.id === this.selectedScenarioId()) ?? this.data.db().scenarios[0]);
  readonly currentPermission = computed(() => this.screens.find((x) => x.id === this.activeScreen())?.permission as PermissionCode);
  readonly accessDecision = computed(() => this.access.evaluate(this.currentPermission()));
  readonly intakePublishAccess = computed(() => this.access.evaluate('configuration.publish'));
  readonly screenDrafts = computed(() => this.drafts.currentDrafts().slice(0, 5));
  readonly audit = computed(() => this.data.db().auditEvents.filter((x) => x.tenantId === this.data.selectedTenantId()).slice(0, 6));
  readonly workflowRuns = computed(() => this.data.db().workflowRuns.filter((x) => x.tenantId === this.data.selectedTenantId()));
  readonly workflowOutcomeOptions = computed(() => this.data.lookup('workflow-outcome'));
  readonly facilityTypeOptions = computed(() => this.data.lookup('facility-type'));
  readonly tenantOrganizations = computed<Organization[]>(() => this.data.db().organizations.filter((item) => item.tenantId === this.data.selectedTenantId() && item.active));
  readonly routedWorkflowRun = computed(() => {
    const runId = this.selectedWorkflowRunId();
    return runId ? this.data.db().workflowRuns.find((run) => run.id === runId) : undefined;
  });
  readonly routedWorkflowFieldEdits = computed<WorkflowFieldEdit[]>(() => {
    const runId = this.selectedWorkflowRunId();
    return runId ? this.data.db().workflowFieldEdits.filter((edit) => edit.runId === runId).slice(0, 12) : [];
  });
  readonly storageItems = computed(() => this.data.db().storageItems.filter((x) => x.tenantId === this.data.selectedTenantId()));
  readonly aiVoiceJobs = computed(() => this.data.db().aiVoiceJobs.filter((x) => x.tenantId === this.data.selectedTenantId()));
  readonly guidedFields = computed(() => this.workspace.guidedFields(this.activeScreen(), {
    tenantCode: this.data.tenant().code,
    facilityCode: this.data.currentFacility().code,
    saveState: this.drafts.saveState(),
    offline: this.data.offline(),
    storageUnavailable: this.data.storageUnavailable(),
    access: this.accessDecision(),
  }));
  readonly guidedActions = computed(() => this.workspace.guidedActions(this.activeScreen()));
  readonly screenSpec = computed(() => findScreenOperationalSpec(this.activeScreen()));
  readonly specializedView = computed(() => this.workspace.specializedView(this.activeScreen(), this.records().filter((record): record is OperationalRecord => !!record && typeof record === 'object' && 'blockers' in record)));
  readonly pageFamilyItems = computed(() => this.workspace.pageFamilies(this.screenSpec()));
  readonly templateSetup = computed(() =>
    this.data.db().templateSetups.find((item) =>
      item.tenantId === this.data.selectedTenantId()
      && item.facilityId === this.data.currentFacility().id
      && item.programId === this.currentProgram().id,
    )
    ?? this.data.db().templateSetups.find((item) =>
      item.tenantId === this.data.selectedTenantId()
      && item.facilityId === this.data.currentFacility().id,
    ),
  );
  readonly morningBrief = computed(() => this.data.db().morningBriefs.find((item) => item.tenantId === this.data.selectedTenantId()));
  readonly secureThreads = computed(() => this.data.db().secureThreads.filter((item) => item.tenantId === this.data.selectedTenantId()));
  readonly partnerRequests = computed(() => this.data.db().partnerRequests.filter((item) => item.tenantId === this.data.selectedTenantId()));
  readonly familyPortal = computed(() => this.data.db().familyPortals.find((item) => item.tenantId === this.data.selectedTenantId() && item.familyUserId === this.data.selectedPersonaId()));
  readonly adminAccessProfiles = computed(() => this.data.db().adminAccessProfiles.filter((item) => item.tenantId === this.data.selectedTenantId()));
  readonly participantManagement = computed(() => this.data.db().participantManagement.find((item) => item.tenantId === this.data.selectedTenantId()));
  readonly billingWorkbench = computed(() => this.data.db().billingWorkbenches.find((item) => item.tenantId === this.data.selectedTenantId() && item.facilityId === this.data.currentFacility().id) ?? this.data.db().billingWorkbenches.find((item) => item.tenantId === this.data.selectedTenantId()));
  readonly intakeConfiguration = computed(() => this.data.intakeConfiguration());
  readonly tenantTemplates = computed(() => this.data.db().templates.filter((item) => item.tenantId === this.data.selectedTenantId()));
  readonly currentProgram = computed(() =>
    this.data.programs()[0]
    ?? this.data.db().programs.find((item) => item.facilityId === this.data.currentFacility().id)
    ?? this.data.db().programs[0],
  );
  readonly isAuthRoute = computed(() => ['/login', '/forgot-password', '/register-company'].some((route) => this.currentUrl().startsWith(route)));
  readonly showShell = computed(() => !this.isAuthRoute() && this.auth.isAuthenticated());

  constructor(readonly data: MockDataService, readonly access: AccessService, readonly auth: AuthService, readonly drafts: DraftService, private readonly workspace: ScreenWorkspaceService, private readonly router: Router) {
    this.syncScreenFromPath(`${globalThis.location?.pathname ?? '/work'}${globalThis.location?.search ?? ''}`);
    this.router.events.pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd)).subscribe((event) => {
      this.currentUrl.set(event.urlAfterRedirects);
      this.syncScreenFromPath(event.urlAfterRedirects);
    });
  }

  activateScreen(screenId: string): void {
    if (!this.screens.some((x) => x.id === screenId)) return;
    this.selectedWorkflowRunId.set(undefined);
    if (screenId !== 'company') this.companyFacilityView.set('overview');
    this.activeScreen.set(screenId);
    this.closeDrawer();
    if (screenId === 'company') {
      void this.navigateCompanyWorkspace(this.data.selectedFacilityId(), this.companyFacilityView());
      return;
    }
    void this.router.navigate([screenId]);
  }

  openCompanyFacilityView(view: 'overview' | 'definition' | 'programs' | 'intake' | 'compliance' | 'review'): void {
    this.companyFacilityView.set(view);
    void this.navigateCompanyWorkspace(this.data.selectedFacilityId(), view);
  }

  selectCompanyFacility(facilityId: string): void {
    this.data.selectedFacilityId.set(facilityId);
    void this.navigateCompanyWorkspace(facilityId, this.companyFacilityView());
  }

  openCurrentFacilityIntakeWorkspace(): void {
    this.selectedWorkflowRunId.set(undefined);
    this.activeScreen.set('company');
    this.companyFacilityView.set('intake');
    this.closeDrawer();
    void this.navigateCompanyWorkspace(this.data.selectedFacilityId(), 'intake');
  }

  updateCompanyFacilityType(facilityId: string, facilityType: string): void {
    this.data.updateFacilityType(facilityId, facilityType);
  }

  updateCompanyFacilityDefinition(payload: {
    facilityId: string;
    organizationId: string;
    primaryAdministrator: string;
    address: string;
    serviceAreaDescription: string;
    regionTags: string[];
    timeZone: string;
    licenseNumber: string;
    medicaidProviderId: string;
    npi: string;
    accreditation: string;
    goLiveDate: string;
    capacity: number;
    operatingHours: string;
    localContactName: string;
    localContactPhone: string;
    transportationEnabled: boolean;
    medicationEnabled: boolean;
  }): void {
    this.data.updateFacilityDefinition(payload.facilityId, {
      organizationId: payload.organizationId,
      primaryAdministrator: payload.primaryAdministrator,
      address: payload.address,
      serviceAreaDescription: payload.serviceAreaDescription,
      regionTags: payload.regionTags,
      timeZone: payload.timeZone,
      licenseNumber: payload.licenseNumber,
      medicaidProviderId: payload.medicaidProviderId,
      npi: payload.npi,
      accreditation: payload.accreditation,
      goLiveDate: payload.goLiveDate,
      capacity: payload.capacity,
      operatingHours: payload.operatingHours,
      localContactName: payload.localContactName,
      localContactPhone: payload.localContactPhone,
      transportationEnabled: payload.transportationEnabled,
      medicationEnabled: payload.medicationEnabled,
    });
  }

  approveCompanyFacility(facilityId: string): void {
    this.data.approveFacilityDefinition(facilityId);
  }

  activateCompanyFacility(facilityId: string): void {
    this.data.activateFacilityDefinition(facilityId);
  }

  openWorkflow(runId: string): void {
    const run = this.data.db().workflowRuns.find((item) => item.id === runId);
    if (run) this.selectedScenarioId.set(run.scenarioId);
    this.selectedWorkflowRunId.set(runId);
    this.closeDrawer();
    void this.router.navigate(['workflow', runId]);
  }

  open(record: Participant | OperationalRecord | WorkItem | Facility | TemplateRecord | DraftEnvelope | Record<string, unknown>): void {
    this.selectedRecord.set(record);
  }

  openPageFamily(item: PageFamilyItem): void {
    this.open({
      id: item.id,
      tenantId: this.data.selectedTenantId(),
      label: item.label,
      category: 'Documented Page Family',
      owner: this.data.persona().displayName,
      status: item.status,
      severity: item.status === 'blocked' ? 'urgent' : item.status === 'review' ? 'important' : 'normal',
      dueOrTime: item.action,
      blockers: [item.validation, item.security],
    });
  }

  closeDrawer(): void {
    this.selectedRecord.set(undefined);
  }

  async createLocalDraft(): Promise<void> {
    const draft = await this.drafts.createLocalDraft(this.tableTitle());
    this.open(draft);
  }

  async createConflictDraft(): Promise<void> {
    const draft = await this.drafts.createConflictDraft(this.tableTitle());
    this.open(draft);
  }

  tableTitle(): string {
    if (this.routedWorkflowRun()) return 'Workflow Detail';
    const screen = this.screens.find((x) => x.id === this.activeScreen());
    return screen?.label ?? 'My Work';
  }

  primaryAction(): string {
    return this.workspace.primaryAction(this.activeScreen());
  }

  handlePrimaryAction(): void {
    if (this.activeScreen() === 'company') {
      this.facilityOnboardingOpen.set(true);
      return;
    }
  }

  closeFacilityOnboarding(): void {
    this.facilityOnboardingOpen.set(false);
  }

  submitFacilityOnboarding(payload: FacilityOnboardingDraftPayload): void {
    const facilityId = this.data.createFacilityDraftFromWizard(payload);
    this.facilityOnboardingOpen.set(false);
    if (facilityId) {
      this.companyFacilityView.set('definition');
      void this.navigateCompanyWorkspace(facilityId, 'definition');
    }
  }

  isParticipant(record: Participant | OperationalRecord | WorkItem | Facility | TemplateRecord | unknown): record is Participant {
    return !!record && typeof record === 'object' && 'legalName' in record;
  }

  isWorkItem(record: Participant | OperationalRecord | WorkItem | Facility | TemplateRecord | unknown): record is WorkItem {
    return !!record && typeof record === 'object' && 'routingReasons' in record;
  }

  drawerTitle(record: unknown): string {
    if (this.isParticipant(record)) return record.legalName;
    if (this.isWorkItem(record)) return record.title;
    return this.recordText(record, ['label', 'name', 'title'], 'Selected record');
  }

  drawerSubtitle(record: unknown): string {
    if (this.isParticipant(record)) return record.identifier;
    return this.recordText(record, ['context', 'category', 'entityType'], 'Configuration record');
  }

  drawerStatus(record: unknown): string {
    if (this.isParticipant(record)) return record.status;
    return this.recordText(record, ['status', 'syncStatus', 'saveState'], 'Open');
  }

  drawerAlerts(record: unknown): string[] {
    if (this.isParticipant(record)) return record.alerts;
    if (record && typeof record === 'object' && Array.isArray((record as Record<string, unknown>)['blockers'])) {
      return (record as { blockers: string[] }).blockers;
    }
    return [];
  }

  drawerAuthority(record: unknown): string {
    if (this.isWorkItem(record)) return record.routingReasons.join(', ');
    return this.accessDecision().authoritySources.join(', ') || this.accessDecision().denialReason || 'No current authority';
  }

  private recordText(record: unknown, keys: string[], fallback: string): string {
    if (!record || typeof record !== 'object') return fallback;
    const value = keys.map((key) => (record as Record<string, unknown>)[key]).find((item) => typeof item === 'string');
    return typeof value === 'string' ? value : fallback;
  }

  private syncScreenFromPath(path: string): void {
    this.currentUrl.set(path);
    const [pathname, search = ''] = path.split('?');
    const parts = pathname.split('/').filter(Boolean);
    const query = new URLSearchParams(search);
    if (parts[0] === 'login' || parts[0] === 'forgot-password' || parts[0] === 'register-company') return;
    if (parts[0] === 'workflow' && parts[1]) {
      const run = this.data.db().workflowRuns.find((item) => item.id === parts[1]);
      this.selectedWorkflowRunId.set(run?.id);
      this.activeScreen.set(run ? this.screenForWorkflow(run) : 'work');
      if (run) {
        if (this.data.persona().tenantIds.includes(run.tenantId)) {
          this.data.setTenant(run.tenantId);
          this.data.selectedFacilityId.set(run.facilityId);
        }
        this.selectedScenarioId.set(run.scenarioId);
      }
      return;
    }

    this.selectedWorkflowRunId.set(undefined);
    const screenId = parts[0] ?? 'work';
    if (this.screens.some((x) => x.id === screenId)) {
      this.activeScreen.set(screenId);
    }
    if (screenId === 'company') {
      const requestedFacilityId = query.get('facility');
      const requestedView = query.get('view');
      if (requestedFacilityId && this.data.facilities().some((item) => item.id === requestedFacilityId)) {
        this.data.selectedFacilityId.set(requestedFacilityId);
      }
      if (requestedView === 'overview' || requestedView === 'definition' || requestedView === 'programs' || requestedView === 'intake' || requestedView === 'compliance' || requestedView === 'review') {
        this.companyFacilityView.set(requestedView);
      } else {
        this.companyFacilityView.set('overview');
      }
    }
  }

  private navigateCompanyWorkspace(facilityId: string, view: 'overview' | 'definition' | 'programs' | 'intake' | 'compliance' | 'review'): Promise<boolean> {
    return this.router.navigate(['company'], { queryParams: { facility: facilityId, view } });
  }

  private screenForWorkflow(run: WorkflowRun): string {
    const workspace = run.workspace.toLowerCase();
    if (workspace.includes('aba')) return 'intake';
    if (workspace.includes('transport')) return 'transport';
    if (workspace.includes('billing')) return 'billing';
    if (workspace.includes('family') || workspace.includes('partner')) return 'family';
    if (workspace.includes('configuration')) return 'configuration';
    if (workspace.includes('residential')) return 'operations';
    return 'operations';
  }

}
