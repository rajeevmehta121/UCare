import { NgFor, NgIf, TitleCasePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AccessDecision, IntakeConfigurationState, IntakeDuplicateRule, IntakeRequiredDocument, IntakeRoutingBundle, IntakeStagePolicy } from '../../domain';

@Component({
  selector: 'cp-intake-configuration-panel',
  imports: [NgFor, NgIf, TitleCasePipe],
  styles: [`
    :host { display: block; }
    .intake-config-shell {
      display: grid;
      gap: 8px;
      margin-bottom: 8px;
    }
    .config-card {
      min-width: 0;
      border: 1px solid #d7e1ee;
      border-radius: 8px;
      background: #fff;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);
    }
    .config-header {
      display: flex;
      justify-content: space-between;
      align-items: start;
      gap: 12px;
      padding: 12px;
      border-bottom: 1px solid #e7edf4;
      background: #fbfcfe;
    }
    .config-header-copy {
      min-width: 0;
      display: grid;
      gap: 3px;
    }
    .config-header-copy strong {
      color: #18283a;
      font-size: 15px;
      line-height: 1.2;
    }
    .config-header-copy span,
    .config-header-copy small,
    .config-section-header span,
    .config-section-header small,
    .config-row small,
    .config-summary-list span,
    .config-note,
    .config-inline-hint {
      color: #61758a;
      font-size: 11px;
    }
    .config-header-actions,
    .config-row-actions {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }
    .config-header-actions button,
    .config-row-actions button {
      height: 28px;
      border: 1px solid #d7e1ee;
      border-radius: 6px;
      background: #fff;
      color: #203247;
      padding: 0 10px;
      font: inherit;
      cursor: pointer;
    }
    .config-header-actions button.primary,
    .config-row-actions button.primary {
      border-color: #245b8f;
      background: #245b8f;
      color: #fff;
    }
    .config-header-actions button:disabled,
    .config-row-actions button:disabled {
      opacity: .55;
      cursor: not-allowed;
    }
    .config-layout {
      display: grid;
      grid-template-columns: minmax(0, 1.15fr) minmax(320px, .85fr);
      gap: 8px;
    }
    .config-breadcrumb {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      padding: 0 12px 12px;
    }
    .config-breadcrumb button {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 30px;
      border: 1px solid #d7e1ee;
      border-radius: 999px;
      background: #fff;
      color: #526477;
      padding: 0 10px;
      font: inherit;
      cursor: pointer;
    }
    .config-breadcrumb button.active {
      border-color: #245b8f;
      background: #eef5fc;
      color: #18354d;
      font-weight: 700;
    }
    .config-breadcrumb button span {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 18px;
      height: 18px;
      border-radius: 999px;
      background: #eff4f9;
      color: #61758a;
      font-size: 10px;
      font-weight: 800;
    }
    .config-breadcrumb button.active span {
      background: #245b8f;
      color: #fff;
    }
    .config-breadcrumb-separator {
      color: #9aabbd;
      font-size: 11px;
      font-weight: 700;
    }
    .config-active-summary {
      display: grid;
      grid-template-columns: minmax(260px, 1.35fr) repeat(3, minmax(140px, .8fr));
      gap: 8px;
      padding: 0 12px 12px;
    }
    .config-active-card {
      min-width: 0;
      border: 1px solid #d7e1ee;
      border-radius: 8px;
      background: #fff;
      padding: 8px 10px;
      display: grid;
      gap: 2px;
    }
    .config-active-card.primary {
      border-color: #9bb9d6;
      background: linear-gradient(180deg, #fbfdff 0%, #f4f8fd 100%);
    }
    .config-active-card span {
      color: #61758a;
      font-size: 10px;
      text-transform: uppercase;
      font-weight: 700;
      letter-spacing: .04em;
    }
    .config-active-card strong {
      color: #203247;
      font-size: 14px;
      line-height: 1.15;
    }
    .config-active-card small {
      color: #61758a;
      font-size: 11px;
      line-height: 1.35;
    }
    .config-column {
      display: grid;
      gap: 8px;
      min-width: 0;
    }
    .config-section {
      min-width: 0;
      border: 1px solid #d7e1ee;
      border-radius: 8px;
      background: #fff;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);
    }
    .config-section.active-section {
      border-color: #9bb9d6;
      box-shadow: 0 8px 20px rgba(36, 91, 143, 0.08);
    }
    .config-section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      min-height: 40px;
      padding: 0 12px;
      border-bottom: 1px solid #e7edf4;
      background: #fbfcfe;
    }
    .config-section-header b {
      color: #203247;
      font-size: 13px;
    }
    .config-section-header .section-kicker {
      color: #245b8f;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: .05em;
      text-transform: uppercase;
    }
    .config-section-body {
      padding: 8px 12px 12px;
      display: grid;
      gap: 6px;
    }
    .config-row {
      display: grid;
      gap: 3px;
      padding: 8px 0;
      border-bottom: 1px solid #e7edf4;
    }
    .config-row-top {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto auto;
      gap: 8px;
      align-items: center;
    }
    .config-row-top.tight {
      grid-template-columns: minmax(0, 1fr) auto;
    }
    .config-row-title {
      min-width: 0;
      display: grid;
      gap: 2px;
    }
    .config-row-title strong,
    .config-summary-list strong {
      color: #203247;
      font-size: 13px;
    }
    .config-tag {
      display: inline-flex;
      align-items: center;
      min-height: 22px;
      border: 1px solid #d7e1ee;
      border-radius: 999px;
      background: #fbfdff;
      color: #526477;
      padding: 0 8px;
      font-size: 10px;
      font-weight: 700;
    }
    .config-tag.good {
      border-color: #b7e3d8;
      background: #f0fdf8;
      color: #16624a;
    }
    .config-tag.warn {
      border-color: #f2d59a;
      background: #fff9eb;
      color: #8a5a00;
    }
    .config-tag.danger {
      border-color: #f4c7c3;
      background: #fff5f4;
      color: #b42318;
    }
    .config-summary-list {
      display: grid;
      gap: 6px;
    }
    .config-summary-list div {
      display: grid;
      gap: 2px;
      border-bottom: 1px solid #e7edf4;
      padding-bottom: 6px;
    }
    .config-pass-grid {
      display: grid;
      gap: 6px;
    }
    .config-section-stack {
      display: grid;
      gap: 2px;
    }
    .config-inline-hint {
      padding-bottom: 4px;
    }
    @media (max-width: 1100px) {
      .config-active-summary,
      .config-layout {
        grid-template-columns: 1fr;
      }
    }
  `],
  template: `
    <section class="intake-config-shell" *ngIf="state as config">
      <article class="config-card">
        <div class="config-header">
          <div class="config-header-copy">
            <strong>Intake Configuration</strong>
            <span>{{ config.facilityTypeLabel }} · {{ config.intakeTemplate }}</span>
            <small>Define what this facility accepts, what must be collected, who owns each stage, and when intake is publishable for operations.</small>
          </div>
          <div class="config-header-actions">
            <button type="button" (click)="validate.emit()" [disabled]="!access.allowed">Validate</button>
            <button type="button" class="primary" (click)="publish.emit()" [disabled]="!canPublish(config)">Publish</button>
          </div>
        </div>

        <div class="config-breadcrumb">
          <ng-container *ngFor="let step of steps; let last = last">
            <button type="button" [class.active]="activeStep === step.id" (click)="activeStep = step.id">
              <span>{{ step.order }}</span>
              {{ step.label }}
            </button>
            <small class="config-breadcrumb-separator" *ngIf="!last">/</small>
          </ng-container>
        </div>

        <div class="config-active-summary">
          <div class="config-active-card primary">
            <span>Current step</span>
            <strong>{{ activeStepMeta().title }}</strong>
            <small>{{ activeStepMeta().description }}</small>
          </div>
          <div class="config-active-card" *ngFor="let metric of activeStepMetrics(config)">
            <span>{{ metric.label }}</span>
            <strong>{{ metric.value }}</strong>
            <small>{{ metric.detail }}</small>
          </div>
        </div>
      </article>

      <div class="config-layout">
        <div class="config-column" *ngIf="activeStep === 'profile'">
          <article class="config-section active-section">
            <div class="config-section-header">
              <div class="config-section-stack">
                <span class="section-kicker">Step 1</span>
                <b>What This Facility Requires</b>
              </div>
              <span>template-defined intake profile</span>
            </div>
            <div class="config-section-body">
              <div class="config-row" *ngFor="let section of config.requiredSections">
                <div class="config-row-top tight">
                  <div class="config-row-title">
                    <strong>{{ section.label }}</strong>
                    <small>{{ section.applicability }}</small>
                  </div>
                  <span class="config-tag" [class.good]="section.required">{{ section.required ? 'Required' : 'Optional' }}</span>
                </div>
              </div>
            </div>
          </article>
        </div>

        <div class="config-column" *ngIf="activeStep === 'sources'">
          <article class="config-section active-section">
            <div class="config-section-header">
              <div class="config-section-stack">
                <span class="section-kicker">Step 2</span>
                <b>Intake Sources</b>
              </div>
              <span>how new intake can start for this facility</span>
            </div>
            <div class="config-section-body">
              <small class="config-inline-hint">An intake source is a path that can create a new intake for this facility, such as walk-in, hospital discharge, family inquiry, or payer authorization. "Active" means staff are allowed to use that source.</small>
              <div class="config-row" *ngFor="let channel of config.referralChannels">
                <div class="config-row-top">
                  <div class="config-row-title">
                    <strong>{{ channel.name }}</strong>
                    <small>{{ channel.intakeOwnerRole }}</small>
                  </div>
                  <span class="config-tag">{{ channel.slaHours }}h SLA</span>
                  <div class="config-row-actions">
                    <button type="button" (click)="toggleChannel.emit(channel.id)" [disabled]="!access.allowed">
                      {{ channel.enabled ? 'Enabled' : 'Disabled' }}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>

        <div class="config-column" *ngIf="activeStep === 'evidence'">
          <article class="config-section active-section">
            <div class="config-section-header">
              <div class="config-section-stack">
                <span class="section-kicker">Step 3</span>
                <b>Required Evidence</b>
              </div>
              <span>what blocks movement</span>
            </div>
            <div class="config-section-body">
              <div class="config-row" *ngFor="let document of config.requiredDocuments">
                <div class="config-row-top">
                  <div class="config-row-title">
                    <strong>{{ document.name }}</strong>
                    <small>{{ document.stage | titlecase }} · {{ document.source | titlecase }}</small>
                  </div>
                  <span class="config-tag" [class.good]="document.required">{{ document.required ? 'Required' : 'Optional' }}</span>
                  <div class="config-row-actions">
                    <button type="button" (click)="toggleDocument.emit(document.id)" [disabled]="!access.allowed">
                      {{ document.required ? 'Required' : 'Optional' }}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>

        <div class="config-column" *ngIf="activeStep === 'movement'">
          <article class="config-section active-section">
            <div class="config-section-header">
              <div class="config-section-stack">
                <span class="section-kicker">Step 4</span>
                <b>Movement Controls</b>
              </div>
              <span>duplicate checks and stage ownership</span>
            </div>
            <div class="config-section-body">
              <div class="config-row" *ngFor="let rule of config.duplicateRules">
                <div class="config-row-top">
                  <div class="config-row-title">
                    <strong>{{ rule.label }}</strong>
                    <small>{{ rule.threshold }}</small>
                  </div>
                  <span class="config-tag" [class.warn]="rule.threshold === 'review'" [class.danger]="rule.threshold === 'hard-stop'">{{ rule.threshold }}</span>
                  <div class="config-row-actions">
                    <button type="button" (click)="toggleDuplicateRule.emit(rule.id)" [disabled]="!access.allowed">
                      {{ rule.enabled ? 'On' : 'Off' }}
                    </button>
                  </div>
                </div>
              </div>

              <div class="config-row" *ngFor="let policy of config.stagePolicies">
                <div class="config-row-top">
                  <div class="config-row-title">
                    <strong>{{ policy.stage }}</strong>
                    <small>{{ policy.ownerRole }} · {{ policy.maxAgeHours }}h aging</small>
                  </div>
                  <span class="config-tag">{{ policy.autoAdvance ? 'Auto' : 'Manual' }}</span>
                  <div class="config-row-actions">
                    <button type="button" (click)="toggleStageAutoAdvance.emit(policy.id)" [disabled]="!access.allowed">
                      {{ policy.autoAdvance ? 'Auto' : 'Manual' }}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <article class="config-section active-section">
            <div class="config-section-header">
              <div class="config-section-stack">
                <span class="section-kicker">Step 4</span>
                <b>Eligibility, Waitlist, and Enrollment</b>
              </div>
              <span>how cases become active</span>
            </div>
            <div class="config-section-body">
              <div class="config-summary-list">
                <div>
                  <strong>Waitlist prioritization</strong>
                  <span>{{ config.waitlistPolicy.prioritizationModel }}</span>
                  <span>{{ config.waitlistPolicy.holdDays }} day hold · {{ config.waitlistPolicy.overbookPercentage }}% overbook ceiling</span>
                </div>
                <div>
                  <strong>Enrollment gate</strong>
                  <span>Revalidation {{ config.enrollmentPolicy.revalidateBeforeEnrollment ? 'required' : 'not required' }}</span>
                  <span>Clinical approval {{ config.enrollmentPolicy.requireClinicalApproval ? 'required' : 'optional' }} · Financial review {{ config.enrollmentPolicy.requireFinancialClassReview ? 'required' : 'optional' }}</span>
                </div>
                <div *ngFor="let authority of config.decisionAuthorities">
                  <strong>{{ authority.decision }}</strong>
                  <span>{{ authority.role }}</span>
                  <span>{{ authority.independentReview ? 'Independent review required' : 'Direct authority allowed' }}</span>
                </div>
              </div>
            </div>
          </article>

          <article class="config-section active-section">
            <div class="config-section-header">
              <div class="config-section-stack">
                <span class="section-kicker">Step 4</span>
                <b>Routing and Escalation</b>
              </div>
              <span>who gets pulled in when something is missing</span>
            </div>
            <div class="config-section-body">
              <div class="config-row" *ngFor="let bundle of config.routingBundles">
                <div class="config-row-top tight">
                  <div class="config-row-title">
                    <strong>{{ bundle.trigger }}</strong>
                    <small>{{ bundle.roles.join(', ') }}</small>
                  </div>
                  <span class="config-tag">{{ bundle.escalationHours }}h</span>
                </div>
              </div>
            </div>
          </article>
        </div>

        <div class="config-column" *ngIf="activeStep === 'publish'">
          <article class="config-section active-section">
            <div class="config-section-header">
              <div class="config-section-stack">
                <span class="section-kicker">Step 5</span>
                <b>Governance Readiness</b>
              </div>
              <span>validation, simulation, and permissions</span>
            </div>
            <div class="config-section-body">
              <div class="config-pass-grid">
                <div class="config-row" *ngFor="let finding of config.validationFindings">
                  <div class="config-row-top tight">
                    <div class="config-row-title">
                      <strong>{{ finding.label }}</strong>
                    </div>
                    <span class="config-tag" [class.good]="finding.resolved" [class.warn]="!finding.resolved && finding.severity === 'important'" [class.danger]="!finding.resolved && finding.severity === 'urgent'">{{ finding.resolved ? 'Resolved' : finding.severity }}</span>
                  </div>
                </div>

                <div class="config-row" *ngFor="let check of config.simulationChecks">
                  <div class="config-row-top tight">
                    <div class="config-row-title">
                      <strong>{{ check.name }}</strong>
                      <small>{{ check.detail }}</small>
                    </div>
                    <span class="config-tag" [class.good]="check.status === 'ready'" [class.warn]="check.status === 'warning'" [class.danger]="check.status === 'blocked'">{{ check.status }}</span>
                  </div>
                </div>

                <div class="config-row" *ngFor="let pass of reviewPasses(config)">
                  <div class="config-row-top tight">
                    <div class="config-row-title">
                      <strong>{{ pass.name }}</strong>
                      <small>{{ pass.detail }}</small>
                    </div>
                    <span class="config-tag" [class.good]="pass.status === 'ready'" [class.warn]="pass.status === 'warning'" [class.danger]="pass.status === 'blocked'">{{ pass.status }}</span>
                  </div>
                </div>
              </div>
              <small class="config-note">{{ access.allowed ? access.permissionCode + ' allowed in current scope' : access.denialReason }}</small>
            </div>
          </article>

          <article class="config-section active-section">
            <div class="config-section-header">
              <div class="config-section-stack">
                <span class="section-kicker">Published output</span>
                <b>Effective Summary</b>
              </div>
              <span>what operations will experience</span>
            </div>
            <div class="config-section-body">
              <div class="config-summary-list">
                <div *ngFor="let item of config.effectiveSummary">
                  <span>{{ item }}</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  `,
})
export class IntakeConfigurationPanelComponent {
  activeStep: 'profile' | 'sources' | 'evidence' | 'movement' | 'publish' = 'profile';
  readonly steps = [
    { id: 'profile' as const, order: 1, label: 'Profile' },
    { id: 'sources' as const, order: 2, label: 'Sources' },
    { id: 'evidence' as const, order: 3, label: 'Evidence' },
    { id: 'movement' as const, order: 4, label: 'Movement' },
    { id: 'publish' as const, order: 5, label: 'Publish' },
  ];

  @Input() state?: IntakeConfigurationState;
  @Input({ required: true }) access!: AccessDecision;
  @Input({ required: true }) publishAccess!: AccessDecision;
  @Output() toggleChannel = new EventEmitter<string>();
  @Output() toggleDocument = new EventEmitter<string>();
  @Output() toggleDuplicateRule = new EventEmitter<string>();
  @Output() toggleStageAutoAdvance = new EventEmitter<string>();
  @Output() validate = new EventEmitter<void>();
  @Output() publish = new EventEmitter<void>();

  enabledChannels(config: IntakeConfigurationState): number {
    return config.referralChannels.filter((item) => item.enabled).length;
  }

  requiredDocuments(config: IntakeConfigurationState): number {
    return config.requiredDocuments.filter((item) => item.required).length;
  }

  enabledDuplicateRules(config: IntakeConfigurationState): number {
    return config.duplicateRules.filter((item) => item.enabled).length;
  }

  escalatedBundles(config: IntakeConfigurationState): number {
    return config.routingBundles.filter((item) => item.escalationHours <= 4).length;
  }

  canPublish(config: IntakeConfigurationState): boolean {
    return config.moduleStatus === 'validated' && this.publishAccess.allowed;
  }

  publishStateLabel(config: IntakeConfigurationState): string {
    if (config.moduleStatus === 'published') return 'Published and available to operations';
    if (config.moduleStatus === 'validated') return 'Ready to publish';
    return 'Still requires review before publish';
  }

  reviewPasses(config: IntakeConfigurationState): { name: string; status: 'ready' | 'warning' | 'blocked'; detail: string }[] {
    const unresolved = config.validationFindings.filter((item) => !item.resolved).length;
    return [
      { name: 'UI', status: 'ready', detail: 'Compact workspace sections stay facility-type specific.' },
      { name: 'UX', status: config.routingBundles.length >= 2 ? 'ready' : 'warning', detail: 'Routing, escalation, and next-owner behavior are explicit.' },
      { name: 'Ease of use', status: config.requiredSections.length >= 4 ? 'ready' : 'warning', detail: 'Template-defined sections prevent irrelevant intake prompts.' },
      { name: 'Validation', status: unresolved === 0 ? 'ready' : 'blocked', detail: `${unresolved} unresolved governance finding${unresolved === 1 ? '' : 's'} remain.` },
      { name: 'Security and permissions', status: this.publishAccess.allowed ? 'ready' : 'warning', detail: this.publishAccess.allowed ? 'Publish authority is available in current tenant scope.' : this.publishAccess.denialReason ?? 'Configuration publish permission is missing.' },
    ];
  }

  activeStepMeta(): { title: string; description: string } {
    switch (this.activeStep) {
      case 'profile':
        return { title: 'Facility Profile', description: 'Choose the intake shape and required sections for this facility type.' };
      case 'sources':
        return { title: 'Referral Sources', description: 'Enable entry channels, service levels, and intake ownership.' };
      case 'evidence':
        return { title: 'Evidence Gates', description: 'Define the documents and proof points that block movement when missing.' };
      case 'movement':
        return { title: 'Movement Rules', description: 'Control duplicate handling, stage aging, routing, and decision ownership.' };
      case 'publish':
        return { title: 'Publish Readiness', description: 'Validate governance, simulation results, permissions, and effective output.' };
    }
  }

  activeStepMetrics(config: IntakeConfigurationState): { label: string; value: string; detail: string }[] {
    switch (this.activeStep) {
      case 'profile':
        return [
          { label: 'Required sections', value: String(config.requiredSections.filter((item) => item.required).length), detail: `${config.requiredSections.length} configured sections` },
          { label: 'Template', value: config.intakeTemplate, detail: config.facilityTypeLabel },
          { label: 'Status', value: config.moduleStatus, detail: this.publishStateLabel(config) },
        ];
      case 'sources':
        return [
          { label: 'Active intake sources', value: String(this.enabledChannels(config)), detail: `${config.referralChannels.length} configured sources` },
          { label: 'Fastest SLA', value: `${Math.min(...config.referralChannels.map((item) => item.slaHours))}h`, detail: 'shortest response target' },
          { label: 'Ownership roles', value: String(new Set(config.referralChannels.map((item) => item.intakeOwnerRole)).size), detail: 'intake owner assignments' },
        ];
      case 'evidence':
        return [
          { label: 'Required evidence', value: String(this.requiredDocuments(config)), detail: 'items block progression' },
          { label: 'Referral-stage docs', value: String(config.requiredDocuments.filter((item) => item.stage === 'referral').length), detail: 'captured before review' },
          { label: 'Enrollment-stage docs', value: String(config.requiredDocuments.filter((item) => item.stage === 'enrollment').length), detail: 'captured before activation' },
        ];
      case 'movement':
        return [
          { label: 'Duplicate controls', value: String(this.enabledDuplicateRules(config)), detail: 'active overlap protections' },
          { label: 'Stage policies', value: String(config.stagePolicies.length), detail: 'aging and auto-advance rules' },
          { label: 'Escalation bundles', value: String(config.routingBundles.length), detail: 'routing and escalation paths' },
        ];
      case 'publish':
        return [
          { label: 'Unresolved findings', value: String(config.validationFindings.filter((item) => !item.resolved).length), detail: 'must be cleared before publish' },
          { label: 'Simulation checks', value: String(config.simulationChecks.length), detail: 'behavioral readiness checks' },
          { label: 'Security scope', value: this.publishAccess.allowed ? 'Ready' : 'Blocked', detail: this.publishAccess.allowed ? 'publish authority available' : (this.publishAccess.denialReason ?? 'publish authority missing') },
        ];
    }
  }
}
