import { Injectable, computed, signal } from '@angular/core';
import { AuthSession } from './auth.models';
import {
  AdminAccessProfile,
  BillingWorkbenchState,
  Facility,
  FacilityProgram,
  FamilyDependentAccess,
  FamilyPortalState,
  FailureSimulationState,
  IntakeConfigurationState,
  LookupValue,
  MockDatabase,
  MorningBrief,
  Organization,
  OperationalRecord,
  PartnerServiceRequest,
  Participant,
  Persona,
  ParticipantManagementState,
  SecureCommunicationThread,
  Severity,
  TemplateRecord,
  Tenant,
  WorkItem,
  WorkflowFieldEdit,
  WorkflowRun,
  TemplateSetupState,
} from './domain';

const demoNow = new Date('2026-07-23T08:00:00-04:00');

interface WorkflowActionPayload {
  runId: string;
  outcomeCode: string;
  note: string;
  fields: { label: string; value: string; required: boolean }[];
}

@Injectable({ providedIn: 'root' })
export class MockDataService {
  private readonly dbSignal = signal<MockDatabase>(buildDatabase());
  readonly selectedPersonaId = signal('user-maria-lopez');
  readonly selectedTenantId = signal('tenant-sunrise');
  readonly selectedFacilityId = signal('facility-sun-trenton');
  readonly failureSimulation = signal<FailureSimulationState>({
    offline: false,
    slowNetwork: false,
    saveFailure: false,
    conflictOnNextSave: false,
    backblazeUnavailable: false,
    documentMalwareRejection: false,
    aiUnavailable: false,
    aiSlow: false,
    pushDeliveryFailure: false,
    smsDeliveryFailure: false,
    partnerApiUnavailable: false,
    evvAggregatorRejection: false,
    overnightAnalyticsStale: false,
  });
  readonly offline = computed(() => this.failureSimulation().offline);
  readonly slowNetwork = computed(() => this.failureSimulation().slowNetwork);
  readonly aiUnavailable = computed(() => this.failureSimulation().aiUnavailable);
  readonly storageUnavailable = computed(() => this.failureSimulation().backblazeUnavailable);

  readonly db = this.dbSignal.asReadonly();
  readonly persona = computed(() => this.db().personas.find((x) => x.id === this.selectedPersonaId()) ?? this.db().personas[0]);
  readonly tenant = computed(() => this.db().tenants.find((x) => x.id === this.selectedTenantId()) ?? this.db().tenants[0]);
  readonly facilities = computed(() => this.db().facilities.filter((x) => x.tenantId === this.selectedTenantId()));
  readonly currentFacility = computed(() => this.db().facilities.find((x) => x.id === this.selectedFacilityId()) ?? this.facilities()[0]);
  readonly programs = computed(() => this.db().programs.filter((x) => x.facilityId === this.currentFacility()?.id));
  readonly work = computed(() => this.db().workItems.filter((x) => x.tenantId === this.selectedTenantId() && (x.facilityId === undefined || this.facilities().some((f) => f.id === x.facilityId))));
  readonly participants = computed(() => this.db().participants.filter((x) => x.tenantId === this.selectedTenantId()));
  readonly intakeConfiguration = computed(() => this.db().intakeConfigurations.find((x) => x.tenantId === this.selectedTenantId() && x.facilityId === this.currentFacility().id) ?? this.db().intakeConfigurations.find((x) => x.tenantId === this.selectedTenantId()));
  readonly screenMetrics = computed(() => ({
    participants: this.participants().filter((x) => x.status === 'active').length,
    urgent: this.work().filter((x) => x.severity === 'urgent' || x.severity === 'critical').length,
    facilities: this.facilities().length,
    drafts: this.work().filter((x) => x.type === 'draft').length,
    claimValue: this.db().billing.filter((x) => x.tenantId === this.selectedTenantId()).reduce((sum, x) => sum + (x.value ?? 0), 0),
  }));

  setPersona(personaId: string): void {
    const persona = this.db().personas.find((x) => x.id === personaId);
    if (!persona) return;
    this.selectedPersonaId.set(personaId);
    this.selectedTenantId.set(persona.defaultTenantId);
    const firstFacility = this.db().facilities.find((x) => x.tenantId === persona.defaultTenantId);
    if (firstFacility) this.selectedFacilityId.set(firstFacility.id);
  }

  setTenant(tenantId: string): void {
    if (!this.persona()?.tenantIds.includes(tenantId)) return;
    this.selectedTenantId.set(tenantId);
    const firstFacility = this.db().facilities.find((x) => x.tenantId === tenantId);
    if (firstFacility) this.selectedFacilityId.set(firstFacility.id);
  }

  applyAuthSession(session: AuthSession | null): void {
    if (!session) return;

    this.dbSignal.update((db) => {
      if (db.personas.some((item) => item.id === session.personaId) && db.tenants.some((item) => item.id === session.tenantId)) {
        return db;
      }

      const organizationId = `org-${session.tenantId}`;
      const facilityId = `facility-${session.tenantId}-main`;
      const programId = `fp-${session.tenantId}-ops`;

      const organization: Organization = {
        id: organizationId,
        tenantId: session.tenantId,
        legalName: session.tenantName,
        dbaName: session.tenantName,
        phone: '+1 555-010-2000',
        email: session.email,
        taxIdentifierMasked: '**-***0000',
        active: true,
      };

      const facility: Facility = {
        id: facilityId,
        tenantId: session.tenantId,
        organizationId,
        name: `${session.tenantName} Main Operations Center`,
        code: `${session.tenantCode}-01`,
        lifecycleStatus: 'draft',
        facilityType: 'operations-center',
        primaryAdministrator: session.displayName,
        address: '100 Operations Plaza, New Jersey',
        regionTags: ['Primary'],
        timeZone: 'America/New_York',
        capacity: 100,
        active: true,
        licenseNumber: 'Draft pending',
        medicaidProviderId: 'Draft pending',
        accreditation: 'Pending',
        operatingHours: 'Mon-Fri 08:00-17:00',
        localContactName: session.displayName,
        localContactPhone: '+1 555-010-2001',
        transportationEnabled: false,
        medicationEnabled: false,
        enabledFacilityProgramIds: [programId],
        templateInstallationId: `ti-${facilityId}`,
      };

      const program: FacilityProgram = {
        id: programId,
        tenantId: session.tenantId,
        organizationId,
        facilityId,
        name: 'Unified Care Operations Workspace',
        programType: 'operations-workspace',
        edition: 'shared',
        capabilityPacks: ['Core ERP', 'Admin', 'Notifications'],
        capacity: 100,
        active: true,
      };

      const typeLabel = this.lookup('facility-type').find((item) => item.code === facility.facilityType)?.label ?? facility.facilityType;
      const preset = facilityTypePreset(facility.facilityType, typeLabel, facility.name, db.templates.filter((item) => item.tenantId === session.tenantId));
      const templateSetup: TemplateSetupState = {
        id: `setup-${facilityId}`,
        tenantId: session.tenantId,
        facilityId,
        programId,
        selectedTemplateId: '',
        draftOrigin: 'blank',
        draftVersion: 1,
        importedAt: new Date().toISOString(),
        importedBy: session.personaId,
        answers: [
          { code: 'service-lines', question: 'Which services should open on first publish?', answer: '', required: true },
          { code: 'payer-model', question: 'What billing model should be installed?', answer: '', required: true },
          { code: 'family-access', question: 'How much family portal access is allowed?', answer: '', required: true },
          { code: 'intake-model', question: 'Which intake operating model applies?', answer: '', required: true },
          { code: 'attestation-owner', question: 'Who attests to configuration accuracy?', answer: session.displayName, required: true },
        ],
        availablePacks: [...preset.availablePacks],
        selectedPacks: [],
        rolePreview: [
          { role: 'Owner', permissionCount: session.permissions.length, visibleWorkspaces: ['Company', 'Configuration', 'Intake'], restrictedFields: ['Other tenant records'] },
        ],
        devicePreview: [
          { device: 'Desktop', mode: 'D-Preferred setup and publish', enabledActions: ['Start blank draft', 'Import template', 'Publish'] },
        ],
        validationFindings: [
          { code: 'required-answers', label: 'All guided questions answered', severity: 'normal', resolved: false },
          { code: 'pack-conflict', label: 'No capability pack conflicts remain', severity: 'important', resolved: true },
          { code: 'role-device-preview', label: 'Role and device previews are available', severity: 'important', resolved: true },
        ],
        status: 'draft',
        effectiveSummary: [
          'New tenant baseline started blank.',
          'Import a template or configure locally before publish.',
        ],
      };

      const intakeConfiguration: IntakeConfigurationState = {
        id: `intake-${facilityId}`,
        tenantId: session.tenantId,
        facilityId,
        facilityTypeLabel: typeLabel,
        intakeTemplate: `${typeLabel} Blank Intake Draft`,
        draftOrigin: 'blank',
        draftVersion: 1,
        importedAt: new Date().toISOString(),
        importedBy: session.personaId,
        moduleStatus: 'draft',
        requiredSections: preset.requiredSections.map((item) => ({ ...item })),
        referralChannels: preset.referralChannels.map((item) => ({ ...item, enabled: false })),
        requiredDocuments: preset.requiredDocuments.map((item) => ({ ...item })),
        duplicateRules: preset.duplicateRules.map((item) => ({ ...item })),
        stagePolicies: preset.stagePolicies.map((item) => ({ ...item })),
        routingBundles: preset.routingBundles.map((item) => ({ ...item })),
        waitlistPolicy: { ...preset.waitlistPolicy },
        enrollmentPolicy: { ...preset.enrollmentPolicy },
        decisionAuthorities: preset.decisionAuthorities.map((item) => ({ ...item })),
        simulationChecks: preset.simulationChecks.map((item) => ({ ...item })),
        validationFindings: preset.validationFindings.map((item) => ({ ...item, resolved: false })),
        effectiveSummary: [
          'No intake sources are enabled yet.',
          'Blank local draft is waiting for facility configuration.',
        ],
      };

      return {
        ...db,
        tenants: db.tenants.some((item) => item.id === session.tenantId)
          ? db.tenants
          : [...db.tenants, { id: session.tenantId, name: session.tenantName, code: session.tenantCode, subscriptionTier: 'enterprise', defaultTimeZone: 'America/New_York', active: true }],
        organizations: db.organizations.some((item) => item.id === organizationId) ? db.organizations : [...db.organizations, organization],
        facilities: db.facilities.some((item) => item.id === facilityId) ? db.facilities : [...db.facilities, facility],
        programs: db.programs.some((item) => item.id === programId) ? db.programs : [...db.programs, program],
        templateSetups: db.templateSetups.some((item) => item.id === templateSetup.id) ? db.templateSetups : [...db.templateSetups, templateSetup],
        intakeConfigurations: db.intakeConfigurations.some((item) => item.id === intakeConfiguration.id) ? db.intakeConfigurations : [...db.intakeConfigurations, intakeConfiguration],
        personas: db.personas.some((item) => item.id === session.personaId)
          ? db.personas
          : [...db.personas, { id: session.personaId, displayName: session.displayName, tenantIds: [session.tenantId], defaultTenantId: session.tenantId, roleSummary: session.roleSummary, density: 'compact', demoOnly: session.demoOnly }],
        adminAccessProfiles: db.adminAccessProfiles.some((item) => item.id === session.personaId)
          ? db.adminAccessProfiles
          : [...db.adminAccessProfiles, { id: session.personaId, tenantId: session.tenantId, displayName: session.displayName, email: session.email, status: 'active', roleBundles: ['Owner', 'Super Admin'], facilities: [`${session.tenantCode}-01`], permissionCount: session.permissions.length, mfaStatus: 'verified', lastLogin: 'Now', riskFindings: [{ code: 'effective-preview', label: 'Effective access preview current', severity: 'important', resolved: false }], sessions: [{ id: `sess-${session.personaId}-browser`, device: 'Browser session', location: 'Current session', lastSeen: 'Now', status: 'active' }] }],
      };
    });

    this.selectedPersonaId.set(session.personaId);
    this.selectedTenantId.set(session.tenantId);
    const firstFacility = this.db().facilities.find((item) => item.tenantId === session.tenantId);
    if (firstFacility) this.selectedFacilityId.set(firstFacility.id);
  }

  toggleFailure(key: keyof FailureSimulationState): void {
    this.failureSimulation.update((state) => ({ ...state, [key]: !state[key] }));
  }

  setFailure(key: keyof FailureSimulationState, active: boolean): void {
    this.failureSimulation.update((state) => ({ ...state, [key]: active }));
  }

  activeFailureLabels(): string[] {
    const labels: Record<keyof FailureSimulationState, string> = {
      offline: 'Offline',
      slowNetwork: 'Slow network',
      saveFailure: 'Save failure',
      conflictOnNextSave: 'Conflict on next save',
      backblazeUnavailable: 'Backblaze unavailable',
      documentMalwareRejection: 'Document malware rejection',
      aiUnavailable: 'AI unavailable',
      aiSlow: 'AI slow',
      pushDeliveryFailure: 'Push delivery failure',
      smsDeliveryFailure: 'SMS delivery failure',
      partnerApiUnavailable: 'Partner API unavailable',
      evvAggregatorRejection: 'EVV aggregator rejection',
      overnightAnalyticsStale: 'Overnight analytics stale',
    };
    return Object.entries(this.failureSimulation())
      .filter(([, active]) => active)
      .map(([key]) => labels[key as keyof FailureSimulationState]);
  }

  resolveWork(itemId: string): void {
    this.dbSignal.update((db) => ({
      ...db,
      workItems: db.workItems.map((x) => (x.id === itemId ? { ...x, status: 'resolved' } : x)),
    }));
  }

  advanceWorkflow(runId: string): void {
    this.dbSignal.update((db) => {
      const run = db.workflowRuns.find((item) => item.id === runId);
      if (!run || run.status === 'blocked' || run.status === 'complete') return db;
      const nextStepIndex = run.steps.findIndex((step) => step.state === 'pending');
      const updatedRun = {
        ...run,
        status: nextStepIndex === -1 ? 'complete' as const : 'in-progress' as const,
        currentStep: nextStepIndex === -1 ? run.steps.length - 1 : nextStepIndex,
        steps: run.steps.map((step, index) => {
          if (index <= run.currentStep) return { ...step, state: 'done' as const };
          if (index === nextStepIndex) return { ...step, state: 'current' as const };
          return step;
        }),
      };
      return {
        ...db,
        workflowRuns: db.workflowRuns.map((item) => (item.id === runId ? updatedRun : item)),
        auditEvents: [
          {
            id: `audit-workflow-${runId}-${db.auditEvents.length + 1}`,
            tenantId: run.tenantId,
            actorUserId: this.selectedPersonaId(),
            action: 'advance-workflow',
            recordType: 'workflow-run',
            recordId: runId,
            authority: this.persona().roleSummary,
            result: 'allowed' as const,
            at: new Date().toISOString(),
            reason: `Advanced ${run.name}`,
          },
          ...db.auditEvents,
        ],
      };
    });
  }

  resolveWorkflowBlocker(runId: string): void {
    this.dbSignal.update((db) => ({
      ...db,
      workflowRuns: db.workflowRuns.map((run) => {
        if (run.id !== runId || run.status !== 'blocked') return run;
        const blockedIndex = run.steps.findIndex((step) => step.state === 'blocked');
        return {
          ...run,
          status: 'in-progress' as const,
          currentStep: blockedIndex === -1 ? run.currentStep : blockedIndex,
          steps: run.steps.map((step, index) =>
            index === blockedIndex ? { ...step, state: 'current' as const } : step,
          ),
          artifacts: [{ label: 'Blocker resolution audit', kind: 'audit' as const, state: 'available' }, ...run.artifacts],
        };
      }),
      auditEvents: [
        {
          id: `audit-blocker-${runId}-${db.auditEvents.length + 1}`,
          tenantId: this.selectedTenantId(),
          actorUserId: this.selectedPersonaId(),
          action: 'resolve-workflow-blocker',
          recordType: 'workflow-run',
          recordId: runId,
          authority: this.persona().roleSummary,
          result: 'allowed' as const,
          at: new Date().toISOString(),
          reason: 'Resolved simulated workflow blocker',
        },
        ...db.auditEvents,
      ],
    }));
  }

  saveWorkflowDraft(payload: WorkflowActionPayload): void {
    this.recordWorkflowAction(payload, 'save-workflow-draft', 'drafted', 'Workflow action draft');
  }

  submitWorkflowAction(payload: WorkflowActionPayload): void {
    this.recordWorkflowAction(payload, 'submit-workflow-action', this.offline() ? 'queued' : 'allowed', this.offline() ? 'Queued workflow submit' : 'Workflow submit audit');
  }

  selectTemplate(templateId: string): void {
    this.importTemplateToCurrentFacility(templateId);
  }

  importTemplateToCurrentFacility(templateId: string): void {
    this.dbSignal.update((db) => {
      const facility = this.currentFacility();
      const program = this.programs()[0];
      if (!facility || !program) return db;

      const template = db.templates.find((item) => item.id === templateId && item.tenantId === this.selectedTenantId());
      const typeLabel = this.lookup('facility-type').find((item) => item.code === facility.facilityType)?.label ?? facility.facilityType;
      const preset = facilityTypePreset(facility.facilityType, typeLabel, facility.name, db.templates.filter((item) => item.tenantId === facility.tenantId));
      const at = new Date().toISOString();
      const nextTemplateVersion = (this.currentTemplateSetupRecord(db)?.draftVersion ?? 0) + 1;
      const nextIntakeVersion = (this.currentIntakeConfigurationRecord(db)?.draftVersion ?? 0) + 1;
      const importedTemplateSetup = this.buildTemplateSetupDraft(
        db,
        facility,
        program,
        preset,
        {
          templateId,
          templateName: template?.name ?? preset.intakeTemplate,
          draftOrigin: 'template-import',
          draftVersion: nextTemplateVersion,
          importedAt: at,
          importedBy: this.selectedPersonaId(),
        },
      );
      const importedIntakeConfiguration = this.buildIntakeConfigurationDraft(
        facility,
        preset,
        {
          templateId,
          templateName: template?.name ?? preset.intakeTemplate,
          draftOrigin: 'template-import',
          draftVersion: nextIntakeVersion,
          importedAt: at,
          importedBy: this.selectedPersonaId(),
        },
      );

      return {
        ...db,
        templateSetups: db.templateSetups.map((setup) =>
          setup.tenantId === facility.tenantId && setup.facilityId === facility.id && setup.programId === program.id
            ? importedTemplateSetup
            : setup,
        ),
        intakeConfigurations: db.intakeConfigurations.map((config) =>
          config.tenantId === facility.tenantId && config.facilityId === facility.id
            ? importedIntakeConfiguration
            : config,
        ),
      };
    });
  }

  startBlankTemplateDraft(): void {
    this.dbSignal.update((db) => {
      const facility = this.currentFacility();
      const program = this.programs()[0];
      if (!facility || !program) return db;

      const typeLabel = this.lookup('facility-type').find((item) => item.code === facility.facilityType)?.label ?? facility.facilityType;
      const preset = facilityTypePreset(facility.facilityType, typeLabel, facility.name, db.templates.filter((item) => item.tenantId === facility.tenantId));
      const at = new Date().toISOString();
      const nextTemplateVersion = (this.currentTemplateSetupRecord(db)?.draftVersion ?? 0) + 1;
      const nextIntakeVersion = (this.currentIntakeConfigurationRecord(db)?.draftVersion ?? 0) + 1;
      const blankTemplateSetup = this.buildTemplateSetupDraft(
        db,
        facility,
        program,
        {
          ...preset,
          selectedPacks: [],
          intakeTemplate: `${typeLabel} Blank Intake Draft`,
        },
        {
          templateId: '',
          templateName: `${typeLabel} Blank Intake Draft`,
          draftOrigin: 'blank',
          draftVersion: nextTemplateVersion,
          importedAt: at,
          importedBy: this.selectedPersonaId(),
        },
      );
      const blankIntakeConfiguration = this.buildIntakeConfigurationDraft(
        facility,
        {
          ...preset,
          selectedPacks: [],
          referralChannels: preset.referralChannels.map((item) => ({ ...item, enabled: false })),
          intakeTemplate: `${typeLabel} Blank Intake Draft`,
        },
        {
          templateId: '',
          templateName: `${typeLabel} Blank Intake Draft`,
          draftOrigin: 'blank',
          draftVersion: nextIntakeVersion,
          importedAt: at,
          importedBy: this.selectedPersonaId(),
        },
      );

      return {
        ...db,
        templateSetups: db.templateSetups.map((setup) =>
          setup.tenantId === facility.tenantId && setup.facilityId === facility.id && setup.programId === program.id
            ? blankTemplateSetup
            : setup,
        ),
        intakeConfigurations: db.intakeConfigurations.map((config) =>
          config.tenantId === facility.tenantId && config.facilityId === facility.id
            ? blankIntakeConfiguration
            : config,
        ),
      };
    });
  }

  updateTemplateAnswer(code: string, answer: string): void {
    this.dbSignal.update((db) => ({
      ...db,
      templateSetups: db.templateSetups.map((setup) =>
        setup.tenantId === this.selectedTenantId()
          && setup.facilityId === this.selectedFacilityId()
          && setup.programId === (this.programs()[0]?.id ?? setup.programId)
          ? { ...setup, answers: setup.answers.map((item) => (item.code === code ? { ...item, answer } : item)), status: 'draft' as const }
          : setup,
      ),
    }));
  }

  toggleTemplatePack(pack: string): void {
    this.dbSignal.update((db) => ({
      ...db,
      templateSetups: db.templateSetups.map((setup) => {
        if (
          setup.tenantId !== this.selectedTenantId()
          || setup.facilityId !== this.selectedFacilityId()
          || setup.programId !== (this.programs()[0]?.id ?? setup.programId)
        ) return setup;
        const selectedPacks = setup.selectedPacks.includes(pack) ? setup.selectedPacks.filter((item) => item !== pack) : [...setup.selectedPacks, pack];
        return { ...setup, selectedPacks, status: 'draft' as const, publishedAt: undefined };
      }),
    }));
  }

  validateTemplateSetup(): void {
    this.dbSignal.update((db) => ({
      ...db,
      templateSetups: db.templateSetups.map((setup) => {
        if (
          setup.tenantId !== this.selectedTenantId()
          || setup.facilityId !== this.selectedFacilityId()
          || setup.programId !== (this.programs()[0]?.id ?? setup.programId)
        ) return setup;
        const missingRequired = setup.answers.filter((answer) => answer.required && !answer.answer.trim()).map((answer) => answer.code);
        const hasConflict = setup.selectedPacks.includes('Transportation') && setup.selectedPacks.includes('Home EVV');
        return {
          ...setup,
          status: missingRequired.length || hasConflict ? 'draft' as const : 'validated' as const,
          validationFindings: setup.validationFindings.map((finding) => {
            if (finding.code === 'required-answers') return { ...finding, resolved: missingRequired.length === 0 };
            if (finding.code === 'pack-conflict') return { ...finding, resolved: !hasConflict };
            if (finding.code === 'role-device-preview') return { ...finding, resolved: setup.rolePreview.length > 0 && setup.devicePreview.length > 0 };
            return finding;
          }),
        };
      }),
    }));
  }

  publishTemplateSetup(): void {
    this.dbSignal.update((db) => {
      const setup = db.templateSetups.find((item) =>
        item.tenantId === this.selectedTenantId()
        && item.facilityId === this.selectedFacilityId()
        && item.programId === (this.programs()[0]?.id ?? item.programId),
      );
      if (!setup || setup.status !== 'validated') return db;
      const at = new Date().toISOString();
      const effectiveSummary = [
        `Template ${setup.selectedTemplateId} published to ${this.currentFacility().name}`,
        `${setup.selectedPacks.length} capability packs enabled for ${this.programs()[0]?.name ?? 'selected workspace'}`,
        'Role/device previews became effective for navigation and permission checks',
        'Effective configuration inspector ready',
        'Published template changed facility/program workspace behavior.',
        'Effective configuration inspector snapshot retained',
      ];
      return {
        ...db,
        templateSetups: db.templateSetups.map((item) =>
          item.id === setup.id
            ? {
                ...item,
                status: 'published' as const,
                attestedBy: this.selectedPersonaId(),
                publishedAt: at,
                publishedVersion: setup.draftVersion,
                effectiveSummary,
              }
            : item,
        ),
        auditEvents: [
          {
            id: `audit-template-publish-${db.auditEvents.length + 1}`,
            tenantId: setup.tenantId,
            actorUserId: this.selectedPersonaId(),
            action: 'publish-template-setup',
            recordType: 'template-setup',
            recordId: setup.id,
            authority: this.persona().roleSummary,
            result: 'allowed' as const,
            at,
            reason: `Published template setup with ${setup.selectedPacks.length} packs after validation and attestation.`,
          },
          ...db.auditEvents,
        ],
        workItems: [
          {
            id: `work-template-effective-${db.workItems.length + 1}`,
            tenantId: setup.tenantId,
            facilityId: setup.facilityId,
            facilityProgramId: setup.programId,
            title: 'Effective configuration inspector ready',
            type: 'task' as const,
            severity: 'normal' as const,
            due: 'Now',
            owner: this.persona().displayName,
            context: 'Configuration setup',
            whyItMatters: 'Published template changed facility/program workspace behavior.',
            action: 'Inspect effective values',
            routingReasons: ['Configuration Admin', 'Facility Administrator'],
            status: 'open' as const,
          },
          ...db.workItems,
        ],
      };
    });
  }

  toggleIntakeReferralChannel(channelId: string): void {
    this.dbSignal.update((db) => ({
      ...db,
      intakeConfigurations: db.intakeConfigurations.map((config) =>
        config.tenantId === this.selectedTenantId() && config.facilityId === this.selectedFacilityId()
          ? {
              ...config,
              moduleStatus: 'draft' as const,
              referralChannels: config.referralChannels.map((channel) =>
                channel.id === channelId ? { ...channel, enabled: !channel.enabled } : channel),
            }
          : config),
    }));
    this.revalidateIntakeConfiguration();
  }

  toggleIntakeRequiredDocument(documentId: string): void {
    this.dbSignal.update((db) => ({
      ...db,
      intakeConfigurations: db.intakeConfigurations.map((config) =>
        config.tenantId === this.selectedTenantId() && config.facilityId === this.selectedFacilityId()
          ? {
              ...config,
              moduleStatus: 'draft' as const,
              requiredDocuments: config.requiredDocuments.map((document) =>
                document.id === documentId ? { ...document, required: !document.required } : document),
            }
          : config),
    }));
    this.revalidateIntakeConfiguration();
  }

  toggleIntakeDuplicateRule(ruleId: string): void {
    this.dbSignal.update((db) => ({
      ...db,
      intakeConfigurations: db.intakeConfigurations.map((config) =>
        config.tenantId === this.selectedTenantId() && config.facilityId === this.selectedFacilityId()
          ? {
              ...config,
              moduleStatus: 'draft' as const,
              duplicateRules: config.duplicateRules.map((rule) =>
                rule.id === ruleId ? { ...rule, enabled: !rule.enabled } : rule),
            }
          : config),
    }));
    this.revalidateIntakeConfiguration();
  }

  toggleIntakeStageAutoAdvance(policyId: string): void {
    this.dbSignal.update((db) => ({
      ...db,
      intakeConfigurations: db.intakeConfigurations.map((config) =>
        config.tenantId === this.selectedTenantId() && config.facilityId === this.selectedFacilityId()
          ? {
              ...config,
              moduleStatus: 'draft' as const,
              stagePolicies: config.stagePolicies.map((policy) =>
                policy.id === policyId ? { ...policy, autoAdvance: !policy.autoAdvance } : policy),
            }
          : config),
    }));
    this.revalidateIntakeConfiguration();
  }

  validateIntakeConfiguration(): void {
    this.revalidateIntakeConfiguration();
  }

  publishIntakeConfiguration(): void {
    this.dbSignal.update((db) => {
      const config = db.intakeConfigurations.find((item) => item.tenantId === this.selectedTenantId() && item.facilityId === this.selectedFacilityId())
        ?? db.intakeConfigurations.find((item) => item.tenantId === this.selectedTenantId());
      if (!config || config.moduleStatus !== 'validated') return db;

      const at = new Date().toISOString();
      return {
        ...db,
        intakeConfigurations: db.intakeConfigurations.map((item) =>
          item.id === config.id
            ? {
                ...item,
                moduleStatus: 'published' as const,
                publishedAt: at,
                publishedVersion: config.draftVersion,
                effectiveSummary: [
                  ...item.effectiveSummary,
                  `Published by ${this.persona().displayName} on ${new Date(at).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}.`,
                ],
              }
            : item,
        ),
        auditEvents: [
          {
            id: `audit-intake-publish-${db.auditEvents.length + 1}`,
            tenantId: config.tenantId,
            actorUserId: this.selectedPersonaId(),
            action: 'publish-intake-configuration',
            recordType: 'intake-configuration',
            recordId: config.id,
            authority: this.persona().roleSummary,
            result: 'allowed' as const,
            at,
            reason: `Published intake configuration for ${this.currentFacility().name} after validation, security review, and facility-type simulation.`,
          },
          ...db.auditEvents,
        ],
        workItems: [
          {
            id: `work-intake-published-${db.workItems.length + 1}`,
            tenantId: config.tenantId,
            facilityId: config.facilityId,
            facilityProgramId: this.programs()[0]?.id,
            title: `${this.currentFacility().code} intake configuration published`,
            type: 'task' as const,
            severity: 'normal' as const,
            due: 'Now',
            owner: this.persona().displayName,
            context: 'Intake governance',
            whyItMatters: 'Pipeline, waitlist, enrollment, and authority rules are now effective for the current facility type.',
            action: 'Inspect effective intake behavior',
            routingReasons: ['Configuration publish', 'Intake governance'],
            status: 'open' as const,
          },
          ...db.workItems,
        ],
      };
    });
  }

  private revalidateIntakeConfiguration(): void {
    this.dbSignal.update((db) => ({
      ...db,
      intakeConfigurations: db.intakeConfigurations.map((config) => {
        if (config.tenantId !== this.selectedTenantId() || config.facilityId !== this.selectedFacilityId()) return config;
        const enabledChannels = config.referralChannels.filter((item) => item.enabled).length;
        const referralDocs = config.requiredDocuments.filter((item) => item.stage === 'referral' && item.required).length;
        const hardStops = config.duplicateRules.filter((item) => item.enabled && item.threshold === 'hard-stop').length;
        const enrollmentOwners = config.stagePolicies.filter((item) => item.stage === 'Enrollment' && item.ownerRole.trim().length > 0).length;
        const facilityType = this.currentFacility().facilityType;
        const transportNeeded = facilityType.includes('transport') || facilityType.includes('adult-day') || facilityType.includes('group-home');
        const medicationNeeded = facilityType.includes('adult-day') || facilityType.includes('group-home');
        const familyNeeded = facilityType.includes('aba') || facilityType.includes('adult-day') || facilityType.includes('home') || facilityType.includes('group-home');
        const hasTransportSection = config.requiredSections.some((item) => item.required && item.label.toLowerCase().includes('transport'));
        const hasMedicationSection = config.requiredSections.some((item) => item.required && item.label.toLowerCase().includes('medication'));
        const hasFamilySection = config.requiredSections.some((item) => item.label.toLowerCase().includes('family') || item.label.toLowerCase().includes('guardian'));
        const hasWaitlistDecision = config.decisionAuthorities.some((item) => item.decision.toLowerCase().includes('enrollment') || item.decision.toLowerCase().includes('eligibility'));
        const hasSimulationCoverage = config.simulationChecks.length >= 2;
        const findings = config.validationFindings.map((finding) => {
          if (finding.code === 'channel-required') return { ...finding, resolved: enabledChannels > 0 };
          if (finding.code === 'document-gate') return { ...finding, resolved: referralDocs > 0 };
          if (finding.code === 'duplicate-hard-stop') return { ...finding, resolved: hardStops > 0 };
          if (finding.code === 'enrollment-owner') return { ...finding, resolved: enrollmentOwners > 0 };
          return finding;
        });
        const facilityChecks = [
          !transportNeeded || hasTransportSection,
          !medicationNeeded || hasMedicationSection,
          !familyNeeded || hasFamilySection,
          hasWaitlistDecision,
          hasSimulationCoverage,
        ];
        const valid = findings.every((finding) => finding.resolved) && facilityChecks.every(Boolean);
        const validationFindings = [
          ...findings,
          { code: 'facility-type-fit', label: 'Facility-type sections and workflow requirements are complete.', severity: 'important' as const, resolved: facilityChecks.every(Boolean) },
        ].filter((finding, index, list) => list.findIndex((item) => item.code === finding.code) === index);
        return {
          ...config,
          moduleStatus: valid ? 'validated' as const : 'draft' as const,
          validationFindings,
          effectiveSummary: [
            `${enabledChannels} referral channels are active for ${this.currentFacility().name}.`,
            `${config.requiredDocuments.filter((item) => item.required).length} required documents govern referral, eligibility, and enrollment movement.`,
            `${config.duplicateRules.filter((item) => item.enabled).length} duplicate rules are active with ${hardStops} hard-stop controls.`,
            `${config.routingBundles.length} routing bundles govern intake queue escalation and ownership.`,
            `Waitlist policy uses ${config.waitlistPolicy.prioritizationModel} with ${config.waitlistPolicy.holdDays} day hold windows.`,
            `Enrollment revalidation is ${config.enrollmentPolicy.revalidateBeforeEnrollment ? 'required' : 'not required'} before final conversion.`,
            `${config.simulationChecks.length} facility-specific simulation checks are configured for ${config.facilityTypeLabel.toLowerCase()}.`,
          ],
        };
      }),
    }));
  }

  private currentTemplateSetupRecord(db: MockDatabase): TemplateSetupState | undefined {
    return db.templateSetups.find((item) =>
      item.tenantId === this.selectedTenantId()
      && item.facilityId === this.selectedFacilityId()
      && item.programId === (this.programs()[0]?.id ?? item.programId),
    );
  }

  private currentIntakeConfigurationRecord(db: MockDatabase): IntakeConfigurationState | undefined {
    return db.intakeConfigurations.find((item) =>
      item.tenantId === this.selectedTenantId()
      && item.facilityId === this.selectedFacilityId(),
    );
  }

  private buildTemplateSetupDraft(
    db: MockDatabase,
    facility: Facility,
    program: FacilityProgram,
    preset: ReturnType<typeof facilityTypePreset>,
    options: {
      templateId: string;
      templateName: string;
      draftOrigin: TemplateSetupState['draftOrigin'];
      draftVersion: number;
      importedAt: string;
      importedBy: string;
    },
  ): TemplateSetupState {
    const existing = db.templateSetups.find((item) => item.tenantId === facility.tenantId && item.facilityId === facility.id && item.programId === program.id);
    return {
      id: existing?.id ?? `setup-${facility.id}`,
      tenantId: facility.tenantId,
      facilityId: facility.id,
      programId: program.id,
      selectedTemplateId: options.templateId,
      sourceTemplateId: options.templateId || undefined,
      draftOrigin: options.draftOrigin,
      draftVersion: options.draftVersion,
      publishedVersion: existing?.publishedVersion,
      importedAt: options.importedAt,
      importedBy: options.importedBy,
      answers: [
        { code: 'service-lines', question: 'Which services should open on first publish?', answer: options.draftOrigin === 'blank' ? '' : preset.serviceLines, required: true },
        { code: 'payer-model', question: 'What billing model should be installed?', answer: '', required: true },
        { code: 'family-access', question: 'How much family portal access is allowed?', answer: '', required: true },
        { code: 'intake-model', question: 'Which intake operating model applies?', answer: options.draftOrigin === 'blank' ? '' : preset.intakeModel, required: true },
        { code: 'attestation-owner', question: 'Who attests to configuration accuracy?', answer: this.persona().displayName, required: true },
      ],
      availablePacks: [...preset.availablePacks],
      selectedPacks: [...preset.selectedPacks],
      rolePreview: existing?.rolePreview ?? [
        { role: 'Facility Administrator', permissionCount: 28, visibleWorkspaces: ['Company', 'Programs', 'Intake', 'Compliance'], restrictedFields: ['Other tenant records'] },
        { role: 'Program Administrator', permissionCount: 18, visibleWorkspaces: ['Programs', 'Intake', 'Scheduling'], restrictedFields: ['Global configuration', 'Tenant admin'] },
      ],
      devicePreview: existing?.devicePreview ?? [
        { device: 'Desktop', mode: 'D-Preferred setup and publish', enabledActions: ['Validate baseline', 'Review packs', 'Publish'] },
        { device: 'Tablet', mode: 'M-ViewApprove', enabledActions: ['Review readiness', 'Inspect effective values'] },
        { device: 'Phone', mode: 'M-Simplified', enabledActions: ['View warnings', 'Approve attestation'] },
      ],
      validationFindings: [
        { code: 'required-answers', label: 'All guided questions answered', severity: 'normal', resolved: false },
        { code: 'pack-conflict', label: 'No capability pack conflicts remain', severity: 'important', resolved: true },
        { code: 'role-device-preview', label: 'Role and device previews are available', severity: 'important', resolved: true },
      ],
      attestedBy: existing?.attestedBy,
      publishedAt: existing?.publishedAt,
      status: 'draft',
      effectiveSummary: [
        `${facility.name} now has a local ${options.draftOrigin === 'blank' ? 'blank' : 'template-derived'} draft.`,
        options.templateName ? `Template source: ${options.templateName}.` : 'No server template is attached to this draft.',
        `Draft version ${options.draftVersion} is isolated to ${program.name}.`,
      ],
    };
  }

  private buildIntakeConfigurationDraft(
    facility: Facility,
    preset: ReturnType<typeof facilityTypePreset>,
    options: {
      templateId: string;
      templateName: string;
      draftOrigin: IntakeConfigurationState['draftOrigin'];
      draftVersion: number;
      importedAt: string;
      importedBy: string;
    },
  ): IntakeConfigurationState {
    const typeLabel = this.lookup('facility-type').find((item) => item.code === facility.facilityType)?.label ?? facility.facilityType;
    return {
      id: `intake-${facility.id}`,
      tenantId: facility.tenantId,
      facilityId: facility.id,
      facilityTypeLabel: typeLabel,
      intakeTemplate: options.templateName,
      sourceTemplateId: options.templateId || undefined,
      draftOrigin: options.draftOrigin,
      draftVersion: options.draftVersion,
      importedAt: options.importedAt,
      importedBy: options.importedBy,
      publishedVersion: undefined,
      publishedAt: undefined,
      moduleStatus: 'draft',
      requiredSections: preset.requiredSections.map((item) => ({ ...item })),
      referralChannels: preset.referralChannels.map((item) => ({ ...item })),
      requiredDocuments: preset.requiredDocuments.map((item) => ({ ...item })),
      duplicateRules: preset.duplicateRules.map((item) => ({ ...item })),
      stagePolicies: preset.stagePolicies.map((item) => ({ ...item })),
      routingBundles: preset.routingBundles.map((item) => ({ ...item })),
      waitlistPolicy: { ...preset.waitlistPolicy },
      enrollmentPolicy: { ...preset.enrollmentPolicy },
      decisionAuthorities: preset.decisionAuthorities.map((item) => ({ ...item })),
      simulationChecks: preset.simulationChecks.map((item) => ({ ...item })),
      validationFindings: preset.validationFindings.map((item) => ({ ...item, resolved: options.draftOrigin === 'blank' ? false : item.resolved })),
      effectiveSummary: [
        `${this.enabledChannelsForPreset(preset.referralChannels)} intake sources are staged for this local draft.`,
        `${this.requiredDocumentsForPreset(preset.requiredDocuments)} evidence gates are configured before publish.`,
        options.templateName ? `Lineage stays attached to ${options.templateName}.` : 'This intake draft is blank and facility-authored.',
      ],
    };
  }

  generateMorningBrief(): void {
    this.dbSignal.update((db) => ({
      ...db,
      morningBriefs: db.morningBriefs.map((brief) =>
        brief.tenantId === this.selectedTenantId()
          ? { ...brief, status: this.failureSimulation().overnightAnalyticsStale ? 'stale' as const : 'generated' as const, generatedAt: new Date().toISOString() }
          : brief,
      ),
      auditEvents: [
        {
          id: `audit-morning-brief-${db.auditEvents.length + 1}`,
          tenantId: this.selectedTenantId(),
          actorUserId: this.selectedPersonaId(),
          action: 'generate-morning-brief',
          recordType: 'morning-brief',
          recordId: `brief-${this.selectedTenantId()}`,
          authority: this.persona().roleSummary,
          result: this.failureSimulation().overnightAnalyticsStale ? 'queued' as const : 'allowed' as const,
          at: new Date().toISOString(),
          reason: this.failureSimulation().overnightAnalyticsStale ? 'Generated with stale overnight analytics warning.' : 'Generated deterministic morning brief facts and signals.',
        },
        ...db.auditEvents,
      ],
    }));
  }

  acceptMorningRecommendation(recommendationId: string): void {
    this.dbSignal.update((db) => {
      const brief = db.morningBriefs.find((item) => item.tenantId === this.selectedTenantId());
      const recommendation = brief?.recommendations.find((item) => item.id === recommendationId);
      if (!brief || !recommendation) return db;
      const draftWorkItemId = `work-brief-draft-${db.workItems.length + 1}`;
      return {
        ...db,
        morningBriefs: db.morningBriefs.map((item) =>
          item.id === brief.id
            ? { ...item, recommendations: item.recommendations.map((rec) => rec.id === recommendationId ? { ...rec, status: 'accepted-as-draft' as const, draftWorkItemId } : rec) }
            : item,
        ),
        workItems: [
          {
            id: draftWorkItemId,
            tenantId: brief.tenantId,
            facilityId: this.currentFacility().id,
            facilityProgramId: this.programs()[0]?.id,
            title: `Draft from morning brief: ${recommendation.title}`,
            type: 'recommendation' as const,
            severity: recommendation.riskLevel,
            due: 'Today',
            owner: this.persona().displayName,
            context: 'Analytics morning brief',
            whyItMatters: recommendation.rationale,
            action: 'Review draft task',
            routingReasons: ['Analytics recommendation accepted', 'Human review required'],
            status: 'open' as const,
          },
          ...db.workItems,
        ],
        auditEvents: [
          {
            id: `audit-brief-accept-${db.auditEvents.length + 1}`,
            tenantId: brief.tenantId,
            actorUserId: this.selectedPersonaId(),
            action: 'accept-morning-brief-recommendation',
            recordType: 'morning-brief-recommendation',
            recordId: recommendationId,
            authority: this.persona().roleSummary,
            result: 'drafted' as const,
            at: new Date().toISOString(),
            reason: `Accepted recommendation as draft task ${draftWorkItemId}.`,
          },
          ...db.auditEvents,
        ],
      };
    });
  }

  markMorningRecommendationIncorrect(recommendationId: string): void {
    this.setMorningRecommendationStatus(recommendationId, 'marked-incorrect', 'mark-morning-brief-recommendation-incorrect');
  }

  dismissMorningRecommendation(recommendationId: string): void {
    this.setMorningRecommendationStatus(recommendationId, 'dismissed', 'dismiss-morning-brief-recommendation');
  }

  previewSecureMessage(threadId: string): void {
    this.dbSignal.update((db) => {
      const thread = db.secureThreads.find((item) => item.id === threadId && item.tenantId === this.selectedTenantId());
      if (!thread) return db;
      const updatedThread: SecureCommunicationThread = {
        ...thread,
        status: 'previewed',
        validationFindings: thread.validationFindings.map((finding) => (
          finding.code === 'privacy-preview' || finding.code === 'recipient-authority' || finding.code === 'preference-policy'
            ? { ...finding, resolved: true }
            : finding
        )),
        messages: [
          {
            sender: this.persona().displayName,
            body: thread.privacyPreview,
            at: new Date().toISOString(),
            draft: true,
          },
          ...thread.messages,
        ],
      };
      return {
        ...db,
        secureThreads: db.secureThreads.map((item) => (item.id === thread.id ? updatedThread : item)),
        auditEvents: [
          {
            id: `audit-secure-preview-${db.auditEvents.length + 1}`,
            tenantId: thread.tenantId,
            actorUserId: this.selectedPersonaId(),
            action: 'preview-secure-message',
            recordType: 'secure-communication-thread',
            recordId: thread.id,
            authority: this.persona().roleSummary,
            result: 'drafted' as const,
            at: new Date().toISOString(),
            reason: 'Generated minimum-necessary privacy preview before external delivery.',
          },
          ...db.auditEvents,
        ],
      };
    });
  }

  sendSecureMessage(threadId: string): void {
    this.dbSignal.update((db) => {
      const thread = db.secureThreads.find((item) => item.id === threadId && item.tenantId === this.selectedTenantId());
      if (!thread || thread.validationFindings.some((finding) => finding.code !== 'disclosure-audit' && !finding.resolved)) return db;
      const pushFailed = thread.preferredChannel === 'push' && this.failureSimulation().pushDeliveryFailure;
      const smsFailed = (thread.preferredChannel === 'sms' || (pushFailed && thread.fallbackChannel === 'sms')) && this.failureSimulation().smsDeliveryFailure;
      const status: SecureCommunicationThread['status'] = smsFailed ? 'escalated' : pushFailed ? 'queued' : 'delivered';
      const channel = pushFailed ? thread.fallbackChannel : thread.preferredChannel;
      const deliveryEvents = [
        {
          at: new Date().toISOString(),
          channel: thread.preferredChannel,
          status: pushFailed || smsFailed ? 'failed' as const : 'delivered' as const,
          reason: pushFailed ? 'Push delivery failure simulation active.' : smsFailed ? 'SMS delivery failure simulation active.' : 'Delivered after authority, preference, and privacy checks.',
        },
        ...(pushFailed
          ? [{
              at: new Date().toISOString(),
              channel: thread.fallbackChannel,
              status: smsFailed ? 'escalated' as const : 'fallback' as const,
              reason: smsFailed ? 'Fallback SMS failed; in-app escalation retained.' : 'Fallback channel selected from recipient preference policy.',
            }]
          : []),
      ];
      const disclosure = {
        id: `disc-${thread.id}-${db.auditEvents.length + 1}`,
        at: new Date().toISOString(),
        actorUserId: this.selectedPersonaId(),
        channel,
        minimumNecessary: true,
        recipientAuthority: thread.recipientAuthority,
        contentHash: `mn-${thread.privacyPreview.length}-${thread.id}`,
      };
      const updatedThread: SecureCommunicationThread = {
        ...thread,
        status,
        validationFindings: thread.validationFindings.map((finding) => finding.code === 'disclosure-audit' ? { ...finding, resolved: true } : finding),
        deliveryEvents: [...deliveryEvents, ...thread.deliveryEvents],
        disclosureAudit: [disclosure, ...thread.disclosureAudit],
        messages: thread.messages.map((message, index) => index === 0 && message.draft ? { ...message, draft: false } : message),
      };
      return {
        ...db,
        secureThreads: db.secureThreads.map((item) => (item.id === thread.id ? updatedThread : item)),
        auditEvents: [
          {
            id: `audit-secure-send-${db.auditEvents.length + 1}`,
            tenantId: thread.tenantId,
            actorUserId: this.selectedPersonaId(),
            action: 'send-secure-message',
            recordType: 'secure-communication-thread',
            recordId: thread.id,
            authority: this.persona().roleSummary,
            result: status === 'escalated' ? 'queued' as const : 'allowed' as const,
            at: new Date().toISOString(),
            reason: `${thread.preferredChannel} delivery ${status}; disclosure audit ${disclosure.id} retained.`,
          },
          ...db.auditEvents,
        ],
      };
    });
  }

  acceptPartnerRequest(requestId: string): void {
    this.updatePartnerRequest(requestId, 'accept-partner-request', (request) => ({
      ...request,
      status: this.failureSimulation().partnerApiUnavailable ? 'retry-queued' : 'accepted',
      integrationState: this.failureSimulation().partnerApiUnavailable ? 'retry-queued' : 'sent',
      validationFindings: request.validationFindings.map((finding) => finding.code === 'scope' || finding.code === 'credential' ? { ...finding, resolved: true } : finding),
    }), this.failureSimulation().partnerApiUnavailable ? 'Partner API unavailable; request moved to retry queue.' : 'Partner accepted scoped transaction assignment.');
  }

  requestPartnerClarification(requestId: string): void {
    this.updatePartnerRequest(requestId, 'request-partner-clarification', (request) => ({
      ...request,
      status: 'clarification-requested',
      integrationState: request.integrationState === 'failed' ? 'manual-portal' : request.integrationState,
      validationFindings: request.validationFindings.map((finding) => finding.code === 'clarification' ? { ...finding, resolved: false } : finding),
    }), 'Clarification requested without expanding partner data scope.');
  }

  reconcilePartnerInvoice(requestId: string): void {
    this.updatePartnerRequest(requestId, 'reconcile-partner-invoice', (request) => ({
      ...request,
      status: request.validationFindings.some((finding) => finding.code === 'quantity' && !finding.resolved) ? 'invoice-exception' : 'reconciled',
      invoiceState: request.validationFindings.some((finding) => finding.code === 'quantity' && !finding.resolved) ? 'exception' : 'matched',
      validationFindings: request.validationFindings.map((finding) => finding.code === 'invoice' ? { ...finding, resolved: true } : finding),
    }), 'Invoice reconciliation evaluated delivery quantity, SLA, and transaction scope.');
  }

  selectFamilyDependent(participantId: string): void {
    this.dbSignal.update((db) => ({
      ...db,
      familyPortals: db.familyPortals.map((portal) =>
        portal.tenantId === this.selectedTenantId() && portal.familyUserId === this.selectedPersonaId() && portal.dependents.some((dependent) => dependent.participantId === participantId)
          ? { ...portal, selectedDependentId: participantId }
          : portal,
      ),
      auditEvents: [
        {
          id: `audit-select-family-dependent-${db.auditEvents.length + 1}`,
          tenantId: this.selectedTenantId(),
          actorUserId: this.selectedPersonaId(),
          action: 'select-family-dependent',
          recordType: 'family-portal-dependent',
          recordId: participantId,
          authority: this.persona().roleSummary,
          result: 'allowed' as const,
          at: new Date().toISOString(),
          reason: 'Dependent context switched and previous dependent data cleared from the family panel.',
        },
        ...db.auditEvents,
      ],
    }));
  }

  signFamilyForm(signatureId: string): void {
    this.updateFamilyPortal('sign-family-form', signatureId, (dependent, portal) => {
      const activeAuthority = dependent.authorityStatus === 'active';
      return {
        ...dependent,
        signatureQueue: dependent.signatureQueue.map((item) => {
          if (item.id !== signatureId) return item;
          const allowed = activeAuthority && dependent.permittedCategories.includes(item.requiredAuthority) && item.version === 'v2026.07';
          return {
            ...item,
            status: allowed ? 'signed' as const : 'blocked' as const,
            attestedAt: allowed ? new Date().toISOString() : item.attestedAt,
          };
        }),
        approvedUpdates: [
          {
            id: `family-update-signature-${portal.id}-${signatureId}`,
            title: activeAuthority ? 'Signed form sent for staff review' : 'Signature authority review required',
            summary: activeAuthority
              ? 'Family attestation captured; staff review keeps the approved clinical record unchanged until acceptance.'
              : 'The signer does not currently have enough authority for this dependent and form category.',
            approvedBy: activeAuthority ? 'Portal attestation workflow' : 'Authority gate',
            approvedAt: new Date().toISOString(),
            sourceRecords: [signatureId, dependent.participantId],
          },
          ...dependent.approvedUpdates,
        ],
      };
    });
  }

  submitFamilyFeedback(feedbackId: string): void {
    this.updateFamilyPortal('submit-family-feedback', feedbackId, (dependent) => ({
      ...dependent,
      feedbackDrafts: dependent.feedbackDrafts.map((item) =>
        item.id === feedbackId
          ? {
              ...item,
              status: item.urgency === 'urgent' || item.urgency === 'critical' ? 'escalated' as const : 'submitted-review' as const,
              attachmentState: this.offline() || this.storageUnavailable() ? 'pending-upload' as const : item.attachmentState === 'none' ? 'none' as const : 'available' as const,
              trackingId: item.trackingId ?? `FAM-${feedbackId.toUpperCase()}`,
              sourceAttribution: `${this.persona().displayName} family portal submission for ${dependent.participantName}`,
            }
          : item,
      ),
    }));
  }

  requestFamilySharing(requestId: string): void {
    this.updateFamilyPortal('request-family-sharing', requestId, (dependent) => ({
      ...dependent,
      sharingRequests: dependent.sharingRequests.map((item) =>
        item.id === requestId
          ? {
              ...item,
              status: dependent.authorityStatus === 'active' ? 'requested' as const : 'blocked' as const,
              reason: dependent.authorityStatus === 'active'
                ? 'Request routed to staff review; data sharing is not expanded until approved.'
                : 'Authority is limited or expired; staff review required before sharing changes.',
            }
          : item,
      ),
    }));
  }

  previewAdminAccess(profileId: string): void {
    this.updateAdminAccess(profileId, 'preview-admin-access', (profile) => ({
      ...profile,
      riskFindings: profile.riskFindings.map((finding) => finding.code === 'effective-preview' ? { ...finding, resolved: true } : finding),
    }), 'Effective access preview recalculated before any role change.');
  }

  revokeAdminSession(profileId: string, sessionId: string): void {
    this.updateAdminAccess(profileId, 'revoke-admin-session', (profile) => ({
      ...profile,
      sessions: profile.sessions.map((session) => session.id === sessionId ? { ...session, status: 'revoked' as const } : session),
    }), 'Session revoked and permission cache invalidation queued.');
  }

  requestAdminRoleChange(profileId: string, roleBundle: string): void {
    this.updateAdminAccess(profileId, 'request-admin-role-change', (profile) => {
      const toxic = profile.roleBundles.includes('Billing Submitter') && roleBundle === 'Incident Closer';
      const selfElevation = profile.id === this.selectedPersonaId();
      return {
        ...profile,
        pendingRoleChange: toxic || selfElevation ? 'blocked' : roleBundle,
        riskFindings: profile.riskFindings.map((finding) => {
          if (finding.code === 'toxic-combination') return { ...finding, resolved: !toxic };
          if (finding.code === 'self-elevation') return { ...finding, resolved: !selfElevation };
          return finding;
        }),
      };
    }, 'Role bundle change evaluated for self-elevation, toxic combinations, and last-admin protections.');
  }

  selectParticipantWorkspace(participantId: string): void {
    this.dbSignal.update((db) => ({
      ...db,
      participantManagement: db.participantManagement.map((item) => item.tenantId === this.selectedTenantId() ? { ...item, selectedParticipantId: participantId } : item),
      auditEvents: [
        {
          id: `audit-select-participant-workspace-${db.auditEvents.length + 1}`,
          tenantId: this.selectedTenantId(),
          actorUserId: this.selectedPersonaId(),
          action: 'select-participant-workspace',
          recordType: 'participant-workspace',
          recordId: participantId,
          authority: this.persona().roleSummary,
          result: 'allowed' as const,
          at: new Date().toISOString(),
          reason: 'Participant workspace context switched with relationship and timeline scope refreshed.',
        },
        ...db.auditEvents,
      ],
    }));
  }

  queueParticipantMerge(candidateId: string): void {
    this.updateParticipantManagement('queue-participant-merge', candidateId, (workspace) => ({
      ...workspace,
      mergeCandidates: workspace.mergeCandidates.map((candidate) => candidate.id === candidateId ? { ...candidate, status: 'queued-review' as const } : candidate),
    }), 'Duplicate merge candidate queued for independent review.');
  }

  refreshRelationshipAuthority(authorityId: string): void {
    this.updateParticipantManagement('refresh-relationship-authority', authorityId, (workspace) => ({
      ...workspace,
      relationshipAuthorities: workspace.relationshipAuthorities.map((authority) => authority.id === authorityId ? { ...authority, status: 'active' as const, expires: '2027-07-31' } : authority),
    }), 'Relationship authority refreshed after validation of identity and scope.');
  }

  queueBillingBlocker(blockerId: string): void {
    this.dbSignal.update((db) => ({
      ...db,
      billingWorkbenches: db.billingWorkbenches.map((item) => item.tenantId === this.selectedTenantId()
        ? {
            ...item,
            claimBlockers: item.claimBlockers.map((blocker) => blocker.id === blockerId ? { ...blocker, status: 'queued-batch' as const } : blocker),
          }
        : item),
      auditEvents: [
        {
          id: `audit-queue-billing-blocker-${db.auditEvents.length + 1}`,
          tenantId: this.selectedTenantId(),
          actorUserId: this.selectedPersonaId(),
          action: 'queue-billing-blocker',
          recordType: 'billing-claim-blocker',
          recordId: blockerId,
          authority: this.persona().roleSummary,
          result: 'allowed' as const,
          at: new Date().toISOString(),
          reason: 'Claim blocker moved to queued batch after evidence chain review.',
        },
        ...db.auditEvents,
      ],
    }));
  }

  simulateDenialAppeal(denialId: string): void {
    this.dbSignal.update((db) => ({
      ...db,
      billingWorkbenches: db.billingWorkbenches.map((item) => item.tenantId === this.selectedTenantId()
        ? {
            ...item,
            denialReviews: item.denialReviews.map((denial) => denial.id === denialId ? { ...denial, status: 'reviewed' as const, appealDraft: `${denial.appealDraft} Human evidence review appended.` } : denial),
          }
        : item),
      auditEvents: [
        {
          id: `audit-simulate-denial-appeal-${db.auditEvents.length + 1}`,
          tenantId: this.selectedTenantId(),
          actorUserId: this.selectedPersonaId(),
          action: 'simulate-denial-appeal',
          recordType: 'billing-denial-review',
          recordId: denialId,
          authority: this.persona().roleSummary,
          result: 'drafted' as const,
          at: new Date().toISOString(),
          reason: 'Denial appeal draft simulated with human-reviewed evidence chain.',
        },
        ...db.auditEvents,
      ],
    }));
  }

  updateFacilityType(facilityId: string, facilityType: string): void {
    this.dbSignal.update((db) => {
      const facility = db.facilities.find((item) => item.id === facilityId && item.tenantId === this.selectedTenantId());
      if (!facility) return db;
      const typeLabel = db.lookupValues.find((item) => item.lookTypeId === 'lt-facility-type' && item.code === facilityType)?.label ?? facilityType;
      const preset = facilityTypePreset(facilityType, typeLabel, facility.name, db.templates.filter((item) => item.tenantId === facility.tenantId));

      return {
        ...db,
        facilities: db.facilities.map((item) =>
          item.id === facilityId
            ? {
                ...item,
                facilityType,
                address: preset.address,
                serviceAreaDescription: preset.serviceAreaDescription,
              }
            : item,
        ),
        templateSetups: db.templateSetups.map((item) =>
          item.facilityId === facilityId
            ? {
                ...item,
                selectedTemplateId: preset.templateId ?? item.selectedTemplateId,
                sourceTemplateId: preset.templateId ?? item.sourceTemplateId,
                draftOrigin: 'template-import' as const,
                draftVersion: (item.draftVersion ?? 0) + 1,
                importedAt: new Date().toISOString(),
                importedBy: this.selectedPersonaId(),
                availablePacks: preset.availablePacks,
                selectedPacks: preset.selectedPacks,
                answers: item.answers.map((answer) =>
                  answer.code === 'service-lines'
                    ? { ...answer, answer: preset.serviceLines }
                    : answer.code === 'intake-model'
                      ? { ...answer, answer: preset.intakeModel }
                      : answer
                ),
                status: 'draft' as const,
                publishedAt: undefined,
                effectiveSummary: [
                  `${typeLabel} template baseline selected for ${facility.name}.`,
                  `${preset.selectedPacks.length} capability packs remain active for this facility type.`,
                  `${preset.serviceLines} now define the governed operating scope.`,
                ],
              }
            : item,
        ),
        intakeConfigurations: db.intakeConfigurations.map((item) =>
          item.facilityId === facilityId
            ? {
                ...item,
                facilityTypeLabel: typeLabel,
                intakeTemplate: preset.intakeTemplate,
                sourceTemplateId: preset.templateId ?? item.sourceTemplateId,
                draftOrigin: 'template-import' as const,
                draftVersion: (item.draftVersion ?? 0) + 1,
                importedAt: new Date().toISOString(),
                importedBy: this.selectedPersonaId(),
                moduleStatus: 'draft' as const,
                requiredSections: preset.requiredSections,
                referralChannels: preset.referralChannels,
                requiredDocuments: preset.requiredDocuments,
                duplicateRules: preset.duplicateRules,
                stagePolicies: preset.stagePolicies,
                routingBundles: preset.routingBundles,
                waitlistPolicy: preset.waitlistPolicy,
                enrollmentPolicy: preset.enrollmentPolicy,
                decisionAuthorities: preset.decisionAuthorities,
                simulationChecks: preset.simulationChecks,
                validationFindings: preset.validationFindings,
                effectiveSummary: [
                  `${this.enabledChannelsForPreset(preset.referralChannels)} intake sources are active for ${facility.name}.`,
                  `${this.requiredDocumentsForPreset(preset.requiredDocuments)} evidence gates must be satisfied before progression.`,
                  `${preset.simulationChecks.length} facility-specific simulation checks are configured for ${typeLabel.toLowerCase()}.`,
                ],
              }
            : item,
        ),
        auditEvents: [
          {
            id: `audit-facility-type-${db.auditEvents.length + 1}`,
            tenantId: facility.tenantId,
            actorUserId: this.selectedPersonaId(),
            action: 'update-facility-type',
            recordType: 'facility',
            recordId: facilityId,
            authority: this.persona().roleSummary,
            result: 'allowed' as const,
            at: new Date().toISOString(),
            reason: `Facility type changed to ${typeLabel}.`,
          },
          ...db.auditEvents,
        ],
      };
    });
  }

  updateFacilityDefinition(
    facilityId: string,
    payload: {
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
      organizationId: string;
      capacity: number;
      operatingHours: string;
      localContactName: string;
      localContactPhone: string;
      transportationEnabled: boolean;
      medicationEnabled: boolean;
    },
  ): void {
    this.dbSignal.update((db) => {
      const facility = db.facilities.find((item) => item.id === facilityId && item.tenantId === this.selectedTenantId());
      if (!facility) return db;

      const normalizedAddress = payload.address.trim();
      const normalizedServiceArea = payload.serviceAreaDescription.trim();
      const normalizedPrimaryAdministrator = payload.primaryAdministrator.trim();
      const normalizedTimeZone = payload.timeZone.trim();
      const normalizedRegionTags = payload.regionTags.map((item) => item.trim()).filter(Boolean);
      const normalizedLicenseNumber = payload.licenseNumber.trim();
      const normalizedMedicaidProviderId = payload.medicaidProviderId.trim();
      const normalizedNpi = payload.npi.trim();
      const normalizedAccreditation = payload.accreditation.trim();
      const normalizedGoLiveDate = payload.goLiveDate.trim();
      const normalizedOperatingHours = payload.operatingHours.trim();
      const normalizedLocalContactName = payload.localContactName.trim();
      const normalizedLocalContactPhone = payload.localContactPhone.trim();
      const normalizedCapacity = Math.max(0, payload.capacity || 0);
      const activeOrganization = db.organizations.some((item) => item.id === payload.organizationId && item.tenantId === facility.tenantId && item.active)
        ? payload.organizationId
        : facility.organizationId;

      return {
        ...db,
        facilities: db.facilities.map((item) =>
          item.id === facilityId
            ? {
                ...item,
                organizationId: activeOrganization,
                primaryAdministrator: normalizedPrimaryAdministrator,
                address: normalizedAddress,
                serviceAreaDescription: normalizedServiceArea || undefined,
                regionTags: normalizedRegionTags,
                timeZone: normalizedTimeZone,
                capacity: normalizedCapacity,
                licenseNumber: normalizedLicenseNumber || undefined,
                medicaidProviderId: normalizedMedicaidProviderId || undefined,
                npi: normalizedNpi || undefined,
                accreditation: normalizedAccreditation || undefined,
                goLiveDate: normalizedGoLiveDate || undefined,
                operatingHours: normalizedOperatingHours || undefined,
                localContactName: normalizedLocalContactName || undefined,
                localContactPhone: normalizedLocalContactPhone || undefined,
                transportationEnabled: payload.transportationEnabled,
                medicationEnabled: payload.medicationEnabled,
              }
            : item,
        ),
        auditEvents: [
          {
            id: `audit-facility-definition-${db.auditEvents.length + 1}`,
            tenantId: facility.tenantId,
            actorUserId: this.selectedPersonaId(),
            action: 'update-facility-definition',
            recordType: 'facility',
            recordId: facilityId,
            authority: this.persona().roleSummary,
            result: 'allowed' as const,
            at: new Date().toISOString(),
            reason: `Facility definition updated for ${facility.name}.`,
          },
          ...db.auditEvents,
        ],
      };
    });
  }

  createFacilityDraft(): string | undefined {
    const currentFacility = this.currentFacility();
    return this.createFacilityDraftFromWizard({
      name: `New ${this.lookup('facility-type').find((item) => item.code === currentFacility.facilityType)?.label ?? 'Facility'} Facility`,
      facilityType: currentFacility.facilityType,
      organizationId: currentFacility.organizationId,
      address: currentFacility.address ?? '',
      serviceAreaDescription: currentFacility.serviceAreaDescription ?? '',
      regionTags: [...currentFacility.regionTags],
      timeZone: currentFacility.timeZone,
      capacity: Math.max(24, Math.round(currentFacility.capacity * 0.75)),
      operatingHours: currentFacility.operatingHours ?? 'Mon-Fri 08:00-17:00',
      primaryAdministrator: this.persona().displayName,
      localContactName: this.persona().displayName,
      localContactPhone: currentFacility.localContactPhone ?? '',
      transportationEnabled: !!currentFacility.transportationEnabled,
      medicationEnabled: !!currentFacility.medicationEnabled,
      goLiveDate: new Date().toISOString().slice(0, 10),
      serviceLines: `${this.lookup('facility-type').find((item) => item.code === currentFacility.facilityType)?.label ?? 'Facility'} core services`,
      payerModel: 'Managed care with facility-scoped program overlays',
      familyAccess: 'Standard family portal access',
      intakeModel: `${this.lookup('facility-type').find((item) => item.code === currentFacility.facilityType)?.label ?? 'Facility'} intake with governed local review`,
      intakeStartMode: 'template',
      selectedTemplateId: '',
      selectedTemplateName: '',
    });
  }

  createFacilityDraftFromWizard(payload: {
    name: string;
    facilityType: string;
    organizationId: string;
    address: string;
    serviceAreaDescription: string;
    regionTags: string[];
    timeZone: string;
    capacity: number;
    operatingHours: string;
    primaryAdministrator: string;
    localContactName: string;
    localContactPhone: string;
    transportationEnabled: boolean;
    medicationEnabled: boolean;
    goLiveDate: string;
    serviceLines: string;
    payerModel: string;
    familyAccess: string;
    intakeModel: string;
    intakeStartMode: 'template' | 'blank';
    selectedTemplateId: string;
    selectedTemplateName: string;
  }): string | undefined {
    let createdFacilityId: string | undefined;

    this.dbSignal.update((db) => {
      const tenant = db.tenants.find((item) => item.id === this.selectedTenantId());
      const organization = db.organizations.find((item) => item.id === payload.organizationId && item.tenantId === this.selectedTenantId() && item.active);
      if (!tenant || !organization) return db;

      const existingFacilities = db.facilities.filter((item) => item.tenantId === tenant.id);
      const nextIndex = existingFacilities.length + 1;
      const code = `${tenant.code.slice(0, 3)}-${nextIndex.toString().padStart(2, '0')}`;
      const facilityId = `facility-${tenant.code.toLowerCase()}-${nextIndex.toString().padStart(2, '0')}`;
      const programId = `fp-${tenant.code.toLowerCase()}-${nextIndex.toString().padStart(2, '0')}-core`;
      const typeCode = payload.facilityType;
      const typeLabel = db.lookupValues.find((item) => item.lookTypeId === 'lt-facility-type' && item.code === typeCode)?.label ?? typeCode;
      const preset = facilityTypePreset(typeCode, typeLabel, payload.name.trim(), db.templates.filter((item) => item.tenantId === tenant.id));
      const selectedTemplate = payload.intakeStartMode === 'template'
        ? db.templates.find((item) => item.id === payload.selectedTemplateId && item.tenantId === tenant.id && item.status === 'published')
          ?? (preset.templateId ? db.templates.find((item) => item.id === preset.templateId && item.tenantId === tenant.id) : undefined)
        : undefined;
      const selectedPacks = selectedTemplate?.packs.length ? [...selectedTemplate.packs] : [...preset.selectedPacks];
      const availablePacks = Array.from(new Set([...(preset.availablePacks ?? []), ...(selectedTemplate?.packs ?? [])]));
      const selectedTemplateId = payload.intakeStartMode === 'template' ? (selectedTemplate?.id ?? preset.templateId ?? '') : '';
      const selectedTemplateName = payload.intakeStartMode === 'template'
        ? (selectedTemplate?.name ?? payload.selectedTemplateName.trim() ?? preset.intakeTemplate)
        : `${typeLabel} Blank Intake Draft`;
      const draftOrigin = payload.intakeStartMode === 'template' ? 'template-import' as const : 'blank' as const;

      const facility: Facility = {
        id: facilityId,
        tenantId: tenant.id,
        organizationId: organization.id,
        name: payload.name.trim(),
        code,
        lifecycleStatus: 'draft',
        facilityType: typeCode,
        primaryAdministrator: payload.primaryAdministrator.trim(),
        address: payload.address.trim() || preset.address,
        serviceAreaDescription: payload.serviceAreaDescription.trim() || preset.serviceAreaDescription,
        regionTags: payload.regionTags.length ? payload.regionTags : [],
        timeZone: payload.timeZone.trim() || tenant.defaultTimeZone,
        capacity: Math.max(1, payload.capacity),
        active: true,
        licenseNumber: '',
        medicaidProviderId: '',
        npi: '',
        accreditation: '',
        goLiveDate: payload.goLiveDate.trim(),
        operatingHours: payload.operatingHours.trim() || 'Mon-Fri 08:00-17:00',
        localContactName: payload.localContactName.trim(),
        localContactPhone: payload.localContactPhone.trim(),
        transportationEnabled: payload.transportationEnabled,
        medicationEnabled: payload.medicationEnabled,
        enabledFacilityProgramIds: [programId],
        templateInstallationId: `ti-${facilityId}`,
      };

      const program: FacilityProgram = {
        id: programId,
        tenantId: tenant.id,
        organizationId: organization.id,
        facilityId,
        name: `${typeLabel} Core Program`,
        programType: this.programTypeForFacilityType(typeCode),
        edition: this.editionForFacilityType(typeCode),
        capabilityPacks: selectedPacks,
        capacity: facility.capacity,
        active: true,
      };

      const templateSetup: TemplateSetupState = {
        id: `setup-${facilityId}`,
        tenantId: tenant.id,
        facilityId,
        programId,
        selectedTemplateId,
        sourceTemplateId: selectedTemplateId || undefined,
        draftOrigin,
        draftVersion: 1,
        importedAt: draftOrigin === 'template-import' ? new Date().toISOString() : undefined,
        importedBy: draftOrigin === 'template-import' ? this.selectedPersonaId() : undefined,
        answers: [
          { code: 'service-lines', question: 'Which services should open on first publish?', answer: payload.serviceLines.trim() || preset.serviceLines, required: true },
          { code: 'payer-model', question: 'What billing model should be installed?', answer: payload.payerModel.trim(), required: true },
          { code: 'family-access', question: 'How much family portal access is allowed?', answer: payload.familyAccess.trim(), required: true },
          { code: 'intake-model', question: 'Which intake operating model applies?', answer: payload.intakeModel.trim() || preset.intakeModel, required: true },
          { code: 'attestation-owner', question: 'Who attests to configuration accuracy?', answer: payload.primaryAdministrator.trim(), required: true },
        ],
        availablePacks,
        selectedPacks,
        rolePreview: [
          { role: 'Facility Administrator', permissionCount: 28, visibleWorkspaces: ['Company', 'Programs', 'Intake', 'Compliance'], restrictedFields: ['Other tenant records'] },
          { role: 'Program Administrator', permissionCount: 18, visibleWorkspaces: ['Programs', 'Intake', 'Scheduling'], restrictedFields: ['Global configuration', 'Tenant admin'] },
        ],
        devicePreview: [
          { device: 'Desktop', mode: 'D-Preferred setup and publish', enabledActions: ['Validate baseline', 'Review packs', 'Publish'] },
          { device: 'Tablet', mode: 'M-ViewApprove', enabledActions: ['Review readiness', 'Inspect effective values'] },
          { device: 'Phone', mode: 'M-Simplified', enabledActions: ['View warnings', 'Approve attestation'] },
        ],
        validationFindings: [
          { code: 'required-answers', label: 'All guided onboarding answers were captured.', severity: 'normal', resolved: true },
          { code: 'pack-conflict', label: 'No capability pack conflicts remain', severity: 'important', resolved: true },
          { code: 'role-device-preview', label: 'Role and device previews are available', severity: 'important', resolved: true },
        ],
        status: 'draft',
        effectiveSummary: [
          draftOrigin === 'template-import'
            ? `${selectedTemplateName} imported for ${facility.name}.`
            : `${facility.name} starts with a facility-authored blank intake baseline.`,
          `${selectedPacks.length} capability packs are preloaded for first-time setup.`,
          'Draft facility remains editable until definition is approved.',
        ],
      };

      const intakeConfiguration: IntakeConfigurationState = {
        id: `intake-${facilityId}`,
        tenantId: tenant.id,
        facilityId,
        facilityTypeLabel: typeLabel,
        intakeTemplate: selectedTemplateName,
        sourceTemplateId: selectedTemplateId || undefined,
        draftOrigin,
        draftVersion: 1,
        importedAt: draftOrigin === 'template-import' ? new Date().toISOString() : undefined,
        importedBy: draftOrigin === 'template-import' ? this.selectedPersonaId() : undefined,
        moduleStatus: 'draft',
        requiredSections: preset.requiredSections,
        referralChannels: preset.referralChannels,
        requiredDocuments: preset.requiredDocuments,
        duplicateRules: preset.duplicateRules,
        stagePolicies: preset.stagePolicies,
        routingBundles: preset.routingBundles,
        waitlistPolicy: preset.waitlistPolicy,
        enrollmentPolicy: preset.enrollmentPolicy,
        decisionAuthorities: preset.decisionAuthorities,
        simulationChecks: preset.simulationChecks,
        validationFindings: preset.validationFindings,
        effectiveSummary: [
          `${this.enabledChannelsForPreset(preset.referralChannels)} intake sources are enabled for first-time setup.`,
          `${this.requiredDocumentsForPreset(preset.requiredDocuments)} evidence gates are required before approval.`,
          draftOrigin === 'template-import'
            ? `${selectedTemplateName} remains attached as the starting template lineage.`
            : `${preset.simulationChecks.length} governance checks are ready for facility-authored validation.`,
        ],
      };

      createdFacilityId = facilityId;
      return {
        ...db,
        facilities: [...db.facilities, facility],
        programs: [...db.programs, program],
        templateSetups: [...db.templateSetups, templateSetup],
        intakeConfigurations: [...db.intakeConfigurations, intakeConfiguration],
        auditEvents: [
          {
            id: `audit-facility-create-${db.auditEvents.length + 1}`,
            tenantId: tenant.id,
            actorUserId: this.selectedPersonaId(),
            action: 'create-facility-draft',
            recordType: 'facility',
            recordId: facilityId,
            authority: this.persona().roleSummary,
            result: 'drafted' as const,
            at: new Date().toISOString(),
            reason: `Draft facility ${facility.name} created through guided onboarding with ${draftOrigin === 'template-import' ? selectedTemplateName : 'a blank intake baseline'}.`,
          },
          ...db.auditEvents,
        ],
      };
    });

    if (createdFacilityId) {
      this.selectedFacilityId.set(createdFacilityId);
    }

    return createdFacilityId;
  }

  approveFacilityDefinition(facilityId: string): void {
    this.dbSignal.update((db) => {
      const facility = db.facilities.find((item) => item.id === facilityId && item.tenantId === this.selectedTenantId());
      if (!facility || facility.lifecycleStatus !== 'draft') return db;
      if (!this.canApproveFacility(db, facilityId)) return db;
      return {
        ...db,
        facilities: db.facilities.map((item) =>
          item.id === facilityId
            ? { ...item, lifecycleStatus: 'approved' as const }
            : item,
        ),
        auditEvents: [
          {
            id: `audit-facility-approve-${db.auditEvents.length + 1}`,
            tenantId: facility.tenantId,
            actorUserId: this.selectedPersonaId(),
            action: 'approve-facility-definition',
            recordType: 'facility',
            recordId: facilityId,
            authority: this.persona().roleSummary,
            result: 'allowed' as const,
            at: new Date().toISOString(),
            reason: `Facility definition approved for ${facility.name}.`,
          },
          ...db.auditEvents,
        ],
      };
    });
  }

  activateFacilityDefinition(facilityId: string): void {
    this.dbSignal.update((db) => {
      const facility = db.facilities.find((item) => item.id === facilityId && item.tenantId === this.selectedTenantId());
      if (!facility || facility.lifecycleStatus !== 'approved') return db;
      if (!this.canActivateFacility(db, facilityId)) return db;
      return {
        ...db,
        facilities: db.facilities.map((item) =>
          item.id === facilityId
            ? { ...item, lifecycleStatus: 'active' as const, goLiveDate: item.goLiveDate ?? new Date().toISOString().slice(0, 10) }
            : item,
        ),
        auditEvents: [
          {
            id: `audit-facility-activate-${db.auditEvents.length + 1}`,
            tenantId: facility.tenantId,
            actorUserId: this.selectedPersonaId(),
            action: 'activate-facility-definition',
            recordType: 'facility',
            recordId: facilityId,
            authority: this.persona().roleSummary,
            result: 'allowed' as const,
            at: new Date().toISOString(),
            reason: `Facility definition activated for ${facility.name}.`,
          },
          ...db.auditEvents,
        ],
      };
    });
  }

  lookup(typeCode: string): LookupValue[] {
    const type = this.db().lookTypes.find((x) => x.code === typeCode);
    return this.db().lookupValues.filter((x) => x.lookTypeId === type?.id && x.active);
  }

  private enabledChannelsFor(config: IntakeConfigurationState): number {
    return config.referralChannels.filter((item) => item.enabled).length;
  }

  private requiredDocumentsFor(config: IntakeConfigurationState): number {
    return config.requiredDocuments.filter((item) => item.required).length;
  }

  private enabledChannelsForPreset(channels: IntakeConfigurationState['referralChannels']): number {
    return channels.filter((item) => item.enabled).length;
  }

  private requiredDocumentsForPreset(documents: IntakeConfigurationState['requiredDocuments']): number {
    return documents.filter((item) => item.required).length;
  }

  private programTypeForFacilityType(facilityType: string): string {
    if (facilityType === 'transportation-depot') return 'transportation';
    if (facilityType === 'group-home') return 'group-home';
    if (facilityType === 'home-community-service-area') return 'home-care';
    if (facilityType === 'assisted-living') return 'assisted-living';
    if (facilityType === 'adult-day-center' || facilityType === 'memory-care') return 'adult-day';
    return 'aba-clinic';
  }

  private editionForFacilityType(facilityType: string): FacilityProgram['edition'] {
    if (facilityType === 'aba-clinic') return 'aba';
    if (facilityType === 'group-home' || facilityType === 'assisted-living') return 'residential';
    if (facilityType === 'home-community-service-area') return 'home-care';
    if (facilityType === 'transportation-depot') return 'shared';
    return 'adult-day';
  }

  private canApproveFacility(db: MockDatabase, facilityId: string): boolean {
    return this.facilityReadinessChecks(db, facilityId).slice(0, 4).every((item) => item.ready);
  }

  private canActivateFacility(db: MockDatabase, facilityId: string): boolean {
    return this.facilityReadinessChecks(db, facilityId).every((item) => item.ready);
  }

  private facilityReadinessChecks(db: MockDatabase, facilityId: string): { ready: boolean }[] {
    const facility = db.facilities.find((item) => item.id === facilityId);
    const templateSetup = db.templateSetups.find((item) => item.facilityId === facilityId);
    const intakeConfiguration = db.intakeConfigurations.find((item) => item.facilityId === facilityId);
    const programs = db.programs.filter((item) => item.facilityId === facilityId && item.active);

    if (!facility) return [];

    return [
      {
        ready: !!facility.primaryAdministrator?.trim()
          && !!facility.timeZone.trim()
          && (!!facility.address?.trim() || !!facility.serviceAreaDescription?.trim())
          && facility.regionTags.length > 0,
      },
      {
        ready: programs.length > 0,
      },
      {
        ready: templateSetup?.status === 'validated' || templateSetup?.status === 'published',
      },
      {
        ready: intakeConfiguration?.moduleStatus === 'validated' || intakeConfiguration?.moduleStatus === 'published',
      },
      {
        ready: intakeConfiguration?.moduleStatus === 'published',
      },
    ];
  }

  private updateFamilyPortal(action: string, recordId: string, update: (dependent: FamilyDependentAccess, portal: FamilyPortalState) => FamilyDependentAccess): void {
    this.dbSignal.update((db) => {
      const portal = db.familyPortals.find((item) => item.tenantId === this.selectedTenantId() && item.familyUserId === this.selectedPersonaId());
      const dependent = portal?.dependents.find((item) => item.participantId === portal.selectedDependentId);
      if (!portal || !dependent) return db;
      const updatedDependent = update(dependent, portal);
      return {
        ...db,
        familyPortals: db.familyPortals.map((item) =>
          item.id === portal.id
            ? { ...item, dependents: item.dependents.map((dep) => dep.participantId === dependent.participantId ? updatedDependent : dep) }
            : item,
        ),
        auditEvents: [
          {
            id: `audit-${action}-${db.auditEvents.length + 1}`,
            tenantId: portal.tenantId,
            actorUserId: this.selectedPersonaId(),
            action,
            recordType: 'family-portal',
            recordId,
            authority: this.persona().roleSummary,
            result: this.offline() || this.storageUnavailable() ? 'queued' as const : 'allowed' as const,
            at: new Date().toISOString(),
            reason: `${dependent.participantName} family portal action entered review with authority and minimum necessary checks.`,
          },
          ...db.auditEvents,
        ],
      };
    });
  }

  private updateAdminAccess(profileId: string, action: string, update: (profile: AdminAccessProfile) => AdminAccessProfile, reason: string): void {
    this.dbSignal.update((db) => {
      const profile = db.adminAccessProfiles.find((item) => item.id === profileId && item.tenantId === this.selectedTenantId());
      if (!profile) return db;
      const updated = update(profile);
      return {
        ...db,
        adminAccessProfiles: db.adminAccessProfiles.map((item) => item.id === profileId ? updated : item),
        auditEvents: [
          {
            id: `audit-${action}-${db.auditEvents.length + 1}`,
            tenantId: profile.tenantId,
            actorUserId: this.selectedPersonaId(),
            action,
            recordType: 'admin-access-profile',
            recordId: profileId,
            authority: this.persona().roleSummary,
            result: updated.pendingRoleChange === 'blocked' ? 'denied' as const : 'allowed' as const,
            at: new Date().toISOString(),
            reason,
          },
          ...db.auditEvents,
        ],
      };
    });
  }

  private updateParticipantManagement(action: string, recordId: string, update: (workspace: ParticipantManagementState['participants'][number]) => ParticipantManagementState['participants'][number], reason: string): void {
    this.dbSignal.update((db) => {
      const state = db.participantManagement.find((item) => item.tenantId === this.selectedTenantId());
      if (!state) return db;
      const workspace = state.participants.find((item) => item.participantId === state.selectedParticipantId);
      if (!workspace) return db;
      return {
        ...db,
        participantManagement: db.participantManagement.map((item) => item.id === state.id ? { ...item, participants: item.participants.map((participant) => participant.participantId === workspace.participantId ? update(workspace) : participant) } : item),
        auditEvents: [
          {
            id: `audit-${action}-${db.auditEvents.length + 1}`,
            tenantId: state.tenantId,
            actorUserId: this.selectedPersonaId(),
            action,
            recordType: 'participant-workspace',
            recordId,
            authority: this.persona().roleSummary,
            result: 'allowed' as const,
            at: new Date().toISOString(),
            reason,
          },
          ...db.auditEvents,
        ],
      };
    });
  }

  private recordWorkflowAction(payload: WorkflowActionPayload, action: string, result: 'allowed' | 'queued' | 'drafted', artifactLabel: string): void {
    this.dbSignal.update((db) => {
      const run = db.workflowRuns.find((item) => item.id === payload.runId);
      if (!run) return db;
      const outcomeLabel = db.lookupValues.find((item) => item.code === payload.outcomeCode && item.lookTypeId === 'lt-workflow-outcome')?.label ?? payload.outcomeCode;
      const missingRequired = payload.fields.filter((field) => field.required && !field.value).map((field) => field.label);
      const fieldEdits: WorkflowFieldEdit[] = payload.fields.map((field, index) => ({
        id: `wf-edit-${run.id}-${db.workflowFieldEdits.length + index + 1}`,
        tenantId: run.tenantId,
        runId: run.id,
        fieldLabel: field.label,
        previousValue: this.previousWorkflowFieldValue(run.id, field.label),
        newValue: field.value,
        actorUserId: this.selectedPersonaId(),
        action: action === 'save-workflow-draft' ? 'save-draft' : 'submit',
        at: new Date().toISOString(),
      }));
      const updatedRun: WorkflowRun = {
        ...run,
        status: action === 'submit-workflow-action' && run.status === 'ready-for-review' ? 'complete' : run.status,
        artifacts: [
          { label: `${artifactLabel}: ${outcomeLabel}`, kind: action === 'save-workflow-draft' ? 'draft' : 'audit', state: missingRequired.length ? 'validation-hold' : result === 'queued' ? 'queued' : 'available' },
          ...run.artifacts,
        ],
      };
      return {
        ...db,
        workflowRuns: db.workflowRuns.map((item) => (item.id === run.id ? updatedRun : item)),
        workflowFieldEdits: [...fieldEdits, ...db.workflowFieldEdits],
        auditEvents: [
          {
            id: `audit-${action}-${run.id}-${db.auditEvents.length + 1}`,
            tenantId: run.tenantId,
            actorUserId: this.selectedPersonaId(),
            action,
            recordType: 'workflow-run',
            recordId: run.id,
            authority: this.persona().roleSummary,
            result,
            at: new Date().toISOString(),
            reason: `${outcomeLabel}: ${payload.note} (${payload.fields.length} fields, ${missingRequired.length} missing)`,
          },
          ...db.auditEvents,
        ],
      };
    });
  }

  private previousWorkflowFieldValue(runId: string, fieldLabel: string): string {
    return this.db().workflowFieldEdits.find((item) => item.runId === runId && item.fieldLabel === fieldLabel)?.newValue ?? 'Seeded value';
  }

  private setMorningRecommendationStatus(recommendationId: string, status: 'dismissed' | 'marked-incorrect', action: string): void {
    this.dbSignal.update((db) => {
      const brief = db.morningBriefs.find((item) => item.tenantId === this.selectedTenantId());
      if (!brief) return db;
      return {
        ...db,
        morningBriefs: db.morningBriefs.map((item) =>
          item.id === brief.id
            ? { ...item, recommendations: item.recommendations.map((rec) => rec.id === recommendationId ? { ...rec, status } : rec) }
            : item,
        ),
        auditEvents: [
          {
            id: `audit-brief-disposition-${db.auditEvents.length + 1}`,
            tenantId: brief.tenantId,
            actorUserId: this.selectedPersonaId(),
            action,
            recordType: 'morning-brief-recommendation',
            recordId: recommendationId,
            authority: this.persona().roleSummary,
            result: 'allowed' as const,
            at: new Date().toISOString(),
            reason: `Recommendation disposition updated to ${status}.`,
          },
          ...db.auditEvents,
        ],
      };
    });
  }

  private updatePartnerRequest(requestId: string, action: string, update: (request: PartnerServiceRequest) => PartnerServiceRequest, note: string): void {
    this.dbSignal.update((db) => {
      const request = db.partnerRequests.find((item) => item.id === requestId && item.tenantId === this.selectedTenantId());
      if (!request) return db;
      const updated = update({
        ...request,
        statusHistory: [
          { at: new Date().toISOString(), actor: this.persona().displayName, action, note },
          ...request.statusHistory,
        ],
      });
      return {
        ...db,
        partnerRequests: db.partnerRequests.map((item) => (item.id === request.id ? updated : item)),
        auditEvents: [
          {
            id: `audit-${action}-${db.auditEvents.length + 1}`,
            tenantId: request.tenantId,
            actorUserId: this.selectedPersonaId(),
            action,
            recordType: 'partner-service-request',
            recordId: request.id,
            authority: this.persona().roleSummary,
            result: updated.status === 'retry-queued' ? 'queued' as const : 'allowed' as const,
            at: new Date().toISOString(),
            reason: note,
          },
          ...db.auditEvents,
        ],
      };
    });
  }
}

function buildDatabase(): MockDatabase {
  const tenants: Tenant[] = [
    { id: 'tenant-brightpath', name: 'BrightPath Behavioral Health Group', code: 'BPBHG', subscriptionTier: 'enterprise', defaultTimeZone: 'America/New_York', active: true },
    { id: 'tenant-sunrise', name: 'Sunrise Community Care Network', code: 'SCCN', subscriptionTier: 'enterprise', defaultTimeZone: 'America/New_York', active: true },
    { id: 'tenant-horizon', name: 'Horizon Ability & Living Services', code: 'HALS', subscriptionTier: 'enterprise', defaultTimeZone: 'America/New_York', active: true },
  ];

  const organizations = [
    { id: 'org-brightpath', tenantId: 'tenant-brightpath', legalName: 'BrightPath Behavioral Health Services LLC', dbaName: 'BrightPath', phone: '+1 609-555-0100', email: 'operations@brightpath.example', taxIdentifierMasked: '**-***4100', active: true },
    { id: 'org-sunrise', tenantId: 'tenant-sunrise', legalName: 'Sunrise Community Care Network Inc.', dbaName: 'Sunrise', phone: '+1 609-555-0200', email: 'hello@sunrisecare.example', taxIdentifierMasked: '**-***6200', active: true },
    { id: 'org-horizon', tenantId: 'tenant-horizon', legalName: 'Horizon Ability & Living Services Inc.', dbaName: 'Horizon', phone: '+1 732-555-0300', email: 'support@horizonability.example', taxIdentifierMasked: '**-***8300', active: true },
  ];

  const facilities: Facility[] = [
    facility('facility-bp-north', 'tenant-brightpath', 'org-brightpath', 'BrightPath North Brunswick Clinic', 'BP-01', 'aba-clinic', 52, ['fp-bp-north-aba', 'fp-bp-north-parent']),
    facility('facility-bp-princeton', 'tenant-brightpath', 'org-brightpath', 'BrightPath Princeton Clinic', 'BP-02', 'aba-clinic', 38, ['fp-bp-princeton-aba', 'fp-bp-princeton-assess']),
    facility('facility-bp-newark', 'tenant-brightpath', 'org-brightpath', 'BrightPath Newark Clinic', 'BP-03', 'aba-clinic', 46, ['fp-bp-newark-aba']),
    facility('facility-bp-home', 'tenant-brightpath', 'org-brightpath', 'BrightPath Central Home & Community Services', 'BP-04', 'home-community-service-area', 70, ['fp-bp-home-aba']),
    facility('facility-sun-trenton', 'tenant-sunrise', 'org-sunrise', 'Sunrise Trenton Adult Day Center', 'SUN-01', 'adult-day-center', 92, ['fp-sun-trenton-day', 'fp-sun-trenton-memory', 'fp-sun-trenton-transport']),
    facility('facility-sun-hamilton', 'tenant-sunrise', 'org-sunrise', 'Sunrise Hamilton Day & Memory Center', 'SUN-02', 'adult-day-center', 68, ['fp-sun-hamilton-day', 'fp-sun-hamilton-memory']),
    facility('facility-sun-princeton', 'tenant-sunrise', 'org-sunrise', 'Sunrise Princeton Community Day Program', 'SUN-03', 'adult-day-center', 44, ['fp-sun-princeton-day']),
    facility('facility-sun-home', 'tenant-sunrise', 'org-sunrise', 'Sunrise Home & Personal Care Services', 'SUN-04', 'home-community-service-area', 120, ['fp-sun-home-care']),
    facility('facility-sun-depot', 'tenant-sunrise', 'org-sunrise', 'Sunrise Transportation and Fleet Depot', 'SUN-05', 'transportation-depot', 18, ['fp-sun-fleet']),
    facility('facility-hor-edison', 'tenant-horizon', 'org-horizon', 'Horizon Edison Day Habilitation Center', 'HOR-01', 'multi-service-care-center', 86, ['fp-hor-edison-day', 'fp-hor-edison-community']),
    facility('facility-hor-employment', 'tenant-horizon', 'org-horizon', 'Horizon New Brunswick Employment & Community Hub', 'HOR-02', 'employment-community-hub', 50, ['fp-hor-employment']),
    facility('facility-hor-maple', 'tenant-horizon', 'org-horizon', 'Maple Grove Residence', 'HOR-03', 'group-home', 6, ['fp-hor-maple-res']),
    facility('facility-hor-riverbend', 'tenant-horizon', 'org-horizon', 'Riverbend Residence', 'HOR-04', 'group-home', 8, ['fp-hor-riverbend-res']),
    facility('facility-hor-oakview', 'tenant-horizon', 'org-horizon', 'Oakview Supported Living & Transport Hub', 'HOR-05', 'transportation-depot', 42, ['fp-hor-oakview']),
  ];

  const programs: FacilityProgram[] = facilities.flatMap((f) =>
    f.enabledFacilityProgramIds.map((id, index) => ({
      id,
      tenantId: f.tenantId,
      organizationId: f.organizationId,
      facilityId: f.id,
      name: programName(id),
      programType: programType(id),
      edition: edition(id),
      capabilityPacks: packs(id),
      capacity: Math.max(8, Math.floor(f.capacity / Math.max(1, f.enabledFacilityProgramIds.length)) + index),
      active: true,
    })),
  );

  const personas: Persona[] = [
    { id: 'user-raj-mehta', displayName: 'Raj Mehta', tenantIds: tenants.map((x) => x.id), defaultTenantId: 'tenant-sunrise', roleSummary: 'Demo navigator, configuration admin, executive analyst', density: 'dense', demoOnly: true },
    { id: 'user-maria-lopez', displayName: 'Maria Lopez', tenantIds: ['tenant-sunrise'], defaultTenantId: 'tenant-sunrise', roleSummary: 'Center admin, intake, dispatcher, compliance, billing viewer', density: 'compact' },
    { id: 'user-maya-patel', displayName: 'Dr. Maya Patel', tenantIds: ['tenant-brightpath'], defaultTenantId: 'tenant-brightpath', roleSummary: 'BCBA, clinical director, plan approver', density: 'compact' },
    { id: 'user-sarah-nguyen', displayName: 'Sarah Nguyen', tenantIds: ['tenant-brightpath'], defaultTenantId: 'tenant-brightpath', roleSummary: 'RBT, assigned clients and drafts', density: 'compact' },
    { id: 'user-luis-ramirez', displayName: 'Luis Ramirez', tenantIds: ['tenant-sunrise'], defaultTenantId: 'tenant-sunrise', roleSummary: 'Driver, assigned route only', density: 'comfortable' },
    { id: 'user-james-carter', displayName: 'James Carter', tenantIds: ['tenant-horizon'], defaultTenantId: 'tenant-horizon', roleSummary: 'IDD director, residential oversight, incident triage', density: 'compact' },
    { id: 'user-david-chen', displayName: 'David Chen', tenantIds: ['tenant-sunrise'], defaultTenantId: 'tenant-sunrise', roleSummary: 'CareRx pharmacy partner coordinator', density: 'compact' },
    { id: 'user-elaine-carter', displayName: 'Elaine Carter', tenantIds: ['tenant-brightpath'], defaultTenantId: 'tenant-brightpath', roleSummary: 'Family user for two dependents with different authority', density: 'comfortable' },
  ];

  const participants = [
    namedParticipant('person-bp-client-0001', 'tenant-brightpath', 'facility-bp-north', 'fp-bp-north-aba', 'BP-0001', 'Emily Carter', 8, 'Garden State Family Health', 'urgent', ['Plan review due Aug 10', 'Protocol change pending'], 'Elaine Carter'),
    namedParticipant('person-bp-client-0002', 'tenant-brightpath', 'facility-bp-newark', 'fp-bp-newark-aba', 'BP-0002', 'Jason Morris', 11, 'NJ Community Medicaid Demo Plan', 'critical', ['Session uncovered', '18 auth units remaining'], 'Danielle Morris'),
    namedParticipant('person-sun-0001', 'tenant-sunrise', 'facility-sun-trenton', 'fp-sun-trenton-memory', 'SUN-0001', 'John Smith', 79, 'SeniorCare Day Services Contract', 'urgent', ['Medication refusal draft', 'Fall risk'], 'Priya Smith'),
    namedParticipant('person-sun-0002', 'tenant-sunrise', 'facility-sun-hamilton', 'fp-sun-hamilton-memory', 'SUN-0002', 'Mary Johnson', 84, 'Sunrise Private Pay', 'important', ['High elopement risk', 'Care conference scheduled'], 'Mark Johnson'),
    namedParticipant('person-hor-0001', 'tenant-horizon', 'facility-hor-edison', 'fp-hor-edison-day', 'HOR-0001', 'Daniel Foster', 27, 'Community Living Waiver Demo', 'important', ['Seizure precautions', 'Handoff pending'], 'Michael Foster'),
  ];
  participants.push(...generateParticipants(facilities, programs, 415));

  const workItems = [
    work('work-sun-route-driver', 'tenant-sunrise', 'facility-sun-depot', 'Route B has no driver', 'exception', 'urgent', '08:15', 'Maria Lopez', 'Transportation Dispatcher / Center Administrator / On-Call Manager', 'Service interruption and family ETA risk', 'Assign replacement', ['Transportation Dispatcher', 'Facility Administrator', 'On-Call Manager']),
    work('work-sun-med-refusal', 'tenant-sunrise', 'facility-sun-trenton', 'John Smith medication refusal incident needs review', 'approval', 'urgent', '10:45', 'Nurse Karen Douglas', 'Sunrise Trenton Adult Day', 'Medication and incident record cannot finalize with missing clinical follow-up', 'Review incident draft', ['Center Administrator', 'Medication Reviewer']),
    work('work-sun-intakes', 'tenant-sunrise', 'facility-sun-hamilton', 'Three intake reviews waiting on eligibility decision', 'task', 'important', 'Today', 'Maria Lopez', 'SUN-01 / SUN-02 intake queue', 'Admissions and waitlist positions are blocked', 'Open intake board', ['Intake Coordinator']),
    work('work-sun-billing', 'tenant-sunrise', 'facility-sun-trenton', 'Four billing exceptions caused by missing service evidence', 'exception', 'important', 'Fri', 'Maria Lopez', 'Adult Day billing', 'Claim value cannot be released until notes and attendance align', 'Resolve blockers', ['Billing Viewer', 'Compliance Reviewer']),
    work('work-bp-auth', 'tenant-brightpath', 'facility-bp-newark', 'Jason Morris authorization expires with 7 future sessions affected', 'exception', 'urgent', 'Jul 31', 'Angela Reed', 'BrightPath Newark ABA', 'Scheduling may create nonbillable services without renewal', 'Start renewal', ['Clinical Director', 'Authorization Specialist', 'Scheduler']),
    work('work-bp-note', 'tenant-brightpath', 'facility-bp-north', 'Emily Carter session note draft pending signature', 'draft', 'important', 'Today', 'Sarah Nguyen', 'North Brunswick Clinic ABA', 'Billing hold remains until note and signature are complete', 'Resume note', ['RBT', 'BCBA Reviewer']),
    work('work-hor-capa', 'tenant-horizon', 'facility-hor-riverbend', 'CAPA effectiveness review due for shift handoff omissions', 'approval', 'urgent', 'Today', 'James Carter', 'Riverbend Residence', 'Repeat incidents may indicate corrective actions were ineffective', 'Open CAPA', ['Compliance Action Owner', 'IDD Director']),
  ];
  workItems.push(...generateWork(tenants, facilities, 95));

  const intakes = generateOperational('intake', tenants, facilities, participants, 110, ['Referral received', 'Screening', 'Assessment scheduled', 'Waitlisted', 'Eligibility review']);
  const schedules = generateOperational('schedule', tenants, facilities, participants, 180, ['Scheduled', 'Uncovered', 'Confirmed', 'Completed', 'Cancelled']);
  const routes = generateOperational('route', tenants, facilities.filter((x) => x.facilityType.includes('transport') || x.name.includes('Day') || x.name.includes('Habilitation')), participants, 86, ['On route', 'Late', 'Missing driver', 'Vehicle conflict', 'Completed']);
  const medication = generateOperational('med', tenants, facilities, participants, 80, ['Due', 'Administered', 'Refused', 'Review', 'Pharmacy clarification']);
  const incidents = generateOperational('incident', tenants, facilities, participants, 92, ['Draft', 'Triage', 'Investigation', 'Reportability review', 'Closed']);
  const capas = generateOperational('capa', tenants, facilities, participants, 38, ['Open', 'Actions due', 'Evidence review', 'Effectiveness due', 'Closed']);
  const billing = generateOperational('billing', tenants, facilities, participants, 145, ['Ready', 'Blocked - note', 'Blocked - EVV', 'Denied', 'Paid']).map((x, index) => ({ ...x, value: 125 + (index % 17) * 88 }));
  const documents = generateOperational('document', tenants, facilities, participants, 130, ['Available', 'Scanning', 'Queued - storage unavailable', 'Rejected malware test', 'Legal hold']);
  const partners = generateOperational('partner', tenants, facilities, participants, 64, ['Offered', 'Accepted', 'Clarification', 'Delivery in progress', 'Invoice exception']);
  const messages = generateOperational('message', tenants, facilities, participants, 120, ['Unread', 'Acknowledged', 'Waiting on family', 'Partner reply due', 'Draft']);
  const analytics = generateOperational('analytics', tenants, facilities, participants, 74, ['Fact', 'Statistical signal', 'AI suggestion draft', 'Completeness warning', 'Accepted as draft']);
  const plans = generateOperational('plan', tenants, facilities, participants, 96, ['Assessment due', 'Draft plan', 'Signature pending', 'Goal review', 'Compliance warning']);
  const services = generateOperational('service', tenants, facilities, participants, 82, ['Active', 'Draft definition', 'Rate review', 'Authorization mapped', 'Package conflict']);
  const workforce = generateOperational('workforce', tenants, facilities, participants, 110, ['Active staff', 'Credential expiring', 'Delegation pending', 'Availability conflict', 'Payroll review']);
  const notifications = generateOperational('notification', tenants, facilities, participants, 88, ['Queued', 'Delivered', 'Preference conflict', 'Escalated', 'Disclosure logged']);
  const compliance = generateOperational('compliance', tenants, facilities, participants, 104, ['In calendar', 'Evidence due', 'Survey finding', 'Risk accepted', 'Attestation required']);
  const templates: TemplateRecord[] = [
    template('tpl-aba-multi', 'tenant-brightpath', 'Multi-location ABA Provider', ['Central Intake', 'Central Billing', 'Family Portal', 'Premium AI Voice', 'Advanced Analytics'], 94),
    template('tpl-aba-rapid-start', 'tenant-brightpath', 'ABA Rapid Start Clinic', ['Central Intake', 'Family Portal', 'Assessment', 'Scheduler'], 92),
    template('tpl-aba-school-community', 'tenant-brightpath', 'ABA School and Community Expansion', ['Central Intake', 'Family Portal', 'Mobile Workforce', 'Authorization'], 90),
    template('tpl-aba-high-touch-family', 'tenant-brightpath', 'ABA High-Touch Family Coordination', ['Central Intake', 'Family Portal', 'Secure Communications', 'Advanced Analytics'], 88),
    template('tpl-adult-day-trans-med', 'tenant-sunrise', 'Adult Day with Transportation/Medication/Meals', ['Memory Support', 'Transportation', 'Medication', 'Family Portal', 'Partner Portal'], 91),
    template('tpl-adult-day-memory-lite', 'tenant-sunrise', 'Adult Day Memory Lite', ['Memory Support', 'Medication', 'Meals', 'Family Portal'], 93),
    template('tpl-adult-day-full-campus', 'tenant-sunrise', 'Adult Day Full Campus Operations', ['Memory Support', 'Transportation', 'Medication', 'Meals', 'Partner Portal', 'Advanced Analytics'], 89),
    template('tpl-home-evv', 'tenant-sunrise', 'Home Care with EVV', ['Mobile Workforce', 'EVV', 'Family Portal'], 86),
    template('tpl-home-discharge-fast-track', 'tenant-sunrise', 'Home Care Hospital Discharge Fast Track', ['Mobile Workforce', 'Authorization', 'Family Portal', 'Secure Communications'], 92),
    template('tpl-home-dementia-support', 'tenant-sunrise', 'Dementia Home Support and Family Coordination', ['Mobile Workforce', 'Family Portal', 'Advanced Analytics', 'Authorization'], 87),
    template('tpl-transport-rider-intake', 'tenant-sunrise', 'Transportation Rider Intake and Handoff', ['Transportation', 'Dispatch Console', 'Mobile Workforce'], 95),
    template('tpl-transport-shared-fleet', 'tenant-sunrise', 'Shared Fleet and Overflow Coordination', ['Transportation', 'Dispatch Console', 'Partner Portal', 'Advanced Analytics'], 90),
    template('tpl-idd-residential', 'tenant-horizon', 'IDD Day, Residential, Community, and Supported Employment', ['Medication', 'Family Portal', 'Central Compliance', 'Shared Transportation'], 89),
    template('tpl-idd-group-home-governed', 'tenant-horizon', 'IDD Group Home Governed Intake', ['Medication', 'Family Portal', 'Central Compliance', 'Incident Governance'], 91),
    template('tpl-idd-community-hub', 'tenant-horizon', 'IDD Employment and Community Hub', ['Family Portal', 'Transportation', 'Advanced Analytics', 'Services'], 90),
    template('tpl-idd-residential-transition', 'tenant-horizon', 'Residential Transition and Placement', ['Medication', 'Family Portal', 'Secure Communications', 'Central Compliance'], 88),
  ];
  const templateSetups: TemplateSetupState[] = [
    {
      id: 'setup-sun-adult-day',
      tenantId: 'tenant-sunrise',
      facilityId: 'facility-sun-trenton',
      programId: 'fp-sun-trenton-day',
      selectedTemplateId: 'tpl-adult-day-trans-med',
      sourceTemplateId: 'tpl-adult-day-trans-med',
      draftOrigin: 'template-import',
      draftVersion: 3,
      publishedVersion: 2,
      importedAt: '2026-07-21T09:10:00-04:00',
      importedBy: 'user-raj-mehta',
      answers: [
        { code: 'service-lines', question: 'Which services should open on first publish?', answer: 'Adult day, memory support, transportation, medication pass, meals', required: true },
        { code: 'payer-model', question: 'What billing model should be installed?', answer: 'Managed care authorization with private-pay fallback', required: true },
        { code: 'family-access', question: 'How much family portal access is allowed?', answer: 'Schedule, transport ETA, forms, privacy-safe care updates', required: true },
        { code: 'attestation-owner', question: 'Who attests to configuration accuracy?', answer: 'Raj Mehta', required: true },
      ],
      availablePacks: ['Memory Support', 'Transportation', 'Medication', 'Meals', 'Family Portal', 'Partner Portal', 'Home EVV', 'Advanced Analytics'],
      selectedPacks: ['Memory Support', 'Transportation', 'Medication', 'Meals', 'Family Portal'],
      rolePreview: [
        { role: 'Center Administrator', permissionCount: 31, visibleWorkspaces: ['Daily Operations', 'Medication', 'Incidents', 'Family'], restrictedFields: ['Full SSN', 'Partner credentials'] },
        { role: 'Driver', permissionCount: 6, visibleWorkspaces: ['Driver Mobile', 'Route Handoff'], restrictedFields: ['Clinical notes', 'Billing facts'] },
        { role: 'Family Contact', permissionCount: 8, visibleWorkspaces: ['Family Home', 'Transport ETA', 'Forms'], restrictedFields: ['Restricted clinical narrative', 'Other dependents'] },
      ],
      devicePreview: [
        { device: 'Desktop', mode: 'D-Preferred setup and publish', enabledActions: ['Validate dependencies', 'Preview roles', 'Publish'] },
        { device: 'Tablet', mode: 'M-ViewApprove', enabledActions: ['Review packs', 'Inspect effective values'] },
        { device: 'Phone', mode: 'M-Simplified', enabledActions: ['Approve attestation', 'View warnings'] },
      ],
      validationFindings: [
        { code: 'required-answers', label: 'All guided questions answered', severity: 'normal', resolved: true },
        { code: 'pack-conflict', label: 'Capability pack conflicts resolved', severity: 'important', resolved: true },
        { code: 'role-device-preview', label: 'Role and device previews generated', severity: 'normal', resolved: true },
        { code: 'reauth', label: 'Publish requires reauthentication and configuration.publish', severity: 'urgent', resolved: false },
      ],
      status: 'validated',
      effectiveSummary: ['Draft inspector ready; publish will update facility/program workspace context.'],
    },
    {
      id: 'setup-sun-hamilton-day',
      tenantId: 'tenant-sunrise',
      facilityId: 'facility-sun-hamilton',
      programId: 'fp-sun-hamilton-day',
      selectedTemplateId: 'tpl-adult-day-memory-lite',
      sourceTemplateId: 'tpl-adult-day-memory-lite',
      draftOrigin: 'template-import',
      draftVersion: 2,
      publishedVersion: 1,
      importedAt: '2026-07-22T08:40:00-04:00',
      importedBy: 'user-raj-mehta',
      answers: [
        { code: 'service-lines', question: 'Which services should open on first publish?', answer: 'Adult day, memory support, medication oversight, meals', required: true },
        { code: 'payer-model', question: 'What billing model should be installed?', answer: 'Managed care with county waiver overlays', required: true },
        { code: 'family-access', question: 'How much family portal access is allowed?', answer: 'Attendance, meals, care-safe updates, forms, transport notices', required: true },
        { code: 'intake-model', question: 'Which intake operating model applies?', answer: 'Adult day memory-lite intake with tighter nurse review', required: true },
        { code: 'attestation-owner', question: 'Who attests to configuration accuracy?', answer: 'Raj Mehta', required: true },
      ],
      availablePacks: ['Memory Support', 'Transportation', 'Medication', 'Meals', 'Family Portal', 'Partner Portal', 'Advanced Analytics'],
      selectedPacks: ['Memory Support', 'Medication', 'Meals', 'Family Portal'],
      rolePreview: [
        { role: 'Center Administrator', permissionCount: 29, visibleWorkspaces: ['Company', 'Intake', 'Daily Operations', 'Family'], restrictedFields: ['Other facility records'] },
        { role: 'Nurse Reviewer', permissionCount: 14, visibleWorkspaces: ['Intake', 'Medication', 'Incidents'], restrictedFields: ['Billing release', 'Tenant settings'] },
      ],
      devicePreview: [
        { device: 'Desktop', mode: 'D-Preferred setup and publish', enabledActions: ['Validate', 'Preview roles', 'Publish'] },
        { device: 'Tablet', mode: 'M-ViewApprove', enabledActions: ['Review findings', 'Approve attestation'] },
      ],
      validationFindings: [
        { code: 'required-answers', label: 'All guided questions answered', severity: 'normal', resolved: true },
        { code: 'pack-conflict', label: 'Capability pack conflicts resolved', severity: 'important', resolved: true },
        { code: 'role-device-preview', label: 'Role and device previews generated', severity: 'normal', resolved: true },
      ],
      status: 'published',
      publishedAt: '2026-07-24T09:15:00-04:00',
      effectiveSummary: ['Hamilton day center runs on the published memory-lite baseline with medication and meals governance.'],
    },
    {
      id: 'setup-sun-home-care',
      tenantId: 'tenant-sunrise',
      facilityId: 'facility-sun-home',
      programId: 'fp-sun-home-care',
      selectedTemplateId: 'tpl-home-dementia-support',
      sourceTemplateId: 'tpl-home-dementia-support',
      draftOrigin: 'template-import',
      draftVersion: 4,
      publishedVersion: 3,
      importedAt: '2026-07-21T11:30:00-04:00',
      importedBy: 'user-raj-mehta',
      answers: [
        { code: 'service-lines', question: 'Which services should open on first publish?', answer: 'Home care, personal care, respite, dementia support', required: true },
        { code: 'payer-model', question: 'What billing model should be installed?', answer: 'Authorization-first with private duty fallback', required: true },
        { code: 'family-access', question: 'How much family portal access is allowed?', answer: 'Visits, EVV-safe status, forms, consent, secure messaging', required: true },
        { code: 'intake-model', question: 'Which intake operating model applies?', answer: 'Discharge-driven home care intake with geography and caregiver match rules', required: true },
        { code: 'attestation-owner', question: 'Who attests to configuration accuracy?', answer: 'Maria Lopez', required: true },
      ],
      availablePacks: ['Mobile Workforce', 'EVV', 'Family Portal', 'Authorization', 'Advanced Analytics', 'Secure Communications'],
      selectedPacks: ['Mobile Workforce', 'Family Portal', 'Authorization', 'Advanced Analytics'],
      rolePreview: [
        { role: 'Home Care Administrator', permissionCount: 26, visibleWorkspaces: ['Company', 'Intake', 'Scheduling', 'Services'], restrictedFields: ['Other tenant records'] },
        { role: 'Scheduler', permissionCount: 12, visibleWorkspaces: ['Intake', 'Scheduling'], restrictedFields: ['Compliance admin', 'Billing publish'] },
      ],
      devicePreview: [
        { device: 'Desktop', mode: 'D-Preferred setup and publish', enabledActions: ['Validate baseline', 'Publish', 'Inspect lineage'] },
        { device: 'Phone', mode: 'M-Simplified', enabledActions: ['Review findings', 'Approve attestation'] },
      ],
      validationFindings: [
        { code: 'required-answers', label: 'All guided questions answered', severity: 'normal', resolved: true },
        { code: 'pack-conflict', label: 'Capability pack conflicts resolved', severity: 'important', resolved: true },
        { code: 'role-device-preview', label: 'Role and device previews generated', severity: 'normal', resolved: true },
      ],
      status: 'published',
      publishedAt: '2026-07-25T08:25:00-04:00',
      effectiveSummary: ['Sunrise home care uses the dementia-support baseline with family communication and authorization controls.'],
    },
    {
      id: 'setup-sun-fleet',
      tenantId: 'tenant-sunrise',
      facilityId: 'facility-sun-depot',
      programId: 'fp-sun-fleet',
      selectedTemplateId: '',
      draftOrigin: 'blank',
      draftVersion: 2,
      publishedVersion: 1,
      importedAt: '2026-07-19T07:20:00-04:00',
      importedBy: 'user-maria-lopez',
      answers: [
        { code: 'service-lines', question: 'Which services should open on first publish?', answer: 'Rider intake, route handoff, overflow dispatch, escort governance', required: true },
        { code: 'payer-model', question: 'What billing model should be installed?', answer: 'Internal service and county trip cost allocation', required: true },
        { code: 'family-access', question: 'How much family portal access is allowed?', answer: 'ETA, handoff status, route-change requests only', required: true },
        { code: 'intake-model', question: 'Which intake operating model applies?', answer: 'Dispatch-led rider intake with authority and handoff validation', required: true },
        { code: 'attestation-owner', question: 'Who attests to configuration accuracy?', answer: 'Maria Lopez', required: true },
      ],
      availablePacks: ['Transportation', 'Dispatch Console', 'Partner Portal', 'Mobile Workforce', 'Advanced Analytics'],
      selectedPacks: ['Transportation', 'Dispatch Console', 'Mobile Workforce'],
      rolePreview: [
        { role: 'Dispatch Supervisor', permissionCount: 16, visibleWorkspaces: ['Company', 'Transport', 'Intake'], restrictedFields: ['Clinical narrative', 'Billing release'] },
        { role: 'Driver', permissionCount: 6, visibleWorkspaces: ['Route Handoff'], restrictedFields: ['Intake governance', 'Compliance admin'] },
      ],
      devicePreview: [
        { device: 'Desktop', mode: 'D-Preferred setup and publish', enabledActions: ['Validate rider intake', 'Publish', 'Review route-fit checks'] },
        { device: 'Phone', mode: 'M-Full', enabledActions: ['Review handoff rules', 'Inspect route exceptions'] },
      ],
      validationFindings: [
        { code: 'required-answers', label: 'All guided questions answered', severity: 'normal', resolved: true },
        { code: 'pack-conflict', label: 'Capability pack conflicts resolved', severity: 'important', resolved: true },
        { code: 'role-device-preview', label: 'Role and device previews generated', severity: 'normal', resolved: true },
      ],
      status: 'published',
      publishedAt: '2026-07-23T14:10:00-04:00',
      effectiveSummary: ['Sunrise fleet uses a blank-authored dispatch baseline tuned for rider intake and handoff control.'],
    },
    {
      id: 'setup-bp-north-aba',
      tenantId: 'tenant-brightpath',
      facilityId: 'facility-bp-north',
      programId: 'fp-bp-north-aba',
      selectedTemplateId: 'tpl-aba-rapid-start',
      sourceTemplateId: 'tpl-aba-rapid-start',
      draftOrigin: 'template-import',
      draftVersion: 3,
      publishedVersion: 2,
      importedAt: '2026-07-21T13:20:00-04:00',
      importedBy: 'user-sarah-nguyen',
      answers: [
        { code: 'service-lines', question: 'Which services should open on first publish?', answer: 'ABA clinic therapy, parent training, diagnostic review', required: true },
        { code: 'payer-model', question: 'What billing model should be installed?', answer: 'Commercial authorization with Medicaid secondary where applicable', required: true },
        { code: 'family-access', question: 'How much family portal access is allowed?', answer: 'Forms, schedule, treatment-safe summaries, secure messages', required: true },
        { code: 'intake-model', question: 'Which intake operating model applies?', answer: 'Rapid-start clinic ABA intake with family and provider referrals', required: true },
        { code: 'attestation-owner', question: 'Who attests to configuration accuracy?', answer: 'Dr. Maya Patel', required: true },
      ],
      availablePacks: ['Central Intake', 'Central Billing', 'Family Portal', 'Assessment', 'Scheduler', 'Advanced Analytics'],
      selectedPacks: ['Central Intake', 'Family Portal', 'Assessment', 'Scheduler'],
      rolePreview: [
        { role: 'Clinical Director', permissionCount: 24, visibleWorkspaces: ['Company', 'Intake', 'Plans', 'Billing'], restrictedFields: ['Other tenant records'] },
        { role: 'ABA Intake Coordinator', permissionCount: 12, visibleWorkspaces: ['Intake', 'Scheduling'], restrictedFields: ['Clinical plan signoff', 'Config publish'] },
      ],
      devicePreview: [
        { device: 'Desktop', mode: 'D-Preferred setup and publish', enabledActions: ['Validate clinic baseline', 'Publish', 'Preview queue impact'] },
        { device: 'Tablet', mode: 'M-ViewApprove', enabledActions: ['Review readiness', 'Approve attestation'] },
      ],
      validationFindings: [
        { code: 'required-answers', label: 'All guided questions answered', severity: 'normal', resolved: true },
        { code: 'pack-conflict', label: 'Capability pack conflicts resolved', severity: 'important', resolved: true },
        { code: 'role-device-preview', label: 'Role and device previews generated', severity: 'normal', resolved: true },
      ],
      status: 'validated',
      effectiveSummary: ['North Brunswick clinic has a rapid-start ABA draft ready for final publish after operational signoff.'],
    },
    {
      id: 'setup-bp-home-aba',
      tenantId: 'tenant-brightpath',
      facilityId: 'facility-bp-home',
      programId: 'fp-bp-home-aba',
      selectedTemplateId: 'tpl-aba-school-community',
      sourceTemplateId: 'tpl-aba-school-community',
      draftOrigin: 'template-import',
      draftVersion: 2,
      publishedVersion: 1,
      importedAt: '2026-07-20T10:45:00-04:00',
      importedBy: 'user-sarah-nguyen',
      answers: [
        { code: 'service-lines', question: 'Which services should open on first publish?', answer: 'Home ABA, school ABA, community sessions', required: true },
        { code: 'payer-model', question: 'What billing model should be installed?', answer: 'Authorization with community travel overlays', required: true },
        { code: 'family-access', question: 'How much family portal access is allowed?', answer: 'Visit status, forms, secure messages, school-safe updates', required: true },
        { code: 'intake-model', question: 'Which intake operating model applies?', answer: 'Home and community ABA with geography and school coordination', required: true },
        { code: 'attestation-owner', question: 'Who attests to configuration accuracy?', answer: 'Dr. Maya Patel', required: true },
      ],
      availablePacks: ['Central Intake', 'Family Portal', 'Mobile Workforce', 'Authorization', 'Advanced Analytics'],
      selectedPacks: ['Central Intake', 'Family Portal', 'Mobile Workforce', 'Authorization'],
      rolePreview: [
        { role: 'Community Intake Reviewer', permissionCount: 14, visibleWorkspaces: ['Company', 'Intake', 'Scheduling'], restrictedFields: ['Billing publish', 'Global config'] },
        { role: 'Operations Lead', permissionCount: 18, visibleWorkspaces: ['Intake', 'Scheduling', 'Services'], restrictedFields: ['Other facility records'] },
      ],
      devicePreview: [
        { device: 'Desktop', mode: 'D-Preferred setup and publish', enabledActions: ['Validate geography rules', 'Review EVV-safe configuration', 'Publish'] },
        { device: 'Phone', mode: 'M-Simplified', enabledActions: ['Review findings', 'Inspect travel constraints'] },
      ],
      validationFindings: [
        { code: 'required-answers', label: 'All guided questions answered', severity: 'normal', resolved: true },
        { code: 'pack-conflict', label: 'Capability pack conflicts resolved', severity: 'important', resolved: true },
        { code: 'role-device-preview', label: 'Role and device previews generated', severity: 'normal', resolved: true },
      ],
      status: 'published',
      publishedAt: '2026-07-24T16:40:00-04:00',
      effectiveSummary: ['BrightPath home/community operations run on the school-community ABA baseline.'],
    },
    {
      id: 'setup-hor-maple-res',
      tenantId: 'tenant-horizon',
      facilityId: 'facility-hor-maple',
      programId: 'fp-hor-maple-res',
      selectedTemplateId: 'tpl-idd-group-home-governed',
      sourceTemplateId: 'tpl-idd-group-home-governed',
      draftOrigin: 'template-import',
      draftVersion: 2,
      publishedVersion: 1,
      importedAt: '2026-07-20T09:05:00-04:00',
      importedBy: 'user-james-carter',
      answers: [
        { code: 'service-lines', question: 'Which services should open on first publish?', answer: 'Residential habilitation, transport support, guardian approvals', required: true },
        { code: 'payer-model', question: 'What billing model should be installed?', answer: 'Waiver and residential support services', required: true },
        { code: 'family-access', question: 'How much family portal access is allowed?', answer: 'Visits, approved updates, forms, secure messages', required: true },
        { code: 'intake-model', question: 'Which intake operating model applies?', answer: 'Governed residential placement with household-fit review', required: true },
        { code: 'attestation-owner', question: 'Who attests to configuration accuracy?', answer: 'James Carter', required: true },
      ],
      availablePacks: ['Medication', 'Family Portal', 'Central Compliance', 'Incident Governance', 'Shared Transportation'],
      selectedPacks: ['Medication', 'Family Portal', 'Central Compliance', 'Incident Governance'],
      rolePreview: [
        { role: 'Residential Administrator', permissionCount: 22, visibleWorkspaces: ['Company', 'Intake', 'Compliance', 'Incidents'], restrictedFields: ['Other tenant records'] },
        { role: 'IDD Intake Coordinator', permissionCount: 11, visibleWorkspaces: ['Intake', 'Documents'], restrictedFields: ['Config publish', 'Billing admin'] },
      ],
      devicePreview: [
        { device: 'Desktop', mode: 'D-Preferred setup and publish', enabledActions: ['Validate placement governance', 'Publish', 'Inspect authority map'] },
        { device: 'Tablet', mode: 'M-ViewApprove', enabledActions: ['Review findings', 'Approve attestation'] },
      ],
      validationFindings: [
        { code: 'required-answers', label: 'All guided questions answered', severity: 'normal', resolved: true },
        { code: 'pack-conflict', label: 'Capability pack conflicts resolved', severity: 'important', resolved: true },
        { code: 'role-device-preview', label: 'Role and device previews generated', severity: 'normal', resolved: true },
      ],
      status: 'published',
      publishedAt: '2026-07-24T12:10:00-04:00',
      effectiveSummary: ['Maple Grove Residence uses the governed group-home baseline with residential authority and compliance controls.'],
    },
  ];
  const intakeConfigurations: IntakeConfigurationState[] = [
    {
      id: 'intake-config-sunrise-trenton',
      tenantId: 'tenant-sunrise',
      facilityId: 'facility-sun-trenton',
      facilityTypeLabel: 'Adult day center',
      intakeTemplate: 'Adult Day with Transportation, Medication, Meals, and Memory Support',
      sourceTemplateId: 'tpl-adult-day-trans-med',
      draftOrigin: 'template-import',
      draftVersion: 4,
      publishedVersion: 3,
      publishedAt: '2026-07-23T07:45:00-04:00',
      importedAt: '2026-07-21T09:15:00-04:00',
      importedBy: 'user-raj-mehta',
      moduleStatus: 'validated',
      requiredSections: [
        { id: 'sun-intake-sec-person', label: 'Person and family contacts', required: true, applicability: 'All adult day enrollments' },
        { id: 'sun-intake-sec-clinical', label: 'Clinical and support screening', required: true, applicability: 'Health profile, fall risk, wandering, ADL support' },
        { id: 'sun-intake-sec-transport', label: 'Transportation and pickup authority', required: true, applicability: 'Programs with organization-operated or overflow transport' },
        { id: 'sun-intake-sec-medication', label: 'Medication and nurse review', required: true, applicability: 'Medication-capable day and memory services' },
        { id: 'sun-intake-sec-meals', label: 'Dietary and meal accommodations', required: true, applicability: 'Meals and hydration workflows' },
      ],
      referralChannels: [
        { id: 'intake-channel-family-portal', name: 'Family portal referral', enabled: true, intakeOwnerRole: 'Intake Coordinator', slaHours: 2 },
        { id: 'intake-channel-hospital-fax', name: 'Hospital / discharge fax', enabled: true, intakeOwnerRole: 'Clinical Intake Reviewer', slaHours: 1 },
        { id: 'intake-channel-payer-roster', name: 'Payer roster import', enabled: true, intakeOwnerRole: 'Authorization Specialist', slaHours: 4 },
        { id: 'intake-channel-walk-in', name: 'Walk-in inquiry', enabled: false, intakeOwnerRole: 'Front Desk Intake', slaHours: 8 },
      ],
      requiredDocuments: [
        { id: 'intake-doc-demographics', name: 'Demographics face sheet', stage: 'referral', required: true, source: 'provider' },
        { id: 'intake-doc-order', name: 'Service order / referral order', stage: 'referral', required: true, source: 'provider' },
        { id: 'intake-doc-diagnostic', name: 'Diagnostic / clinical packet', stage: 'eligibility', required: true, source: 'provider' },
        { id: 'intake-doc-insurance', name: 'Insurance eligibility proof', stage: 'eligibility', required: true, source: 'payer' },
        { id: 'intake-doc-consent', name: 'Admission consent set', stage: 'enrollment', required: true, source: 'family' },
        { id: 'intake-doc-transport', name: 'Transport authority / pickup release', stage: 'enrollment', required: false, source: 'family' },
      ],
      duplicateRules: [
        { id: 'intake-dup-dob-name', label: 'Exact DOB + legal name match', threshold: 'hard-stop', enabled: true },
        { id: 'intake-dup-guardian-phone', label: 'Guardian phone + participant first/last name', threshold: 'review', enabled: true },
        { id: 'intake-dup-payer-member', label: 'Payer member id fragment overlap', threshold: 'review', enabled: true },
      ],
      stagePolicies: [
        { id: 'intake-stage-referral', stage: 'Referral', ownerRole: 'Intake Coordinator', maxAgeHours: 8, autoAdvance: false },
        { id: 'intake-stage-screening', stage: 'Screening', ownerRole: 'Clinical Intake Reviewer', maxAgeHours: 24, autoAdvance: true },
        { id: 'intake-stage-eligibility', stage: 'Eligibility', ownerRole: 'Authorization Specialist', maxAgeHours: 48, autoAdvance: false },
        { id: 'intake-stage-enrollment', stage: 'Enrollment', ownerRole: 'Facility Administrator', maxAgeHours: 24, autoAdvance: false },
      ],
      routingBundles: [
        { id: 'intake-route-missing-docs', trigger: 'Missing required document', roles: ['Intake Coordinator', 'Document Specialist'], escalationHours: 4 },
        { id: 'intake-route-duplicate-hit', trigger: 'Duplicate review candidate', roles: ['Intake Coordinator', 'Compliance Reviewer'], escalationHours: 2 },
        { id: 'intake-route-eligibility-risk', trigger: 'Eligibility decision overdue', roles: ['Authorization Specialist', 'Facility Administrator'], escalationHours: 4 },
      ],
      waitlistPolicy: { prioritizationModel: 'Urgency + payer authorization readiness + facility fit', holdDays: 14, overbookPercentage: 5 },
      enrollmentPolicy: { revalidateBeforeEnrollment: true, requireClinicalApproval: true, requireFinancialClassReview: true },
      decisionAuthorities: [
        { id: 'sun-auth-eligibility', decision: 'Eligibility decision', role: 'Authorization Specialist', independentReview: false },
        { id: 'sun-auth-memory', decision: 'Memory support acceptance', role: 'Nurse Reviewer', independentReview: true },
        { id: 'sun-auth-enrollment', decision: 'Enrollment activation', role: 'Facility Administrator', independentReview: true },
      ],
      simulationChecks: [
        { id: 'sun-sim-missing-docs', name: 'Missing document routing', status: 'ready', detail: 'Family and hospital-source requests create document follow-up tasks.' },
        { id: 'sun-sim-pickup-authority', name: 'Pickup authority validation', status: 'ready', detail: 'Transport handoff authority is generated before first service.' },
        { id: 'sun-sim-medication-depth', name: 'Medication operating depth', status: 'ready', detail: 'Enrollment path enables full administration rather than profile-only.' },
      ],
      validationFindings: [
        { code: 'channel-required', label: 'At least one referral channel must remain enabled.', severity: 'urgent', resolved: true },
        { code: 'document-gate', label: 'Referral stage must require source evidence before eligibility review.', severity: 'urgent', resolved: true },
        { code: 'duplicate-hard-stop', label: 'At least one duplicate rule must hard-stop unsafe merges.', severity: 'important', resolved: true },
        { code: 'enrollment-owner', label: 'Enrollment stage must have an explicit accountable owner.', severity: 'important', resolved: true },
      ],
      effectiveSummary: [
        '3 referral channels are active for Sunrise Trenton Adult Day Center.',
        '5 required documents govern referral, eligibility, and enrollment movement.',
        '3 duplicate rules are active with 1 hard-stop control.',
        '3 routing bundles govern intake queue escalation and ownership.',
        'Waitlist policy uses urgency + payer authorization readiness + facility fit with 14 day hold windows.',
        'Enrollment revalidation is required before final conversion.',
      ],
    },
    {
      id: 'intake-config-brightpath-north',
      tenantId: 'tenant-brightpath',
      facilityId: 'facility-bp-north',
      facilityTypeLabel: 'ABA clinic',
      intakeTemplate: 'Multi-location ABA Provider',
      sourceTemplateId: 'tpl-aba-multi',
      draftOrigin: 'template-import',
      draftVersion: 2,
      importedAt: '2026-07-20T13:20:00-04:00',
      importedBy: 'user-sarah-nguyen',
      moduleStatus: 'draft',
      requiredSections: [
        { id: 'bp-intake-sec-person', label: 'Person and guardian identity', required: true, applicability: 'All ABA referrals' },
        { id: 'bp-intake-sec-service', label: 'Requested service and program', required: true, applicability: 'Clinic ABA, assessment, parent training' },
        { id: 'bp-intake-sec-clinical', label: 'Clinical / diagnostic screening', required: true, applicability: 'Autism diagnostic packet and support profile' },
        { id: 'bp-intake-sec-payer', label: 'Payer and authorization baseline', required: true, applicability: 'Commercial and Medicaid ABA workflows' },
        { id: 'bp-intake-sec-family', label: 'Family training and consent', required: true, applicability: 'Parent training and signature path' },
      ],
      referralChannels: [
        { id: 'bp-intake-channel-family', name: 'Family self-referral', enabled: true, intakeOwnerRole: 'ABA Intake Coordinator', slaHours: 4 },
        { id: 'bp-intake-channel-school', name: 'School BCBA referral', enabled: true, intakeOwnerRole: 'Clinical Intake Reviewer', slaHours: 8 },
        { id: 'bp-intake-channel-hospital', name: 'Hospital referral', enabled: false, intakeOwnerRole: 'Clinical Director', slaHours: 2 },
      ],
      requiredDocuments: [
        { id: 'bp-intake-doc-diagnostic', name: 'Autism diagnostic evaluation', stage: 'eligibility', required: true, source: 'provider' },
        { id: 'bp-intake-doc-insurance', name: 'Payer authorization baseline', stage: 'eligibility', required: true, source: 'payer' },
        { id: 'bp-intake-doc-consent', name: 'Guardian consent packet', stage: 'enrollment', required: true, source: 'family' },
        { id: 'bp-intake-doc-school', name: 'School coordination release', stage: 'referral', required: false, source: 'family' },
      ],
      duplicateRules: [
        { id: 'bp-intake-dup-dob-name', label: 'DOB + legal name', threshold: 'hard-stop', enabled: true },
        { id: 'bp-intake-dup-guardian', label: 'Guardian + address match', threshold: 'review', enabled: false },
      ],
      stagePolicies: [
        { id: 'bp-intake-stage-referral', stage: 'Referral', ownerRole: 'ABA Intake Coordinator', maxAgeHours: 12, autoAdvance: false },
        { id: 'bp-intake-stage-eligibility', stage: 'Eligibility', ownerRole: 'Clinical Director', maxAgeHours: 72, autoAdvance: false },
        { id: 'bp-intake-stage-enrollment', stage: 'Enrollment', ownerRole: '', maxAgeHours: 24, autoAdvance: false },
      ],
      routingBundles: [
        { id: 'bp-intake-route-diagnostic', trigger: 'Diagnostic packet missing', roles: ['ABA Intake Coordinator', 'Family Liaison'], escalationHours: 8 },
        { id: 'bp-intake-route-duplicate', trigger: 'Duplicate review', roles: ['Clinical Director'], escalationHours: 6 },
      ],
      waitlistPolicy: { prioritizationModel: 'Clinical urgency + staffing availability', holdDays: 10, overbookPercentage: 0 },
      enrollmentPolicy: { revalidateBeforeEnrollment: true, requireClinicalApproval: true, requireFinancialClassReview: false },
      decisionAuthorities: [
        { id: 'bp-auth-eligibility', decision: 'Clinical intake review', role: 'Clinical Director', independentReview: false },
        { id: 'bp-auth-assessment', decision: 'Assessment scheduling', role: 'ABA Intake Coordinator', independentReview: false },
        { id: 'bp-auth-enrollment', decision: 'Enrollment activation', role: 'Clinical Director', independentReview: true },
      ],
      simulationChecks: [
        { id: 'bp-sim-diagnostic', name: 'Diagnostic packet enforcement', status: 'warning', detail: 'Referral stage is still too loose when school-only referrals arrive.' },
        { id: 'bp-sim-duplicate', name: 'Duplicate and sibling conflict review', status: 'ready', detail: 'Hard-stop and review thresholds are active.' },
        { id: 'bp-sim-authorizations', name: 'Authorization readiness', status: 'ready', detail: 'Enrollment preview generates authorization follow-up tasks before first billable session.' },
      ],
      validationFindings: [
        { code: 'channel-required', label: 'At least one referral channel must remain enabled.', severity: 'urgent', resolved: true },
        { code: 'document-gate', label: 'Referral stage must require source evidence before eligibility review.', severity: 'urgent', resolved: false },
        { code: 'duplicate-hard-stop', label: 'At least one duplicate rule must hard-stop unsafe merges.', severity: 'important', resolved: true },
        { code: 'enrollment-owner', label: 'Enrollment stage must have an explicit accountable owner.', severity: 'important', resolved: false },
      ],
      effectiveSummary: [
        '2 referral channels are active for BrightPath North Brunswick Clinic.',
        'Eligibility evidence is in place, but referral source documentation is still looser than policy requires.',
        'Duplicate hard-stop remains active on DOB + legal name matches.',
        'Enrollment owner is blank, so the module stays in draft governance state.',
      ],
    },
    {
      id: 'intake-config-brightpath-home',
      tenantId: 'tenant-brightpath',
      facilityId: 'facility-bp-home',
      facilityTypeLabel: 'Home/community service-area facility',
      intakeTemplate: 'ABA Home, School, and Community Intake',
      sourceTemplateId: 'tpl-aba-multi',
      draftOrigin: 'template-import',
      draftVersion: 2,
      publishedVersion: 1,
      publishedAt: '2026-07-22T16:00:00-04:00',
      importedAt: '2026-07-19T10:40:00-04:00',
      importedBy: 'user-sarah-nguyen',
      moduleStatus: 'validated',
      requiredSections: [
        { id: 'bp-home-sec-service-area', label: 'Service area and geography', required: true, applicability: 'Home/community matching and travel' },
        { id: 'bp-home-sec-school', label: 'School/community setting details', required: true, applicability: 'School ABA and community ABA' },
        { id: 'bp-home-sec-caregiver', label: 'Caregiver schedule and home access', required: true, applicability: 'In-home service start readiness' },
        { id: 'bp-home-sec-evv', label: 'EVV and community verification', required: true, applicability: 'Low-connectivity mobile service delivery' },
      ],
      referralChannels: [
        { id: 'bp-home-channel-family', name: 'Family self-referral', enabled: true, intakeOwnerRole: 'Home Intake Coordinator', slaHours: 4 },
        { id: 'bp-home-channel-school', name: 'School district referral', enabled: true, intakeOwnerRole: 'Community Intake Reviewer', slaHours: 8 },
      ],
      requiredDocuments: [
        { id: 'bp-home-doc-diagnostic', name: 'Diagnostic evaluation', stage: 'eligibility', required: true, source: 'provider' },
        { id: 'bp-home-doc-address', name: 'Primary service location verification', stage: 'referral', required: true, source: 'family' },
        { id: 'bp-home-doc-school', name: 'School release / coordination consent', stage: 'referral', required: true, source: 'family' },
        { id: 'bp-home-doc-auth', name: 'Authorization baseline', stage: 'eligibility', required: true, source: 'payer' },
      ],
      duplicateRules: [
        { id: 'bp-home-dup-dob-name', label: 'DOB + legal name match', threshold: 'hard-stop', enabled: true },
        { id: 'bp-home-dup-address', label: 'Shared address + guardian + DOB month/year', threshold: 'review', enabled: true },
      ],
      stagePolicies: [
        { id: 'bp-home-stage-referral', stage: 'Referral', ownerRole: 'Home Intake Coordinator', maxAgeHours: 12, autoAdvance: false },
        { id: 'bp-home-stage-screening', stage: 'Screening', ownerRole: 'Community Intake Reviewer', maxAgeHours: 24, autoAdvance: false },
        { id: 'bp-home-stage-enrollment', stage: 'Enrollment', ownerRole: 'Clinical Director', maxAgeHours: 24, autoAdvance: false },
      ],
      routingBundles: [
        { id: 'bp-home-route-travel', trigger: 'Out-of-area or travel concern', roles: ['Community Intake Reviewer', 'Scheduler'], escalationHours: 8 },
        { id: 'bp-home-route-evv', trigger: 'EVV exception or community-setting constraint', roles: ['Operations Lead'], escalationHours: 6 },
      ],
      waitlistPolicy: { prioritizationModel: 'Clinical urgency + geography + caregiver continuity', holdDays: 7, overbookPercentage: 0 },
      enrollmentPolicy: { revalidateBeforeEnrollment: true, requireClinicalApproval: true, requireFinancialClassReview: false },
      decisionAuthorities: [
        { id: 'bp-home-auth-eligibility', decision: 'Home/community eligibility', role: 'Clinical Director', independentReview: false },
        { id: 'bp-home-auth-enrollment', decision: 'Community service activation', role: 'Operations Lead', independentReview: true },
      ],
      simulationChecks: [
        { id: 'bp-home-sim-geography', name: 'Geographic service area validation', status: 'ready', detail: 'Out-of-area addresses route for manual review.' },
        { id: 'bp-home-sim-evv', name: 'EVV/mobile coverage simulation', status: 'ready', detail: 'First service requirements include community EVV and offline note handling.' },
      ],
      validationFindings: [
        { code: 'channel-required', label: 'At least one referral channel must remain enabled.', severity: 'urgent', resolved: true },
        { code: 'document-gate', label: 'Referral stage must require source evidence before eligibility review.', severity: 'urgent', resolved: true },
        { code: 'duplicate-hard-stop', label: 'At least one duplicate rule must hard-stop unsafe merges.', severity: 'important', resolved: true },
        { code: 'enrollment-owner', label: 'Enrollment stage must have an explicit accountable owner.', severity: 'important', resolved: true },
      ],
      effectiveSummary: [
        'Home/community intake requires geography, school/community context, and EVV readiness.',
        'Service location verification and school releases are required before eligibility review.',
        'Community activation creates first-visit travel and EVV readiness tasks automatically.',
      ],
    },
    {
      id: 'intake-config-sunrise-home',
      tenantId: 'tenant-sunrise',
      facilityId: 'facility-sun-home',
      facilityTypeLabel: 'Home/community service-area facility',
      intakeTemplate: 'Home Care, Personal Care, and Dementia Home Support Intake',
      sourceTemplateId: 'tpl-home-evv',
      draftOrigin: 'template-import',
      draftVersion: 3,
      publishedVersion: 2,
      publishedAt: '2026-07-23T06:30:00-04:00',
      importedAt: '2026-07-20T11:30:00-04:00',
      importedBy: 'user-raj-mehta',
      moduleStatus: 'validated',
      requiredSections: [
        { id: 'sun-home-sec-visit', label: 'Visit pattern and consumer-directed settings', required: true, applicability: 'Home care and respite scheduling' },
        { id: 'sun-home-sec-adl', label: 'ADL/IADL and caregiver matching profile', required: true, applicability: 'Care task checklist and staff matching' },
        { id: 'sun-home-sec-travel', label: 'Mileage, geography, and travel rules', required: true, applicability: 'Home/community routing and reimbursement' },
        { id: 'sun-home-sec-dementia', label: 'Dementia home support and family coordination', required: false, applicability: 'Memory-support clients only' },
      ],
      referralChannels: [
        { id: 'sun-home-channel-hospital', name: 'Hospital discharge referral', enabled: true, intakeOwnerRole: 'Home Care Intake Coordinator', slaHours: 2 },
        { id: 'sun-home-channel-family', name: 'Family / guardian inquiry', enabled: true, intakeOwnerRole: 'Home Care Intake Coordinator', slaHours: 6 },
        { id: 'sun-home-channel-payer', name: 'Payer authorization referral', enabled: true, intakeOwnerRole: 'Authorization Specialist', slaHours: 4 },
      ],
      requiredDocuments: [
        { id: 'sun-home-doc-order', name: 'Home care order / assessment', stage: 'referral', required: true, source: 'provider' },
        { id: 'sun-home-doc-address', name: 'Home service location and access instructions', stage: 'referral', required: true, source: 'family' },
        { id: 'sun-home-doc-payer', name: 'Authorization / payer readiness', stage: 'eligibility', required: true, source: 'payer' },
        { id: 'sun-home-doc-respite', name: 'Respite / consumer-directed worker approval', stage: 'enrollment', required: false, source: 'family' },
      ],
      duplicateRules: [
        { id: 'sun-home-dup-dob-name', label: 'DOB + legal name', threshold: 'hard-stop', enabled: true },
        { id: 'sun-home-dup-address', label: 'Household address + guarantor overlap', threshold: 'review', enabled: true },
      ],
      stagePolicies: [
        { id: 'sun-home-stage-referral', stage: 'Referral', ownerRole: 'Home Care Intake Coordinator', maxAgeHours: 12, autoAdvance: false },
        { id: 'sun-home-stage-eligibility', stage: 'Eligibility', ownerRole: 'Authorization Specialist', maxAgeHours: 48, autoAdvance: false },
        { id: 'sun-home-stage-enrollment', stage: 'Enrollment', ownerRole: 'Home Care Administrator', maxAgeHours: 24, autoAdvance: false },
      ],
      routingBundles: [
        { id: 'sun-home-route-visit', trigger: 'Missed home safety/access information', roles: ['Home Care Intake Coordinator', 'Scheduler'], escalationHours: 4 },
        { id: 'sun-home-route-dementia', trigger: 'Dementia support need detected', roles: ['Nurse Reviewer', 'Family Liaison'], escalationHours: 6 },
      ],
      waitlistPolicy: { prioritizationModel: 'Safety urgency + discharge date + caregiver availability', holdDays: 5, overbookPercentage: 0 },
      enrollmentPolicy: { revalidateBeforeEnrollment: true, requireClinicalApproval: true, requireFinancialClassReview: true },
      decisionAuthorities: [
        { id: 'sun-home-auth-eligibility', decision: 'Home care eligibility', role: 'Authorization Specialist', independentReview: false },
        { id: 'sun-home-auth-enrollment', decision: 'Visit activation', role: 'Home Care Administrator', independentReview: true },
      ],
      simulationChecks: [
        { id: 'sun-home-sim-caregiver', name: 'Caregiver matching preview', status: 'ready', detail: 'Availability, geography, language, and credential constraints are checked.' },
        { id: 'sun-home-sim-travel', name: 'Travel and mileage rule validation', status: 'ready', detail: 'First-visit travel and cost allocation are generated before activation.' },
      ],
      validationFindings: [
        { code: 'channel-required', label: 'At least one referral channel must remain enabled.', severity: 'urgent', resolved: true },
        { code: 'document-gate', label: 'Referral stage must require source evidence before eligibility review.', severity: 'urgent', resolved: true },
        { code: 'duplicate-hard-stop', label: 'At least one duplicate rule must hard-stop unsafe merges.', severity: 'important', resolved: true },
        { code: 'enrollment-owner', label: 'Enrollment stage must have an explicit accountable owner.', severity: 'important', resolved: true },
      ],
      effectiveSummary: [
        'Home care intake activates caregiver matching, travel, and safety-access sections.',
        'Hospital discharge and payer referrals route with tighter SLA and authorization readiness.',
        'Visit activation requires revalidation, clinical approval, and financial class review.',
      ],
    },
    {
      id: 'intake-config-sunrise-depot',
      tenantId: 'tenant-sunrise',
      facilityId: 'facility-sun-depot',
      facilityTypeLabel: 'Transportation depot/shared fleet',
      intakeTemplate: 'Transportation-Only Rider Intake and Handoff Profile',
      draftOrigin: 'blank',
      draftVersion: 2,
      publishedVersion: 1,
      publishedAt: '2026-07-18T15:10:00-04:00',
      importedAt: '2026-07-18T09:20:00-04:00',
      importedBy: 'user-maria-lopez',
      moduleStatus: 'validated',
      requiredSections: [
        { id: 'sun-depot-sec-rider', label: 'Rider transportation profile', required: true, applicability: 'Pickup windows, mobility, escort, ride-time constraints' },
        { id: 'sun-depot-sec-handoff', label: 'Pickup/drop-off authority', required: true, applicability: 'Authorized receiver, PIN/signature, failed handoff flow' },
        { id: 'sun-depot-sec-vehicle', label: 'Vehicle and accessibility requirements', required: true, applicability: 'Wheelchair, oxygen, service animal, aide requirement' },
      ],
      referralChannels: [
        { id: 'sun-depot-channel-program', name: 'Internal program transport request', enabled: true, intakeOwnerRole: 'Dispatch Intake', slaHours: 1 },
        { id: 'sun-depot-channel-family', name: 'Family route change request', enabled: true, intakeOwnerRole: 'Dispatch Intake', slaHours: 2 },
      ],
      requiredDocuments: [
        { id: 'sun-depot-doc-consent', name: 'Transport consent and handoff authority', stage: 'referral', required: true, source: 'family' },
        { id: 'sun-depot-doc-mobility', name: 'Mobility / medical precaution profile', stage: 'eligibility', required: true, source: 'provider' },
      ],
      duplicateRules: [
        { id: 'sun-depot-dup-rider', label: 'Existing rider + route profile overlap', threshold: 'review', enabled: true },
      ],
      stagePolicies: [
        { id: 'sun-depot-stage-referral', stage: 'Referral', ownerRole: 'Dispatch Intake', maxAgeHours: 4, autoAdvance: true },
        { id: 'sun-depot-stage-enrollment', stage: 'Enrollment', ownerRole: 'Transportation Supervisor', maxAgeHours: 8, autoAdvance: false },
      ],
      routingBundles: [
        { id: 'sun-depot-route-wheelchair', trigger: 'Wheelchair or aide requirement', roles: ['Dispatch Intake', 'Transportation Supervisor'], escalationHours: 2 },
        { id: 'sun-depot-route-handoff', trigger: 'Pickup authority mismatch', roles: ['Transportation Supervisor', 'Facility Administrator'], escalationHours: 1 },
      ],
      waitlistPolicy: { prioritizationModel: 'Medical necessity + route feasibility + arrival commitment', holdDays: 3, overbookPercentage: 0 },
      enrollmentPolicy: { revalidateBeforeEnrollment: true, requireClinicalApproval: false, requireFinancialClassReview: false },
      decisionAuthorities: [
        { id: 'sun-depot-auth-routing', decision: 'Rider transport activation', role: 'Transportation Supervisor', independentReview: false },
      ],
      simulationChecks: [
        { id: 'sun-depot-sim-capacity', name: 'Vehicle/capacity simulation', status: 'ready', detail: 'Accessibility and aide constraints are checked before route assignment.' },
        { id: 'sun-depot-sim-handoff', name: 'Handoff authority simulation', status: 'ready', detail: 'Failed handoff escalation path is generated before the first trip.' },
      ],
      validationFindings: [
        { code: 'channel-required', label: 'At least one referral channel must remain enabled.', severity: 'urgent', resolved: true },
        { code: 'document-gate', label: 'Referral stage must require source evidence before eligibility review.', severity: 'urgent', resolved: true },
        { code: 'duplicate-hard-stop', label: 'At least one duplicate rule must hard-stop unsafe merges.', severity: 'important', resolved: true },
        { code: 'enrollment-owner', label: 'Enrollment stage must have an explicit accountable owner.', severity: 'important', resolved: true },
      ],
      effectiveSummary: [
        'Transportation-only intake emphasizes rider profile, vehicle fit, and handoff authority.',
        'Route enrollment uses dispatch intake and transportation supervisor ownership rather than clinical intake.',
      ],
    },
    {
      id: 'intake-config-horizon-maple',
      tenantId: 'tenant-horizon',
      facilityId: 'facility-hor-maple',
      facilityTypeLabel: 'Group home / residential',
      intakeTemplate: 'IDD Residential and Community Intake',
      sourceTemplateId: 'tpl-idd-residential',
      draftOrigin: 'template-import',
      draftVersion: 2,
      publishedVersion: 1,
      publishedAt: '2026-07-22T14:15:00-04:00',
      importedAt: '2026-07-19T08:10:00-04:00',
      importedBy: 'user-james-carter',
      moduleStatus: 'validated',
      requiredSections: [
        { id: 'hor-res-sec-person', label: 'Person-centered outcomes and support needs', required: true, applicability: 'IDD and residential placements' },
        { id: 'hor-res-sec-residential', label: 'Residential operations and household fit', required: true, applicability: 'Shift, room/bed, appointments, personal funds' },
        { id: 'hor-res-sec-guardian', label: 'Guardian and legal authority', required: true, applicability: 'Guardian approvals, visitation, consents' },
        { id: 'hor-res-sec-community', label: 'Community participation and transport profile', required: true, applicability: 'Day/community supports and outings' },
      ],
      referralChannels: [
        { id: 'hor-res-channel-coordinator', name: 'Service coordinator referral', enabled: true, intakeOwnerRole: 'IDD Intake Coordinator', slaHours: 8 },
        { id: 'hor-res-channel-state', name: 'State / waiver placement referral', enabled: true, intakeOwnerRole: 'IDD Program Director', slaHours: 12 },
      ],
      requiredDocuments: [
        { id: 'hor-res-doc-plan', name: 'ISP / person-centered plan', stage: 'eligibility', required: true, source: 'provider' },
        { id: 'hor-res-doc-guardian', name: 'Guardianship / legal authority documents', stage: 'referral', required: true, source: 'family' },
        { id: 'hor-res-doc-funds', name: 'Personal funds and representative payee setup', stage: 'enrollment', required: false, source: 'internal' },
      ],
      duplicateRules: [
        { id: 'hor-res-dup-identity', label: 'State program identity overlap', threshold: 'hard-stop', enabled: true },
        { id: 'hor-res-dup-guardian', label: 'Guardian + DOB overlap', threshold: 'review', enabled: true },
      ],
      stagePolicies: [
        { id: 'hor-res-stage-referral', stage: 'Referral', ownerRole: 'IDD Intake Coordinator', maxAgeHours: 24, autoAdvance: false },
        { id: 'hor-res-stage-eligibility', stage: 'Eligibility', ownerRole: 'IDD Program Director', maxAgeHours: 72, autoAdvance: false },
        { id: 'hor-res-stage-enrollment', stage: 'Enrollment', ownerRole: 'Residential Administrator', maxAgeHours: 48, autoAdvance: false },
      ],
      routingBundles: [
        { id: 'hor-res-route-guardian', trigger: 'Guardian document gap', roles: ['IDD Intake Coordinator', 'Compliance Reviewer'], escalationHours: 8 },
        { id: 'hor-res-route-household', trigger: 'Household compatibility concern', roles: ['Residential Administrator', 'IDD Program Director'], escalationHours: 12 },
      ],
      waitlistPolicy: { prioritizationModel: 'Risk, waiver urgency, and household compatibility', holdDays: 21, overbookPercentage: 0 },
      enrollmentPolicy: { revalidateBeforeEnrollment: true, requireClinicalApproval: true, requireFinancialClassReview: false },
      decisionAuthorities: [
        { id: 'hor-res-auth-eligibility', decision: 'Residential eligibility', role: 'IDD Program Director', independentReview: false },
        { id: 'hor-res-auth-placement', decision: 'Placement activation', role: 'Residential Administrator', independentReview: true },
      ],
      simulationChecks: [
        { id: 'hor-res-sim-household', name: 'Household fit simulation', status: 'ready', detail: 'Room/bed, staffing competency, and medication depth checks run before placement.' },
        { id: 'hor-res-sim-funds', name: 'Personal funds governance', status: 'ready', detail: 'Personal-funds setup and SoD tasks are generated for new placements.' },
      ],
      validationFindings: [
        { code: 'channel-required', label: 'At least one referral channel must remain enabled.', severity: 'urgent', resolved: true },
        { code: 'document-gate', label: 'Referral stage must require source evidence before eligibility review.', severity: 'urgent', resolved: true },
        { code: 'duplicate-hard-stop', label: 'At least one duplicate rule must hard-stop unsafe merges.', severity: 'important', resolved: true },
        { code: 'enrollment-owner', label: 'Enrollment stage must have an explicit accountable owner.', severity: 'important', resolved: true },
      ],
      effectiveSummary: [
        'Residential intake requires person-centered outcome, household fit, guardian authority, and community participation sections.',
        'Placement activation creates residential operations, funds, and transport follow-up tasks before the first shift.',
      ],
    },
  ];
  const drafts = [
    { id: 'draft-aba-emily-note', tenantId: 'tenant-brightpath', entityType: 'service-note', entityId: 'person-bp-client-0001', ownerUserId: 'user-sarah-nguyen', sourceType: 'ai-generated' as const, title: 'Emily Carter ABA session note', saveState: 'Saved as draft' as const, missingItems: ['Guardian signature', 'BCBA review'], syncStatus: 'synced' as const, updatedAt: '2026-07-23T10:42:00-04:00', provenance: ['Target data', 'Voice dictation', 'AI note draft'] },
    { id: 'draft-sun-med-refusal', tenantId: 'tenant-sunrise', entityType: 'incident', entityId: 'person-sun-0001', ownerUserId: 'user-maria-lopez', sourceType: 'voice-command' as const, title: 'John Smith medication refusal incident', saveState: 'Waiting to sync' as const, missingItems: ['Medical follow-up confirmation', 'Family notification review'], syncStatus: 'pending' as const, updatedAt: '2026-07-23T10:08:00-04:00', provenance: ['Voice quick report', 'Medication pass exception'] },
    { id: 'draft-hor-community-note', tenantId: 'tenant-horizon', entityType: 'service-note', entityId: 'person-hor-0001', ownerUserId: 'user-james-carter', sourceType: 'manual' as const, title: 'Daniel Foster community activity note', saveState: 'Conflict requires review' as const, missingItems: ['Conflict resolution'], syncStatus: 'conflict' as const, updatedAt: '2026-07-23T07:54:00-04:00', provenance: ['Offline DSP note', 'Coordinator edit'] },
  ];
  const scenarios = [
    scenario('scenario-aba-intake', 'tenant-brightpath', 'ABA intake to first session', 'ABA Clinical', ['Referral duplicate check', 'Assessment scheduled', 'Treatment plan draft', 'Authorization entered', 'First session note AI review', 'Claim readiness update'], ['Authorization units must cover scheduled service', 'AI note remains draft until reviewed'], ['RBT cannot submit outside assigned clients', 'Claim release requires signed note'], 'M-Full'),
    scenario('scenario-adult-day', 'tenant-sunrise', 'Adult day daily journey', 'Daily Operations', ['Route boarded', 'Participant checked in', 'Medication refusal captured', 'Meal/activity recorded', 'Family update reviewed', 'Pickup PIN verified'], ['Medication refusal requires incident follow-up', 'Expired pickup authority blocks handoff'], ['Driver sees transport minimum necessary only', 'Nurse review required before family update'], 'M-Full'),
    scenario('scenario-idd-shift', 'tenant-horizon', 'IDD residential shift', 'Residential Operations', ['Handoff reviewed', 'Goal progress offline', 'Personal funds receipt drafted', 'Sync conflict resolved', 'Next staff acknowledgment'], ['Transaction creator cannot reconcile own purchase', 'Offline sync rejects revoked role'], ['Restricted allegation content hidden without case grant'], 'M-Full'),
    scenario('scenario-transport', 'tenant-sunrise', 'Transportation disruption', 'Transportation Dispatch', ['Driver gap detected', 'Eligible replacement ranked', 'Replacement assigned', 'Family ETA update queued', 'No-show recorded', 'Handoff completed'], ['Vehicle inspection and credential checks run before assignment'], ['Assigned route scope only for driver'], 'M-Full'),
    scenario('scenario-billing', 'tenant-brightpath', 'Authorization and claim readiness', 'Billing', ['Authorization risk reviewed', 'Renewal workflow started', 'Claim blockers resolved', 'Batch queued', 'Denial simulated', 'AI appeal draft reviewed'], ['No negative units', 'Denied claim needs evidence chain'], ['Biller sees evidence, not unrestricted clinical narrative'], 'M-ViewApprove'),
    scenario('scenario-template', 'tenant-sunrise', 'Template-first setup and publish', 'Configuration', ['Questionnaire answered', 'Capability packs selected', 'Role/device preview', 'Validation simulation', 'Attestation', 'Publish'], ['Incompatible packs blocked', 'Customer attestation required'], ['Publish requires reauthentication and configuration permission'], 'D-Preferred'),
  ];
  const auditEvents = [
    { id: 'audit-001', tenantId: 'tenant-sunrise', actorUserId: 'user-maria-lopez', action: 'assign-driver', recordType: 'route', recordId: 'work-sun-route-driver', authority: 'Transportation Dispatcher', result: 'allowed' as const, at: '2026-07-23T08:12:00-04:00', reason: 'Route B missing driver' },
    { id: 'audit-002', tenantId: 'tenant-horizon', actorUserId: 'user-james-carter', action: 'close-incident', recordType: 'incident', recordId: 'incident-0005', authority: 'Incident Triage', result: 'denied' as const, at: '2026-07-23T08:20:00-04:00', reason: 'Independent closer required for serious incident' },
    { id: 'audit-003', tenantId: 'tenant-brightpath', actorUserId: 'user-sarah-nguyen', action: 'create-ai-draft', recordType: 'service-note', recordId: 'draft-aba-emily-note', authority: 'RBT assigned client', result: 'drafted' as const, at: '2026-07-23T10:42:00-04:00', reason: 'Voice/AI created draft pending review' },
  ];
  const workflowRuns = [
    workflowRun('run-aba-session', 'tenant-brightpath', 'facility-bp-north', 'scenario-aba-intake', 'ABA intake to first billable session', 'Emily Carter', 'Sarah Nguyen / Dr. Maya Patel', 'ABA Clinical', 'ready-for-review', [
      ['Referral duplicate check', 'Intake Coordinator', 'done', 'Open duplicate review'],
      ['Assessment scheduled and completed', 'Dr. Maya Patel', 'done', 'Open assessment'],
      ['Treatment plan goals drafted', 'Dr. Maya Patel', 'done', 'Review goals'],
      ['Authorization entered', 'Angela Reed', 'done', 'Open authorization ledger'],
      ['RBT session data captured', 'Sarah Nguyen', 'current', 'Open session data'],
      ['AI note review and signature', 'BCBA Reviewer', 'blocked', 'Review AI draft'],
    ], ['AI session note draft', 'Authorization ledger', 'Claim readiness hold'], ['Authorization units must cover 97153', 'Note signature required before claim readiness'], ['RBT assigned-client scope only', 'AI content remains draft until human review'], 'Offline RBT note saves local-only and syncs with conflict comparison.', 'Voice dictation creates draft note and review panel.'),
    workflowRun('run-adult-day-journey', 'tenant-sunrise', 'facility-sun-trenton', 'scenario-adult-day', 'Adult day daily journey with medication exception', 'John Smith', 'Maria Lopez / Nurse Karen Douglas', 'Daily Operations', 'blocked', [
      ['Route boarded', 'Luis Ramirez', 'done', 'Open route stop'],
      ['Participant checked in', 'Daily Operations', 'done', 'Record attendance'],
      ['Medication refusal captured', 'Nurse Karen Douglas', 'current', 'Review refusal'],
      ['Incident draft completed', 'Maria Lopez', 'blocked', 'Complete missing medical follow-up'],
      ['Family update privacy reviewed', 'Nurse Karen Douglas', 'pending', 'Preview family update'],
      ['Pickup PIN verified', 'Front desk', 'pending', 'Open checkout'],
    ], ['Medication incident draft', 'Family update draft', 'Route audit'], ['Medical follow-up required', 'Family update blocked until nurse review'], ['Driver sees transport requirements only', 'Medication review requires nurse role'], 'Offline attendance can save locally; medication finalization waits for sync.', 'Voice quick report stores transcript and missing-field summary.'),
    workflowRun('run-idd-shift', 'tenant-horizon', 'facility-hor-riverbend', 'scenario-idd-shift', 'IDD residential shift and personal funds', 'Daniel Foster', 'James Carter / Tanya Brooks', 'Residential Operations', 'blocked', [
      ['Handoff acknowledged', 'DSP', 'done', 'Open handoff'],
      ['Community goal progress recorded', 'DSP', 'current', 'Open goal note'],
      ['Personal funds receipt drafted', 'DSP', 'done', 'Open receipt'],
      ['Sync conflict detected', 'Coordinator', 'blocked', 'Compare conflict'],
      ['Independent reconciliation', 'House Manager', 'pending', 'Assign reconciler'],
    ], ['Offline goal note', 'Personal funds draft', 'Conflict packet'], ['Conflict must be resolved before submit', 'Creator cannot reconcile own purchase'], ['Restricted allegations require case grant', 'Personal funds SoD enforced'], 'DSP device stores assignment-scoped cache with expiry.', 'Voice is read-only for handoff while driving/moving.'),
    workflowRun('run-transport-disruption', 'tenant-sunrise', 'facility-sun-depot', 'scenario-transport', 'Transportation disruption and family ETA', 'Route B riders', 'Maria Lopez / Luis Ramirez', 'Transportation Dispatch', 'in-progress', [
      ['Missing driver detected', 'System', 'done', 'Open exception'],
      ['Replacement candidates ranked', 'Dispatcher', 'current', 'View eligible replacements'],
      ['Vehicle conflict checked', 'Dispatcher', 'pending', 'Open fleet'],
      ['Family ETA queued', 'Notification worker', 'pending', 'Preview reminder'],
      ['Driver no-show/delay recorded', 'Driver', 'pending', 'Open mobile route'],
    ], ['Candidate ranking', 'Family reminder', 'Route audit'], ['Credential and vehicle checks required', 'No-show reason required'], ['Driver route scope only', 'Family push text minimum necessary'], 'Driver actions queue locally and sync route events in order.', 'Voice read-aloud supported; unsafe editing blocked while driving.'),
    workflowRun('run-billing-denial', 'tenant-brightpath', 'facility-bp-newark', 'scenario-billing', 'Authorization and claim denial appeal', 'Jason Morris', 'Angela Reed', 'Billing', 'in-progress', [
      ['Authorization risk reviewed', 'Authorization Specialist', 'done', 'Open authorization'],
      ['Future sessions affected', 'Scheduler', 'done', 'Review schedule'],
      ['Claim blockers resolved', 'Biller', 'current', 'Resolve blockers'],
      ['Claim batch queued', 'Biller', 'pending', 'Build batch'],
      ['Denial simulated', 'Payer adapter', 'pending', 'Open denial'],
      ['AI appeal draft reviewed', 'Biller', 'pending', 'Review appeal draft'],
    ], ['Claim evidence chain', 'AI appeal draft', 'Audit packet'], ['Note/EVV/credential blockers must clear', 'Appeal cannot submit autonomously'], ['Biller sees evidence not unrestricted clinical narrative', 'Submit requires billing permission'], 'Claim batch is asynchronous and retryable.', 'AI appeal remains draft with source facts.'),
    workflowRun('run-family-partner', 'tenant-sunrise', 'facility-sun-trenton', 'scenario-adult-day', 'Family and pharmacy partner coordination', 'John Smith', 'Priya Smith / David Chen', 'Family & Partner', 'in-progress', [
      ['Family receives privacy-safe update', 'Nurse Karen Douglas', 'done', 'Open preview'],
      ['Pharmacy refill request drafted', 'Medication Reviewer', 'current', 'Review refill'],
      ['Partner accepts request', 'David Chen', 'pending', 'Partner accept'],
      ['Delivery reconciled', 'Center staff', 'pending', 'Reconcile delivery'],
      ['Discrepancy message linked', 'Partner Coordinator', 'pending', 'Open secure thread'],
    ], ['Secure family message', 'Pharmacy request', 'Delivery discrepancy'], ['Recipient authority required', 'Attachment scan must be available'], ['Partner sees assigned transaction only', 'Family authority differs by dependent'], 'Uploads queue during Backblaze outage.', 'AI may draft family message but nurse reviews before send.'),
    workflowRun('run-template-publish', 'tenant-sunrise', 'facility-sun-trenton', 'scenario-template', 'Template-first configuration publish', 'Sunrise Trenton Adult Day Center', 'Raj Mehta', 'Configuration', 'ready-for-review', [
      ['Questionnaire answered', 'Configuration Admin', 'done', 'Open questionnaire'],
      ['Capability packs selected', 'Configuration Admin', 'done', 'Review packs'],
      ['Role/device preview', 'Configuration Admin', 'current', 'Preview role/device'],
      ['Validation simulation', 'Configuration Admin', 'pending', 'Run validation'],
      ['Customer attestation', 'Authorized Admin', 'pending', 'Capture attestation'],
      ['Publish snapshot', 'Authorized Admin', 'pending', 'Publish'],
    ], ['Effective config snapshot', 'Validation report', 'Audit attestation'], ['Incompatible packs blocked', 'Attestation required before publish'], ['Publish requires reauthentication', 'Preview grants no access'], 'Configuration draft is preserved across route switch.', 'AI suggestions are advisory and customer-owned.'),
  ];
  const storageItems = [
    storage('doc-emily-auth', 'tenant-brightpath', 'participant', 'Emily Carter', 'Authorization letter', 'emily-auth-2026.pdf', 'confidential', 'available', 2, 'Clinical billing references immutable version.'),
    storage('doc-sofia-diagnostic', 'tenant-brightpath', 'participant', 'Sofia Alvarez', 'Diagnostic report', 'diagnostic-report.pdf', 'confidential', 'scanning', 1, 'Eligibility submit waits for scan completion.'),
    storage('doc-sun-refusal-photo', 'tenant-sunrise', 'workflow', 'John Smith medication refusal', 'Incident evidence photo', 'refusal-evidence.jpg', 'restricted', 'queued', 1, 'Backblaze unavailable; metadata preserved.'),
    storage('doc-sun-malware-test', 'tenant-sunrise', 'facility', 'Sunrise Trenton', 'Uploaded form', 'malware-test-file.pdf', 'routine', 'rejected', 1, 'Rejected by malware simulation.'),
    storage('doc-hor-investigation', 'tenant-horizon', 'workflow', 'Restricted allegation scenario', 'Witness statement', 'witness-statement.pdf', 'restricted', 'legal-hold', 3, 'Legal hold prevents purge.'),
    storage('doc-partner-contract', 'tenant-sunrise', 'partner', 'CareRx Demo Pharmacy', 'Partner contract', 'carerx-contract.pdf', 'confidential', 'available', 4, 'Partner document available with scoped access.'),
  ];
  const aiVoiceJobs = [
    aiJob('ai-emily-note', 'tenant-brightpath', 'session-note', 'Emily Carter session', 'draft-ready', 3, 'AI ABA session note draft', ['Target data', 'Voice dictation', 'Service schedule'], 'BCBA review required', true),
    aiJob('ai-sun-incident', 'tenant-sunrise', 'incident-summary', 'John Smith medication refusal', 'draft-ready', 3, 'Medication refusal incident summary', ['Voice transcript', 'Medication pass exception'], 'Nurse review required', false),
    aiJob('ai-hor-capa', 'tenant-horizon', 'capa-suggestion', 'Residential handoff CAPA', 'processing', 2, 'CAPA action suggestions', ['Incident cluster', 'Handoff audit'], 'Compliance owner review required', false),
    aiJob('ai-bp-appeal', 'tenant-brightpath', 'denial-appeal', 'Jason Morris claim denial', 'queued', 4, 'Denial appeal draft', ['Claim evidence chain', 'Authorization ledger'], 'Human submit required', true),
    aiJob('voice-template-publish', 'tenant-sunrise', 'voice-command', 'Template publish preview', 'reviewed', 4, 'Voice command confirmation', ['Transcript', 'Interpreted intent'], 'Reauthentication before publish', false),
    aiJob('ai-morning-brief', 'tenant-sunrise', 'morning-brief', 'Sunrise morning brief', 'draft-ready', 2, 'Morning brief recommendations', ['Attendance facts', 'Route delay trend', 'Medication exceptions'], 'Manager disposition required', true),
  ];
  const morningBriefs: MorningBrief[] = [
    {
      id: 'brief-tenant-sunrise',
      tenantId: 'tenant-sunrise',
      status: 'not-generated',
      facts: [
        { label: 'Expected attendance', value: '86 participants', source: 'Daily Operations schedule' },
        { label: 'Route exceptions', value: 'Route B missing driver; Route D late', source: 'Transportation dispatch' },
        { label: 'Medication exceptions', value: '3 review items', source: 'Medication pass and incident drafts' },
        { label: 'Claim blockers', value: '17 services blocked', source: 'Billing readiness queue' },
      ],
      signals: [
        { label: 'Late route trend', value: '+18% vs last 4 Mondays', direction: 'up', evidence: '12-week route punctuality sample' },
        { label: 'Medication refusal follow-up', value: '2 unresolved over threshold', direction: 'up', evidence: 'Incident/medication join' },
        { label: 'Billing readiness', value: '7.4% improvement', direction: 'down', evidence: 'Nightly claim prerequisite rollup' },
      ],
      recommendations: [
        { id: 'rec-route-b-staffing', title: 'Open Route B staffing intervention', rationale: 'Route B has repeated driver gaps and family ETA impact.', riskLevel: 'urgent', status: 'suggested' },
        { id: 'rec-med-refusal-review', title: 'Create medication refusal review huddle', rationale: 'Two medication follow-ups are over threshold and linked to draft incidents.', riskLevel: 'important', status: 'suggested' },
        { id: 'rec-claim-blockers', title: 'Assign billing readiness cleanup block', rationale: 'Blocked services cluster around note signature and EVV rejection.', riskLevel: 'normal', status: 'suggested' },
      ],
    },
  ];
  const secureThreads: SecureCommunicationThread[] = [
    {
      id: 'thread-sun-family-eta',
      tenantId: 'tenant-sunrise',
      facilityId: 'facility-sun-trenton',
      participantId: 'person-sun-0001',
      subject: 'John Smith Route B ETA update',
      audience: 'family',
      recipientName: 'Priya Smith',
      recipientAuthority: 'Guardian authorized for schedule, transport ETA, forms, and privacy-safe care updates.',
      preferredChannel: 'push',
      fallbackChannel: 'sms',
      status: 'draft',
      privacyPreview: 'John is safe at Sunrise. Route B is delayed; pickup ETA is 4:35 PM. Please use the app for details.',
      internalContext: 'Route B missing driver; medication refusal and fall-risk details remain internal until nurse-approved.',
      validationFindings: [
        { code: 'recipient-authority', label: 'Recipient authority verified for transport ETA', severity: 'urgent', resolved: false },
        { code: 'privacy-preview', label: 'Lock-screen preview removes diagnosis, medication, and incident details', severity: 'important', resolved: false },
        { code: 'preference-policy', label: 'Push preferred with SMS fallback and in-app retention', severity: 'normal', resolved: false },
        { code: 'disclosure-audit', label: 'Disclosure audit required at send', severity: 'important', resolved: false },
      ],
      deliveryEvents: [
        { at: '2026-07-23T07:42:00-04:00', channel: 'in-app', status: 'queued', reason: 'Draft created from transportation disruption workflow.' },
      ],
      messages: [
        { sender: 'Nurse Karen Douglas', body: 'Internal review: do not include medication refusal details in external ETA text.', at: '2026-07-23T07:44:00-04:00', draft: false },
      ],
      disclosureAudit: [],
    },
    {
      id: 'thread-sun-pharmacy-refill',
      tenantId: 'tenant-sunrise',
      facilityId: 'facility-sun-trenton',
      participantId: 'person-sun-0001',
      subject: 'CareRx refill clarification',
      audience: 'partner',
      recipientName: 'David Chen',
      recipientAuthority: 'Assigned pharmacy partner for refill transaction only; no unrestricted participant chart access.',
      preferredChannel: 'in-app',
      fallbackChannel: 'email',
      status: 'previewed',
      privacyPreview: 'Please confirm refill delivery window for the assigned Sunrise transaction. Use secure thread for any clarification.',
      internalContext: 'Partner sees assigned refill request, delivery reconciliation, and discrepancy state only.',
      validationFindings: [
        { code: 'recipient-authority', label: 'Partner transaction scope verified', severity: 'urgent', resolved: true },
        { code: 'privacy-preview', label: 'Preview excludes unrelated clinical and family details', severity: 'important', resolved: true },
        { code: 'preference-policy', label: 'In-app secure thread selected for partner message', severity: 'normal', resolved: true },
        { code: 'disclosure-audit', label: 'Disclosure audit required at send', severity: 'important', resolved: false },
      ],
      deliveryEvents: [
        { at: '2026-07-23T08:11:00-04:00', channel: 'in-app', status: 'queued', reason: 'Partner clarification draft waiting on disclosure audit.' },
      ],
      messages: [
        { sender: 'David Chen', body: 'CareRx can deliver by 2:00 PM once discrepancy is reconciled.', at: '2026-07-23T08:07:00-04:00', draft: false },
      ],
      disclosureAudit: [],
    },
  ];
  const partnerRequests: PartnerServiceRequest[] = [
    {
      id: 'partner-req-sun-pharmacy-refill',
      tenantId: 'tenant-sunrise',
      facilityId: 'facility-sun-trenton',
      partnerName: 'CareRx Demo Pharmacy',
      partnerType: 'pharmacy',
      assignedPartnerUserId: 'user-david-chen',
      participantName: 'John Smith',
      requestType: 'Medication refill and delivery reconciliation',
      status: 'offered',
      slaDue: 'Today 14:00',
      scopeSummary: 'David Chen sees refill request, delivery window, discrepancy note, and secure thread only.',
      integrationState: 'ready',
      invoiceState: 'pending',
      validationFindings: [
        { code: 'scope', label: 'Partner transaction scope verified', severity: 'urgent', resolved: false },
        { code: 'credential', label: 'Partner contract, insurance, and BAA active', severity: 'important', resolved: false },
        { code: 'quantity', label: 'Quantity discrepancy requires center reconciliation', severity: 'urgent', resolved: false },
        { code: 'invoice', label: 'Invoice match waits for delivery confirmation', severity: 'important', resolved: false },
      ],
      statusHistory: [
        { at: '2026-07-23T08:05:00-04:00', actor: 'Nurse Karen Douglas', action: 'offer-partner-request', note: 'Refill request offered to CareRx with minimum necessary details.' },
      ],
    },
    {
      id: 'partner-req-sun-wheelchair-trip',
      tenantId: 'tenant-sunrise',
      facilityId: 'facility-sun-depot',
      partnerName: 'Garden State Accessible Transport',
      partnerType: 'transportation',
      assignedPartnerUserId: 'user-david-chen',
      participantName: 'Mary Johnson',
      requestType: 'Wheelchair-accessible return trip',
      status: 'accepted',
      slaDue: 'Today 15:30',
      scopeSummary: 'Partner sees trip assignment, pickup/drop-off, mobility requirements, and delay message only.',
      integrationState: 'sent',
      invoiceState: 'not-started',
      validationFindings: [
        { code: 'scope', label: 'Trip assignment scope verified', severity: 'urgent', resolved: true },
        { code: 'credential', label: 'Vehicle and driver credential packet active', severity: 'important', resolved: true },
        { code: 'clarification', label: 'Aide requirement clarification open', severity: 'important', resolved: false },
        { code: 'invoice', label: 'Invoice not started until trip completion', severity: 'normal', resolved: false },
      ],
      statusHistory: [
        { at: '2026-07-23T07:55:00-04:00', actor: 'Maria Lopez', action: 'accept-partner-request', note: 'Accessible vehicle accepted for return trip.' },
      ],
    },
    {
      id: 'partner-req-sun-equipment-repair',
      tenantId: 'tenant-sunrise',
      facilityId: 'facility-sun-hamilton',
      partnerName: 'HealthEquip Demo Supply',
      partnerType: 'equipment',
      assignedPartnerUserId: 'user-david-chen',
      participantName: 'Facility equipment pool',
      requestType: 'Lift battery replacement',
      status: 'retry-queued',
      slaDue: 'Tomorrow 09:00',
      scopeSummary: 'Supplier sees facility equipment ticket and service location only.',
      integrationState: 'retry-queued',
      invoiceState: 'not-started',
      validationFindings: [
        { code: 'scope', label: 'Facility equipment scope verified', severity: 'important', resolved: true },
        { code: 'credential', label: 'Supplier insurance active', severity: 'important', resolved: true },
        { code: 'integration', label: 'Partner API unavailable; manual portal fallback ready', severity: 'urgent', resolved: false },
        { code: 'invoice', label: 'Invoice not started until repair completion', severity: 'normal', resolved: false },
      ],
      statusHistory: [
        { at: '2026-07-23T06:40:00-04:00', actor: 'System', action: 'queue-partner-retry', note: 'Partner API unavailable; request retained for retry.' },
      ],
    },
  ];
  const familyPortals: FamilyPortalState[] = [
    {
      id: 'family-portal-elaine-carter',
      tenantId: 'tenant-brightpath',
      familyUserId: 'user-elaine-carter',
      selectedDependentId: 'person-bp-client-0001',
      dependents: [
        {
          participantId: 'person-bp-client-0001',
          participantName: 'Emily Carter',
          relationship: 'Mother and legal guardian',
          authorityStatus: 'active',
          authorityExpires: '2027-06-30',
          permittedCategories: ['scheduling', 'transport', 'signature', 'billing', 'care-updates', 'messages', 'sharing'],
          restrictedCategories: ['raw session notes', 'internal investigation', 'staff-only billing edits'],
          scheduleStatus: 'Today 10:00-13:00 ABA session confirmed; reschedule requests route to scheduling review.',
          transportStatus: 'Family pickup; no vendor route. Pickup PIN active through 2026-12-31.',
          pickupAuthority: 'Elaine Carter and Robert Carter authorized; expired aunt pickup removed from handoff list.',
          billingSummary: '$86.40 family responsibility after payer estimate; July statement ready.',
          messagesDue: 2,
          signatureQueue: [
            { id: 'fam-sig-emily-plan', title: 'ABA treatment plan consent', version: 'v2026.07', due: 'Today 17:00', requiredAuthority: 'signature', status: 'due' },
            { id: 'fam-sig-emily-privacy', title: 'Portal privacy and communication preferences', version: 'v2026.07', due: 'Jul 30', requiredAuthority: 'sharing', status: 'pending-review' },
          ],
          approvedUpdates: [
            { id: 'fam-upd-emily-goal', title: 'Approved goal progress', summary: 'Emily used the visual schedule in 4 of 5 transitions and tolerated one protocol update. Raw trial data remains internal.', approvedBy: 'Dr. Maya Patel', approvedAt: '2026-07-23T15:30:00-04:00', sourceRecords: ['goal-transition-2026-07-23', 'bcba-review-1482'] },
            { id: 'fam-upd-emily-session', title: 'Today schedule note', summary: 'Session remains on time. Staff will review the plan-signature task before billing release.', approvedBy: 'Sarah Nguyen', approvedAt: '2026-07-23T11:15:00-04:00', sourceRecords: ['schedule-bp-0182'] },
          ],
          feedbackDrafts: [
            { id: 'fam-feedback-emily-comfort', category: 'Care experience', urgency: 'important', details: 'Please review the transition handoff language for pickup; Emily was upset by a schedule wording change.', status: 'draft', sourceAttribution: 'Elaine Carter draft', attachmentState: 'available' },
            { id: 'fam-feedback-emily-billing', category: 'Billing question', urgency: 'normal', details: 'Question about the July copay estimate and the signed-note billing hold.', status: 'draft', sourceAttribution: 'Elaine Carter draft', attachmentState: 'none' },
          ],
          sharingRequests: [
            { id: 'fam-share-emily-school', label: 'Share approved plan summary with school BCBA', status: 'active', reason: 'Expires 2026-12-31; approved plan summary only.' },
            { id: 'fam-share-emily-grandparent', label: 'Add grandparent schedule-only view', status: 'requested', reason: 'Staff review pending; no clinical or billing details.' },
          ],
        },
        {
          participantId: 'person-bp-client-0002',
          participantName: 'Jason Morris',
          relationship: 'Temporary caregiver contact',
          authorityStatus: 'limited',
          authorityExpires: '2026-08-15',
          permittedCategories: ['scheduling', 'messages'],
          restrictedCategories: ['signature', 'billing', 'care-updates', 'sharing', 'diagnostic documents'],
          scheduleStatus: 'Tomorrow 09:30 center session uncovered; family can request alternate time for staff review.',
          transportStatus: 'Vendor route pending driver assignment; privacy-safe ETA will appear after dispatch.',
          pickupAuthority: 'Elaine can view schedule alerts only; pickup release requires Danielle Morris approval.',
          billingSummary: 'Billing details hidden for this dependent.',
          messagesDue: 1,
          signatureQueue: [
            { id: 'fam-sig-jason-auth', title: 'Authorization renewal acknowledgement', version: 'v2026.07', due: 'Jul 31', requiredAuthority: 'signature', status: 'blocked' },
          ],
          approvedUpdates: [
            { id: 'fam-upd-jason-schedule', title: 'Schedule review needed', summary: 'Staff are reviewing uncovered session options. Clinical and billing details remain restricted.', approvedBy: 'Angela Reed', approvedAt: '2026-07-23T14:05:00-04:00', sourceRecords: ['schedule-bp-0441'] },
          ],
          feedbackDrafts: [
            { id: 'fam-feedback-jason-route', category: 'Schedule and transport', urgency: 'urgent', details: 'Need staff review of tomorrow route because pickup authority is unclear.', status: 'draft', sourceAttribution: 'Elaine Carter draft', attachmentState: 'none' },
          ],
          sharingRequests: [
            { id: 'fam-share-jason-school', label: 'Request school coordination view', status: 'blocked', reason: 'Current authority allows scheduling messages only.' },
          ],
        },
      ],
    },
  ];
  const adminAccessProfiles: AdminAccessProfile[] = [
    {
      id: 'user-raj-mehta',
      tenantId: 'tenant-sunrise',
      displayName: 'Raj Mehta',
      email: 'raj.mehta@formulabz.example',
      status: 'active',
      roleBundles: ['Demo Navigator', 'Configuration Admin', 'Executive Analyst'],
      facilities: ['All Sunrise facilities', 'Cross-tenant demo boundary'],
      permissionCount: 23,
      mfaStatus: 'verified',
      lastLogin: 'Today 07:52',
      pendingRoleChange: undefined,
      riskFindings: [
        { code: 'effective-preview', label: 'Effective access preview current', severity: 'important', resolved: false },
        { code: 'self-elevation', label: 'Self-elevation requires independent approval', severity: 'urgent', resolved: true },
        { code: 'toxic-combination', label: 'Billing submit plus incident close blocked', severity: 'urgent', resolved: true },
      ],
      sessions: [
        { id: 'sess-raj-desktop', device: 'Windows desktop', location: 'New Jersey', lastSeen: '2 min ago', status: 'active' },
        { id: 'sess-raj-tablet', device: 'iPad review station', location: 'Trenton center', lastSeen: 'Yesterday', status: 'active' },
      ],
    },
    {
      id: 'user-maria-lopez',
      tenantId: 'tenant-sunrise',
      displayName: 'Maria Lopez',
      email: 'maria.lopez@sunrise.example',
      status: 'active',
      roleBundles: ['Center Administrator', 'Transportation Dispatcher', 'Billing Viewer'],
      facilities: ['Sunrise Trenton', 'Sunrise Hamilton', 'Sunrise Fleet Depot'],
      permissionCount: 18,
      mfaStatus: 'verified',
      lastLogin: 'Today 08:03',
      riskFindings: [
        { code: 'effective-preview', label: 'Effective access preview current', severity: 'important', resolved: false },
        { code: 'toxic-combination', label: 'Would become toxic with Incident Closer', severity: 'urgent', resolved: false },
      ],
      sessions: [
        { id: 'sess-maria-laptop', device: 'Chrome laptop', location: 'Trenton center', lastSeen: '5 min ago', status: 'active' },
        { id: 'sess-maria-phone', device: 'iPhone mobile', location: 'Hamilton center', lastSeen: '35 min ago', status: 'active' },
      ],
    },
    {
      id: 'user-david-chen',
      tenantId: 'tenant-sunrise',
      displayName: 'David Chen',
      email: 'david.chen@carerx.example',
      status: 'active',
      roleBundles: ['Partner Portal User'],
      facilities: ['Assigned partner transactions only'],
      permissionCount: 3,
      mfaStatus: 'required',
      lastLogin: 'Today 06:58',
      riskFindings: [
        { code: 'effective-preview', label: 'Partner scope preview required', severity: 'urgent', resolved: false },
        { code: 'external-user', label: 'External user cannot receive facility admin bundle', severity: 'urgent', resolved: true },
      ],
      sessions: [
        { id: 'sess-david-portal', device: 'Partner portal browser', location: 'CareRx office', lastSeen: '1 hour ago', status: 'active' },
      ],
    },
  ];
  const participantManagement: ParticipantManagementState[] = [
    {
      id: 'pm-brightpath',
      tenantId: 'tenant-brightpath',
      selectedParticipantId: 'person-bp-client-0001',
      participants: [
        {
          participantId: 'person-bp-client-0001',
          legalName: 'Emily Carter',
          identifier: 'BP-0001',
          payer: 'Garden State Family Health',
          status: 'active',
          duplicateRisk: 'review',
          relationshipAuthorities: [
            { id: 'rel-emily-elaine', personName: 'Elaine Carter', relationship: 'Mother', authority: ['clinical', 'scheduling', 'signature', 'billing'], expires: '2027-06-30', status: 'active' },
            { id: 'rel-emily-school', personName: 'North Brunswick School BCBA', relationship: 'School partner', authority: ['approved-plan-summary'], expires: '2026-12-31', status: 'review-required' },
          ],
          timeline: [
            { id: 'tl-emily-plan', at: '2026-07-23 15:30', label: 'Plan review approved', detail: 'BCBA approved goal update and released family-safe summary.', visibility: 'family-approved' },
            { id: 'tl-emily-auth', at: '2026-07-22 11:05', label: 'Authorization letter indexed', detail: 'Current authorization source attached to billing evidence chain.', visibility: 'staff' },
            { id: 'tl-emily-alert', at: '2026-07-21 09:10', label: 'Protocol change pending', detail: 'Protected clinical rationale remains staff-only until review closes.', visibility: 'restricted' },
          ],
          mergeCandidates: [
            { id: 'merge-emily-legacy', label: 'Emily Carter legacy intake duplicate', matchReasons: ['Same DOB', 'Same guardian', 'Princeton referral matched to Newark active record'], status: 'open' },
          ],
        },
        {
          participantId: 'person-bp-client-0002',
          legalName: 'Jason Morris',
          identifier: 'BP-0002',
          payer: 'NJ Community Medicaid Demo Plan',
          status: 'active',
          duplicateRisk: 'high',
          relationshipAuthorities: [
            { id: 'rel-jason-danielle', personName: 'Danielle Morris', relationship: 'Guardian', authority: ['clinical', 'scheduling', 'transport', 'billing'], expires: '2027-03-31', status: 'active' },
          ],
          timeline: [
            { id: 'tl-jason-auth', at: '2026-07-23 13:05', label: 'Authorization risk flagged', detail: 'Seven future sessions will be non-billable without renewal.', visibility: 'staff' },
            { id: 'tl-jason-schedule', at: '2026-07-23 08:40', label: 'Uncovered session created', detail: 'Scheduling queue linked to authorization renewal workflow.', visibility: 'staff' },
          ],
          mergeCandidates: [
            { id: 'merge-jason-newark', label: 'Jason Morris Newark referral duplicate', matchReasons: ['Matching Medicaid ID fragment', 'Overlapping active payer'], status: 'open' },
          ],
        },
      ],
    },
    {
      id: 'pm-sunrise',
      tenantId: 'tenant-sunrise',
      selectedParticipantId: 'person-sun-0001',
      participants: [
        {
          participantId: 'person-sun-0001',
          legalName: 'John Smith',
          identifier: 'SUN-0001',
          payer: 'SeniorCare Day Services Contract',
          status: 'active',
          duplicateRisk: 'none',
          relationshipAuthorities: [
            { id: 'rel-john-priya', personName: 'Priya Smith', relationship: 'Daughter', authority: ['health', 'schedule', 'transport'], expires: '2027-01-31', status: 'active' },
            { id: 'rel-john-mark', personName: 'Mark Smith', relationship: 'Son', authority: ['billing-only'], expires: '2026-10-31', status: 'active' },
          ],
          timeline: [
            { id: 'tl-john-eta', at: '2026-07-23 16:10', label: 'Family ETA message', detail: 'Minimum-necessary route delay update sent.', visibility: 'family-approved' },
            { id: 'tl-john-med', at: '2026-07-23 10:45', label: 'Medication refusal draft', detail: 'Internal nurse review still open.', visibility: 'restricted' },
          ],
          mergeCandidates: [],
        },
      ],
    },
  ];
  const billingWorkbenches: BillingWorkbenchState[] = [
    {
      id: 'billing-bp',
      tenantId: 'tenant-brightpath',
      facilityId: 'facility-bp-newark',
      authorizationCards: [
        { id: 'auth-jason-renewal', participantName: 'Jason Morris', payer: 'NJ Community Medicaid Demo Plan', service: '97153 ABA adaptive behavior treatment', unitsRemaining: 18, unitsAtRisk: 42, expires: '2026-07-31', status: 'renewal-needed' },
        { id: 'auth-emily-active', participantName: 'Emily Carter', payer: 'Garden State Family Health', service: '97155 protocol modification', unitsRemaining: 24, unitsAtRisk: 0, expires: '2026-09-15', status: 'active' },
      ],
      claimBlockers: [
        { id: 'claim-jason-note', participantName: 'Jason Morris', claimLabel: 'Claim batch BP-2441', blocker: 'Signed note missing for 3 services', value: 1640, status: 'blocked' },
        { id: 'claim-emily-evv', participantName: 'Emily Carter', claimLabel: 'Claim batch BP-2442', blocker: 'EVV rejection requires corrected visit pair', value: 920, status: 'blocked' },
      ],
      denialReviews: [
        { id: 'denial-jason-97153', participantName: 'Jason Morris', denialCode: '197', rationale: 'Authorization exhausted before rendered units posted.', appealDraft: 'Draft cites authorization history, service evidence, and corrected usage ledger.', status: 'draft' },
      ],
    },
    {
      id: 'billing-sun',
      tenantId: 'tenant-sunrise',
      facilityId: 'facility-sun-trenton',
      authorizationCards: [
        { id: 'auth-john-day', participantName: 'John Smith', payer: 'SeniorCare Day Services Contract', service: 'Adult day attendance', unitsRemaining: 12, unitsAtRisk: 0, expires: '2026-08-31', status: 'active' },
      ],
      claimBlockers: [
        { id: 'claim-john-evv', participantName: 'John Smith', claimLabel: 'Claim batch SUN-1881', blocker: 'Medication exception draft and transport handoff mismatch', value: 740, status: 'blocked' },
      ],
      denialReviews: [
        { id: 'denial-john-transport', participantName: 'John Smith', denialCode: 'A1', rationale: 'Transport trip unit exceeded authorized destination set.', appealDraft: 'Draft references trip authorization, pickup log, and corrected destination mapping.', status: 'draft' },
      ],
    },
  ];

  return {
    lookTypes: [
      { id: 'lt-facility-type', code: 'facility-type', name: 'Facility Type', description: 'Facility operating type values', locked: true },
      { id: 'lt-program-type', code: 'program-type', name: 'Program Type', description: 'Enabled program and service-line values', locked: true },
      { id: 'lt-severity', code: 'severity', name: 'Severity', description: 'Shared severity values', locked: true },
      { id: 'lt-document-status', code: 'document-status', name: 'Document Status', description: 'Mock Backblaze lifecycle states', locked: true },
      { id: 'lt-workflow-outcome', code: 'workflow-outcome', name: 'Workflow Outcome', description: 'Reusable outcome values for workflow action controls', locked: true },
    ],
    lookupValues: [
      lookup('lt-severity', 'informational', 'Informational', 1), lookup('lt-severity', 'normal', 'Normal', 2), lookup('lt-severity', 'important', 'Important', 3), lookup('lt-severity', 'urgent', 'Urgent', 4), lookup('lt-severity', 'critical', 'Critical', 5),
      lookup('lt-facility-type', 'aba-clinic', 'ABA Clinic', 1), lookup('lt-facility-type', 'adult-day-center', 'Adult Day Center', 2), lookup('lt-facility-type', 'memory-care', 'Memory Care', 3), lookup('lt-facility-type', 'assisted-living', 'Assisted Living', 4), lookup('lt-facility-type', 'group-home', 'Group Home', 5), lookup('lt-facility-type', 'home-community-service-area', 'Home / Community Service Area', 6), lookup('lt-facility-type', 'transportation-depot', 'Transportation Depot', 7),
      lookup('lt-program-type', 'adult-day', 'Adult Day', 1), lookup('lt-program-type', 'memory-support', 'Memory Support', 2), lookup('lt-program-type', 'clinic-aba', 'Clinic ABA', 3), lookup('lt-program-type', 'residential-habilitation', 'Residential Habilitation', 4),
      lookup('lt-document-status', 'available', 'Available', 1), lookup('lt-document-status', 'scanning', 'Scanning', 2), lookup('lt-document-status', 'queued', 'Queued', 3), lookup('lt-document-status', 'legal-hold', 'Legal Hold', 4),
      lookup('lt-workflow-outcome', 'draft-saved', 'Draft Saved', 1), lookup('lt-workflow-outcome', 'review-required', 'Review Required', 2), lookup('lt-workflow-outcome', 'submitted', 'Submitted', 3), lookup('lt-workflow-outcome', 'reauthenticated', 'Reauthenticated', 4), lookup('lt-workflow-outcome', 'queued-sync', 'Queued for Sync', 5),
    ],
    tenants,
    organizations,
    facilities,
    programs,
    personas,
    participants,
    workItems,
    intakes,
    schedules,
    routes,
    medication,
    incidents,
    capas,
    billing,
    documents,
    partners,
    messages,
    analytics,
    plans,
    services,
    workforce,
    notifications,
    compliance,
    templates,
    templateSetups,
    morningBriefs,
    secureThreads,
    partnerRequests,
    familyPortals,
    adminAccessProfiles,
    participantManagement,
    billingWorkbenches,
    intakeConfigurations,
    drafts,
    scenarios,
    auditEvents,
    workflowFieldEdits: [],
    workflowRuns,
    storageItems,
    aiVoiceJobs,
  };
}

function scenario(id: string, tenantId: string, name: string, workspace: string, steps: string[], validationFindings: string[], securityFindings: string[], mobileMode: 'M-Full' | 'M-Simplified' | 'M-ViewApprove' | 'D-Preferred' | 'D-Required') {
  return { id, tenantId, name, workspace, currentStep: Math.min(2, steps.length - 1), steps, validationFindings, securityFindings, mobileMode };
}

function workflowRun(id: string, tenantId: string, facilityId: string, scenarioId: string, name: string, participantName: string, primaryActor: string, workspace: string, status: 'draft' | 'in-progress' | 'blocked' | 'ready-for-review' | 'complete', steps: [string, string, 'done' | 'current' | 'blocked' | 'pending', string][], artifactLabels: string[], validationGates: string[], securityGates: string[], offlineBehavior: string, aiVoiceBehavior: string) {
  return {
    id,
    tenantId,
    facilityId,
    scenarioId,
    name,
    participantName,
    primaryActor,
    workspace,
    status,
    currentStep: Math.max(0, steps.findIndex((step) => step[2] === 'current')),
    steps: steps.map(([label, owner, state, action]) => ({ label, owner, state, action })),
    artifacts: artifactLabels.map((label, index) => ({ label, kind: (['draft', 'document', 'message', 'claim', 'audit', 'task', 'recommendation'] as const)[index % 7], state: index % 2 === 0 ? 'available' : 'draft' })),
    validationGates,
    securityGates,
    offlineBehavior,
    aiVoiceBehavior,
  };
}

function storage(id: string, tenantId: string, ownerType: 'participant' | 'employee' | 'partner' | 'facility' | 'workflow', ownerLabel: string, category: string, filename: string, sensitivity: 'routine' | 'confidential' | 'restricted', storageState: 'metadata-draft' | 'queued' | 'uploading' | 'quarantine' | 'scanning' | 'available' | 'rejected' | 'legal-hold', version: number, blocker?: string) {
  return {
    id,
    tenantId,
    ownerType,
    ownerLabel,
    category,
    filename,
    sensitivity,
    storageState,
    version,
    objectKey: `b2://${tenantId}/${id}/v${version}`,
    retention: storageState === 'legal-hold' ? 'Legal hold' : 'Configured retention',
    blocker,
  };
}

function aiJob(id: string, tenantId: string, taskType: 'session-note' | 'incident-summary' | 'capa-suggestion' | 'family-message' | 'denial-appeal' | 'morning-brief' | 'voice-command', sourceRecord: string, status: 'queued' | 'processing' | 'draft-ready' | 'failed' | 'reviewed' | 'rejected', riskLevel: 1 | 2 | 3 | 4, outputTitle: string, provenance: string[], requiredReview: string, externalProcessing: boolean) {
  return { id, tenantId, taskType, sourceRecord, status, riskLevel, outputTitle, provenance, requiredReview, externalProcessing };
}

function facility(id: string, tenantId: string, organizationId: string, name: string, code: string, facilityType: string, capacity: number, enabledFacilityProgramIds: string[]): Facility {
  return {
    id,
    tenantId,
    organizationId,
    name,
    code,
    lifecycleStatus: 'active',
    facilityType,
    primaryAdministrator: tenantId === 'tenant-sunrise' ? 'Raj Mehta' : tenantId === 'tenant-brightpath' ? 'Angela Reed' : 'James Carter',
    address: `${100 + capacity} Demo Care Way, New Jersey`,
    serviceAreaDescription: facilityType.includes('home') ? 'Mercer, Middlesex, Essex, and Union counties' : undefined,
    regionTags: ['Central NJ'],
    timeZone: 'America/New_York',
    capacity,
    active: true,
    licenseNumber: `LIC-${code}-2026`,
    medicaidProviderId: `MCD-${code}`,
    npi: `1999${capacity.toString().padStart(6, '0')}`,
    accreditation: facilityType.includes('aba') ? 'BHCOE aligned' : facilityType.includes('adult-day') ? 'State adult day certified' : facilityType.includes('group-home') ? 'DDD residential certified' : 'Provider verified',
    goLiveDate: '2026-01-15',
    operatingHours: facilityType.includes('home') ? 'Mon-Sat 06:00-20:00' : facilityType.includes('transport') ? 'Mon-Sun 05:30-21:00' : 'Mon-Fri 08:00-17:00',
    localContactName: tenantId === 'tenant-sunrise' ? 'Maria Lopez' : tenantId === 'tenant-brightpath' ? 'Angela Reed' : 'James Carter',
    localContactPhone: tenantId === 'tenant-sunrise' ? '+1 609-555-0221' : tenantId === 'tenant-brightpath' ? '+1 609-555-0112' : '+1 732-555-0324',
    transportationEnabled: enabledFacilityProgramIds.some((item) => item.includes('transport') || item.includes('fleet')) || facilityType.includes('transport') || facilityType.includes('adult-day'),
    medicationEnabled: facilityType.includes('adult-day') || facilityType.includes('memory') || facilityType.includes('group-home') || facilityType.includes('assisted'),
    enabledFacilityProgramIds,
    templateInstallationId: `ti-${id}`,
  };
}

function programName(id: string): string {
  if (id.includes('memory')) return 'Memory Support';
  if (id.includes('transport') || id.includes('fleet')) return 'Transportation';
  if (id.includes('parent')) return 'Parent Training';
  if (id.includes('assess')) return 'Assessment';
  if (id.includes('home-care')) return 'Home Care';
  if (id.includes('res')) return 'Residential Habilitation';
  if (id.includes('employment')) return 'Supported Employment';
  if (id.includes('community')) return 'Community Participation';
  if (id.includes('day')) return 'Day Services';
  return 'Clinic ABA';
}

function programType(id: string): string {
  if (id.includes('memory')) return 'memory-support';
  if (id.includes('transport') || id.includes('fleet')) return 'transportation';
  if (id.includes('home-care')) return 'home-care';
  if (id.includes('res')) return 'group-home';
  if (id.includes('employment')) return 'supported-employment';
  if (id.includes('community')) return 'community-participation';
  if (id.includes('day')) return 'adult-day';
  if (id.includes('home-aba')) return 'aba-home-community';
  return 'aba-clinic';
}

function edition(id: string): 'aba' | 'adult-day' | 'idd-hcbs' | 'home-care' | 'residential' | 'shared' {
  if (id.includes('bp')) return 'aba';
  if (id.includes('home-care')) return 'home-care';
  if (id.includes('res')) return 'residential';
  if (id.includes('hor')) return 'idd-hcbs';
  if (id.includes('transport') || id.includes('fleet')) return 'shared';
  return 'adult-day';
}

function packs(id: string): string[] {
  const result = ['Family Portal'];
  if (id.includes('memory')) result.push('Memory Support');
  if (id.includes('transport') || id.includes('fleet')) result.push('Transportation');
  if (id.includes('res') || id.includes('memory')) result.push('Medication');
  if (id.includes('bp')) result.push('Premium AI Voice');
  return result;
}

function namedParticipant(id: string, tenantId: string, facilityId: string, facilityProgramId: string, identifier: string, legalName: string, age: number, primaryPayer: string, authRisk: Severity, alerts: string[], familyContact: string): Participant {
  return { id, tenantId, facilityId, facilityProgramId, identifier, legalName, preferredName: legalName.split(' ')[0], age, primaryPayer, status: 'active', authRisk, alerts, nextServiceAt: timeLabel(age), familyContact, transportation: age > 18 ? 'Route assigned' : 'Family / vendor', planStatus: authRisk === 'critical' ? 'Renewal blocked' : 'Active plan', };
}

function generateParticipants(facilities: Facility[], programs: FacilityProgram[], count: number): Participant[] {
  const first = ['Aarav', 'Aisha', 'Amelia', 'Benjamin', 'Camila', 'Daniel', 'Elena', 'George', 'Harper', 'Isabella', 'Jason', 'Leah', 'Marcus', 'Mia', 'Noah', 'Olivia', 'Priya', 'Robert', 'Sofia', 'Thomas'];
  const last = ['Alvarez', 'Brooks', 'Carter', 'Chen', 'Foster', 'Garcia', 'Green', 'Hill', 'Johnson', 'Kim', 'Lee', 'Martin', 'Morris', 'Nguyen', 'Patel', 'Rahman', 'Reed', 'Shah', 'Smith', 'Williams'];
  const payers = ['Garden State Family Health', 'NJ Community Medicaid Demo Plan', 'SeniorCare Day Services Contract', 'Community Living Waiver Demo', 'BrightPath Private Pay', 'Home Independence Managed Care'];
  return Array.from({ length: count }, (_, i) => {
    const facility = facilities[i % facilities.length];
    const program = programs.find((x) => x.facilityId === facility.id) ?? programs[0];
    const name = `${first[(i * 7) % first.length]} ${last[(i * 11) % last.length]}`;
    return {
      id: `person-generated-${(i + 1).toString().padStart(4, '0')}`,
      tenantId: facility.tenantId,
      facilityId: facility.id,
      facilityProgramId: program.id,
      identifier: `${facility.code}-${(i + 10).toString().padStart(4, '0')}`,
      legalName: name,
      preferredName: name.split(' ')[0],
      age: 5 + ((i * 13) % 82),
      primaryPayer: payers[i % payers.length],
      status: i % 31 === 0 ? 'on-hold' : i % 29 === 0 ? 'pending' : 'active',
      authRisk: severity(i),
      alerts: i % 17 === 0 ? ['Authorization renewal due', 'Document expiring'] : i % 13 === 0 ? ['Transportation note'] : [],
      nextServiceAt: timeLabel(i),
      familyContact: `${first[(i + 4) % first.length]} ${last[(i + 6) % last.length]}`,
      transportation: i % 4 === 0 ? 'Route assigned' : i % 5 === 0 ? 'Vendor return' : 'Family',
      planStatus: i % 9 === 0 ? 'Review due' : 'Active plan',
    };
  });
}

function work(id: string, tenantId: string, facilityId: string, title: string, type: WorkItem['type'], severityValue: Severity, due: string, owner: string, context: string, whyItMatters: string, action: string, routingReasons: string[]): WorkItem {
  return { id, tenantId, facilityId, title, type, severity: severityValue, due, owner, context, whyItMatters, action, routingReasons, status: 'open' };
}

function generateWork(tenants: Tenant[], facilities: Facility[], count: number): WorkItem[] {
  const titles = ['Overdue note group needs review', 'Credential expires before future services', 'Claim batch completed with rejects', 'Family message requires response', 'Document scan queued during storage outage', 'Authorization renewal checklist waiting', 'Incident deadline approaching'];
  return Array.from({ length: count }, (_, i) => {
    const facility = facilities[i % facilities.length];
    return work(`work-generated-${i + 1}`, facility.tenantId, facility.id, titles[i % titles.length], ['task', 'approval', 'exception', 'draft', 'message', 'recommendation'][i % 6] as WorkItem['type'], severity(i + 3), addHours(i), i % 2 ? 'Assigned team' : 'Current user', `${facility.code} ${facility.name}`, 'Configured rule indicates operational, compliance, or revenue impact.', ['Open', 'Review', 'Assign', 'Resolve'][i % 4], ['Role assignment', i % 3 === 0 ? 'Delegation' : 'Primary scope']);
  });
}

function generateOperational(prefix: string, tenants: Tenant[], facilities: Facility[], participants: Participant[], count: number, states: string[]): OperationalRecord[] {
  const categories = ['ABA', 'Adult Day', 'Memory', 'IDD', 'Residential', 'Home Care', 'Transportation', 'Billing'];
  return Array.from({ length: count }, (_, i) => {
    const facility = facilities[i % facilities.length];
    const person = participants.find((x) => x.tenantId === facility.tenantId && x.facilityId === facility.id) ?? participants[i % participants.length];
    return {
      id: `${prefix}-${(i + 1).toString().padStart(4, '0')}`,
      tenantId: facility.tenantId,
      facilityId: facility.id,
      personId: person?.id,
      label: `${person?.legalName ?? facility.name} - ${humanize(prefix)} ${i + 1}`,
      category: categories[i % categories.length],
      owner: ['Maria Lopez', 'Dr. Maya Patel', 'Nurse Karen Douglas', 'James Carter', 'Angela Reed', 'David Chen'][i % 6],
      status: states[i % states.length],
      severity: severity(i + states.length),
      dueOrTime: i % 4 === 0 ? 'Today' : addHours(i),
      blockers: i % 5 === 0 ? ['Permission revalidated', 'Signature or evidence missing'] : i % 7 === 0 ? ['Dependency degraded; retry queued'] : [],
    };
  });
}

function template(id: string, tenantId: string, name: string, packsValue: string[], validationScore: number): TemplateRecord {
  return { id, tenantId, name, status: 'published', version: '2026.7', packs: packsValue, conflicts: validationScore < 90 ? ['Mobile preview warning', 'Payer overlay needs attestation'] : [], validationScore };
}

function facilityTypePreset(
  facilityType: string,
  facilityTypeLabel: string,
  facilityName: string,
  templates: TemplateRecord[],
): {
  templateId?: string;
  intakeTemplate: string;
  availablePacks: string[];
  selectedPacks: string[];
  serviceLines: string;
  intakeModel: string;
  address: string;
  serviceAreaDescription?: string;
  requiredSections: IntakeConfigurationState['requiredSections'];
  referralChannels: IntakeConfigurationState['referralChannels'];
  requiredDocuments: IntakeConfigurationState['requiredDocuments'];
  duplicateRules: IntakeConfigurationState['duplicateRules'];
  stagePolicies: IntakeConfigurationState['stagePolicies'];
  routingBundles: IntakeConfigurationState['routingBundles'];
  waitlistPolicy: IntakeConfigurationState['waitlistPolicy'];
  enrollmentPolicy: IntakeConfigurationState['enrollmentPolicy'];
  decisionAuthorities: IntakeConfigurationState['decisionAuthorities'];
  simulationChecks: IntakeConfigurationState['simulationChecks'];
  validationFindings: IntakeConfigurationState['validationFindings'];
} {
  const sharedRules: IntakeConfigurationState['duplicateRules'] = [
    { id: `${facilityType}-dup-name-dob`, label: 'DOB + legal name', threshold: 'hard-stop', enabled: true },
    { id: `${facilityType}-dup-household`, label: 'Household address + guarantor overlap', threshold: 'review', enabled: true },
  ];

  const sharedPolicies: IntakeConfigurationState['stagePolicies'] = [
    { id: `${facilityType}-stage-referral`, stage: 'Referral', ownerRole: 'Intake Coordinator', maxAgeHours: 12, autoAdvance: false },
    { id: `${facilityType}-stage-eligibility`, stage: 'Eligibility', ownerRole: 'Authorization Specialist', maxAgeHours: 48, autoAdvance: false },
    { id: `${facilityType}-stage-enrollment`, stage: 'Enrollment', ownerRole: 'Program Administrator', maxAgeHours: 24, autoAdvance: false },
  ];

  const sharedFindings: IntakeConfigurationState['validationFindings'] = [
    { code: 'channel-required', label: 'At least one intake source must remain active.', severity: 'urgent', resolved: true },
    { code: 'required-evidence', label: 'Required evidence set covers referral, eligibility, and enrollment gates.', severity: 'important', resolved: true },
    { code: 'authority-matrix', label: 'Decision authority map remains scoped to facility operating model.', severity: 'important', resolved: true },
  ];

  const sharedSimulationChecks: IntakeConfigurationState['simulationChecks'] = [
    { id: `${facilityType}-sim-1`, name: 'Permission scope', status: 'ready', detail: `${facilityTypeLabel} intake remains facility scoped.` },
    { id: `${facilityType}-sim-2`, name: 'Stage ownership', status: 'ready', detail: 'Referral, eligibility, and enrollment ownership are explicit.' },
    { id: `${facilityType}-sim-3`, name: 'Published output', status: 'ready', detail: 'Operations will consume the validated intake baseline.' },
  ];

  if (facilityType === 'aba-clinic') {
    const template = templates.find((item) => item.id.includes('aba'));
    return {
      templateId: template?.id,
      intakeTemplate: template?.name ?? 'Multi-location ABA Provider',
      availablePacks: ['Central Intake', 'Central Billing', 'Family Portal', 'Premium AI Voice', 'Advanced Analytics', 'Assessment'],
      selectedPacks: ['Central Intake', 'Central Billing', 'Family Portal', 'Assessment'],
      serviceLines: 'Clinic ABA, assessment, parent training',
      intakeModel: 'Family, provider, and payer-driven ABA intake',
      address: '218 Clinical Services Boulevard, New Jersey',
      requiredSections: [
        { id: 'aba-sec-identity', label: 'Person and guardian identity', required: true, applicability: 'All ABA intake' },
        { id: 'aba-sec-diagnosis', label: 'Diagnosis and clinical referral', required: true, applicability: 'Assessment and treatment planning' },
        { id: 'aba-sec-payer', label: 'Payer and authorization baseline', required: true, applicability: 'Commercial and Medicaid ABA workflows' },
        { id: 'aba-sec-service', label: 'Requested service and scheduling preference', required: true, applicability: 'Clinic ABA and parent training' },
      ],
      referralChannels: [
        { id: 'aba-src-walkin', name: 'Walk-in / front desk inquiry', enabled: true, intakeOwnerRole: 'ABA Intake Coordinator', slaHours: 2 },
        { id: 'aba-src-family', name: 'Family self-referral', enabled: true, intakeOwnerRole: 'ABA Intake Coordinator', slaHours: 4 },
        { id: 'aba-src-provider', name: 'Provider referral', enabled: true, intakeOwnerRole: 'Clinical Intake Reviewer', slaHours: 8 },
      ],
      requiredDocuments: [
        { id: 'aba-doc-referral', name: 'Clinical referral or intake request', stage: 'referral', required: true, source: 'provider' },
        { id: 'aba-doc-insurance', name: 'Coverage / authorization baseline', stage: 'eligibility', required: true, source: 'payer' },
        { id: 'aba-doc-consent', name: 'Guardian consent package', stage: 'enrollment', required: true, source: 'family' },
      ],
      duplicateRules: sharedRules,
      stagePolicies: sharedPolicies,
      routingBundles: [
        { id: 'aba-route-diagnostic', trigger: 'Diagnostic packet missing', roles: ['ABA Intake Coordinator', 'Family Liaison'], escalationHours: 8 },
        { id: 'aba-route-auth', trigger: 'Authorization baseline incomplete', roles: ['Authorization Specialist', 'Clinical Intake Reviewer'], escalationHours: 6 },
      ],
      waitlistPolicy: { prioritizationModel: 'Clinical urgency + payer readiness', holdDays: 10, overbookPercentage: 0 },
      enrollmentPolicy: { revalidateBeforeEnrollment: true, requireClinicalApproval: true, requireFinancialClassReview: true },
      decisionAuthorities: [
        { id: 'aba-decision-assessment', decision: 'Assessment scheduling', role: 'ABA Intake Coordinator', independentReview: false },
        { id: 'aba-decision-treatment', decision: 'Treatment acceptance', role: 'Clinical Director', independentReview: true },
      ],
      simulationChecks: sharedSimulationChecks,
      validationFindings: sharedFindings,
    };
  }

  if (facilityType === 'memory-care' || facilityType === 'adult-day-center') {
    const template = templates.find((item) => item.id.includes('adult-day'));
    return {
      templateId: template?.id,
      intakeTemplate: template?.name ?? 'Adult Day with Transportation/Medication/Meals',
      availablePacks: ['Memory Support', 'Transportation', 'Medication', 'Meals', 'Family Portal', 'Partner Portal', 'Advanced Analytics'],
      selectedPacks: facilityType === 'memory-care'
        ? ['Memory Support', 'Medication', 'Meals', 'Family Portal']
        : ['Memory Support', 'Transportation', 'Medication', 'Meals', 'Family Portal'],
      serviceLines: facilityType === 'memory-care'
        ? 'Memory care day support, medication oversight, meals'
        : 'Adult day, memory support, transportation, medication pass, meals',
      intakeModel: facilityType === 'memory-care'
        ? 'Clinical and family-guided memory support intake'
        : 'Adult day intake with transport, medication, and family coordination',
      address: '192 Demo Care Way, New Jersey',
      requiredSections: [
        { id: 'day-sec-visit', label: 'Visit pattern and caregiver schedule', required: true, applicability: 'Adult day and memory services' },
        { id: 'day-sec-adl', label: 'ADL/IADL and supervision profile', required: true, applicability: 'All adult day intake' },
        { id: 'day-sec-med', label: 'Medication and nurse review', required: true, applicability: 'Medication-capable day and memory services' },
        { id: 'day-sec-transport', label: 'Transportation and pickup authority', required: facilityType !== 'memory-care', applicability: 'Facilities operating transport or assisted pickup' },
      ],
      referralChannels: [
        { id: 'day-src-walkin', name: 'Walk-in / family visit', enabled: true, intakeOwnerRole: 'Intake Coordinator', slaHours: 2 },
        { id: 'day-src-hospital', name: 'Hospital discharge referral', enabled: true, intakeOwnerRole: 'Intake Coordinator', slaHours: 2 },
        { id: 'day-src-family', name: 'Family / guardian inquiry', enabled: true, intakeOwnerRole: 'Family Liaison', slaHours: 6 },
      ],
      requiredDocuments: [
        { id: 'day-doc-order', name: 'Home care order / assessment', stage: 'referral', required: true, source: 'provider' },
        { id: 'day-doc-location', name: 'Service location and access instructions', stage: 'referral', required: true, source: 'family' },
        { id: 'day-doc-payer', name: 'Authorization / payer readiness', stage: 'eligibility', required: true, source: 'payer' },
        { id: 'day-doc-pickup', name: 'Pickup / release authority', stage: 'enrollment', required: facilityType !== 'memory-care', source: 'family' },
      ],
      duplicateRules: sharedRules,
      stagePolicies: sharedPolicies,
      routingBundles: [
        { id: 'day-route-safety', trigger: 'Missing home safety/access information', roles: ['Intake Coordinator', 'Scheduler'], escalationHours: 4 },
        { id: 'day-route-memory', trigger: 'Memory support need detected', roles: ['Nurse Reviewer', 'Family Liaison'], escalationHours: 6 },
      ],
      waitlistPolicy: { prioritizationModel: 'Capacity + geography + acuity', holdDays: 7, overbookPercentage: 5 },
      enrollmentPolicy: { revalidateBeforeEnrollment: true, requireClinicalApproval: true, requireFinancialClassReview: false },
      decisionAuthorities: [
        { id: 'day-decision-accept', decision: 'Program acceptance', role: 'Center Administrator', independentReview: false },
        { id: 'day-decision-memory', decision: 'Memory support acceptance', role: 'Nurse Reviewer', independentReview: true },
      ],
      simulationChecks: sharedSimulationChecks,
      validationFindings: sharedFindings,
    };
  }

  if (facilityType === 'home-community-service-area' || facilityType === 'assisted-living') {
    const template = templates.find((item) => item.id.includes('home-evv'));
    return {
      templateId: template?.id,
      intakeTemplate: template?.name ?? 'Home Care with EVV',
      availablePacks: ['Mobile Workforce', 'EVV', 'Family Portal', 'Authorization', 'Advanced Analytics'],
      selectedPacks: facilityType === 'assisted-living'
        ? ['Mobile Workforce', 'Family Portal', 'Authorization']
        : ['Mobile Workforce', 'EVV', 'Family Portal', 'Authorization'],
      serviceLines: facilityType === 'assisted-living'
        ? 'Assisted living support, medication observation, family coordination'
        : 'Home care, personal care, respite, and community support',
      intakeModel: facilityType === 'assisted-living'
        ? 'Facility-based assisted living intake with clinical review'
        : 'Geography-aware home/community intake with travel and access rules',
      address: '100 Community Access Way, New Jersey',
      serviceAreaDescription: facilityType === 'home-community-service-area' ? 'Mercer, Middlesex, Essex, and Union counties' : undefined,
      requiredSections: [
        { id: 'home-sec-visit', label: 'Visit pattern and consumer-directed settings', required: true, applicability: 'Home care and respite scheduling' },
        { id: 'home-sec-adl', label: 'ADL/IADL and caregiver matching profile', required: true, applicability: 'Care task checklist and staff matching' },
        { id: 'home-sec-travel', label: 'Mileage, geography, and travel rules', required: true, applicability: 'Home/community routing and reimbursement' },
        { id: 'home-sec-support', label: 'Family and home access coordination', required: true, applicability: 'Home entry, family communication, and consumer-directed support' },
      ],
      referralChannels: [
        { id: 'home-src-walkin', name: 'Walk-in / office inquiry', enabled: true, intakeOwnerRole: 'Home Care Intake Coordinator', slaHours: 4 },
        { id: 'home-src-hospital', name: 'Hospital discharge referral', enabled: true, intakeOwnerRole: 'Home Care Intake Coordinator', slaHours: 2 },
        { id: 'home-src-family', name: 'Family / guardian inquiry', enabled: true, intakeOwnerRole: 'Home Care Intake Coordinator', slaHours: 6 },
      ],
      requiredDocuments: [
        { id: 'home-doc-order', name: 'Service order / assessment', stage: 'referral', required: true, source: 'provider' },
        { id: 'home-doc-access', name: 'Home service location and access instructions', stage: 'referral', required: true, source: 'family' },
        { id: 'home-doc-payer', name: 'Authorization / payer readiness', stage: 'eligibility', required: true, source: 'payer' },
        { id: 'home-doc-consumer', name: 'Consumer-directed worker approval', stage: 'enrollment', required: false, source: 'family' },
      ],
      duplicateRules: sharedRules,
      stagePolicies: sharedPolicies,
      routingBundles: [
        { id: 'home-route-safety', trigger: 'Home safety/access information missing', roles: ['Home Care Intake Coordinator', 'Scheduler'], escalationHours: 4 },
        { id: 'home-route-support', trigger: 'Dementia or enhanced support need detected', roles: ['Nurse Reviewer', 'Family Liaison'], escalationHours: 6 },
      ],
      waitlistPolicy: { prioritizationModel: 'Geography + authorization readiness', holdDays: 5, overbookPercentage: 0 },
      enrollmentPolicy: { revalidateBeforeEnrollment: true, requireClinicalApproval: facilityType === 'assisted-living', requireFinancialClassReview: true },
      decisionAuthorities: [
        { id: 'home-decision-intake', decision: 'Home care acceptance', role: 'Program Administrator', independentReview: false },
        { id: 'home-decision-clinical', decision: 'Clinical support acceptance', role: 'Nurse Reviewer', independentReview: facilityType === 'assisted-living' },
      ],
      simulationChecks: sharedSimulationChecks,
      validationFindings: sharedFindings,
    };
  }

  if (facilityType === 'transportation-depot') {
    return {
      intakeTemplate: 'Transportation Operations Intake',
      availablePacks: ['Transportation', 'Partner Portal', 'Dispatch Console', 'Mobile Workforce'],
      selectedPacks: ['Transportation', 'Dispatch Console', 'Mobile Workforce'],
      serviceLines: 'Fleet intake, rider setup, dispatch coordination',
      intakeModel: 'Dispatch-led intake for rider profile and route readiness',
      address: '55 Fleet Services Drive, New Jersey',
      requiredSections: [
        { id: 'trans-sec-rider', label: 'Rider profile and pickup authority', required: true, applicability: 'All rider intake' },
        { id: 'trans-sec-route', label: 'Service window and route compatibility', required: true, applicability: 'Dispatch planning' },
        { id: 'trans-sec-safety', label: 'Mobility and safety profile', required: true, applicability: 'Vehicle and escort requirements' },
      ],
      referralChannels: [
        { id: 'trans-src-dispatch', name: 'Dispatch intake', enabled: true, intakeOwnerRole: 'Transportation Dispatcher', slaHours: 1 },
        { id: 'trans-src-facility', name: 'Facility transfer request', enabled: true, intakeOwnerRole: 'Transportation Dispatcher', slaHours: 2 },
      ],
      requiredDocuments: [
        { id: 'trans-doc-route', name: 'Pickup and drop-off instructions', stage: 'referral', required: true, source: 'internal' },
        { id: 'trans-doc-auth', name: 'Transport authorization baseline', stage: 'eligibility', required: false, source: 'payer' },
        { id: 'trans-doc-release', name: 'Release / escort authority', stage: 'enrollment', required: true, source: 'family' },
      ],
      duplicateRules: sharedRules,
      stagePolicies: sharedPolicies,
      routingBundles: [
        { id: 'trans-route-authority', trigger: 'Release authority missing', roles: ['Transportation Dispatcher', 'Family Liaison'], escalationHours: 2 },
      ],
      waitlistPolicy: { prioritizationModel: 'Route capacity and geography', holdDays: 2, overbookPercentage: 10 },
      enrollmentPolicy: { revalidateBeforeEnrollment: false, requireClinicalApproval: false, requireFinancialClassReview: false },
      decisionAuthorities: [
        { id: 'trans-decision-route', decision: 'Route enrollment', role: 'Transportation Dispatcher', independentReview: false },
      ],
      simulationChecks: sharedSimulationChecks,
      validationFindings: sharedFindings,
    };
  }

  return {
    intakeTemplate: `${facilityTypeLabel} Intake`,
    availablePacks: ['Family Portal', 'Partner Portal', 'Advanced Analytics'],
    selectedPacks: ['Family Portal'],
    serviceLines: `${facilityTypeLabel} services`,
    intakeModel: `${facilityTypeLabel} intake`,
    address: `100 ${facilityName} Way, New Jersey`,
    requiredSections: [
      { id: 'default-sec-identity', label: 'Identity and intake context', required: true, applicability: 'All intake' },
      { id: 'default-sec-service', label: 'Requested service and scope', required: true, applicability: 'All intake' },
    ],
    referralChannels: [
      { id: 'default-src-walkin', name: 'Walk-in / direct inquiry', enabled: true, intakeOwnerRole: 'Intake Coordinator', slaHours: 4 },
    ],
    requiredDocuments: [
      { id: 'default-doc-core', name: 'Core intake packet', stage: 'referral', required: true, source: 'family' },
    ],
    duplicateRules: sharedRules,
    stagePolicies: sharedPolicies,
    routingBundles: [
      { id: 'default-route-core', trigger: 'Core intake packet missing', roles: ['Intake Coordinator'], escalationHours: 8 },
    ],
    waitlistPolicy: { prioritizationModel: 'Standard priority', holdDays: 7, overbookPercentage: 0 },
    enrollmentPolicy: { revalidateBeforeEnrollment: true, requireClinicalApproval: false, requireFinancialClassReview: false },
    decisionAuthorities: [
      { id: 'default-decision-accept', decision: 'Program acceptance', role: 'Program Administrator', independentReview: false },
    ],
    simulationChecks: sharedSimulationChecks,
    validationFindings: sharedFindings,
  };
}

function lookup(lookTypeId: string, code: string, label: string, sortOrder: number): LookupValue {
  return { id: `lv-${lookTypeId}-${code}`, lookTypeId, code, label, sortOrder, active: true };
}

function severity(index: number): Severity {
  return (['normal', 'important', 'urgent', 'critical', 'informational'] as Severity[])[index % 5];
}

function addHours(index: number): string {
  const date = new Date(demoNow);
  date.setHours(date.getHours() + (index % 12), (index * 7) % 60);
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
}

function timeLabel(index: number): string {
  return `${8 + (index % 8)}:${index % 2 ? '30' : '00'} ${index % 8 > 3 ? 'PM' : 'AM'}`;
}

function humanize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
