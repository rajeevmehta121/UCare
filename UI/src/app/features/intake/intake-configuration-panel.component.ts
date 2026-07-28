import { NgClass, NgFor, NgIf, TitleCasePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AccessDecision, IntakeConfigurationState } from '../../domain';

@Component({
  selector: 'cp-intake-configuration-panel',
  imports: [NgClass, NgFor, NgIf, TitleCasePipe],
  styles: [`
    :host { display: block; }

    .workflow-shell {
      display: grid;
      grid-template-columns: 240px minmax(0, 1fr) 320px;
      gap: 8px;
      margin-bottom: 8px;
    }

    .workflow-panel {
      min-width: 0;
      border: 1px solid #d7e1ee;
      border-radius: 8px;
      background: linear-gradient(180deg, #ffffff 0%, #fcfdff 100%);
      box-shadow: 0 6px 18px rgba(15, 23, 42, 0.05);
      overflow: hidden;
    }

    .panel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      min-height: 36px;
      padding: 0 10px;
      border-bottom: 1px solid #e7edf4;
      background: linear-gradient(180deg, #fbfcfe 0%, #f6f9fc 100%);
    }

    .panel-header b {
      color: #203247;
      font-size: 13px;
    }

    .panel-header span,
    .panel-header small,
    .muted,
    .step-item p,
    .task-card p,
    .task-card small,
    .summary-row small,
    .summary-row span {
      color: #61758a;
      font-size: 11px;
    }

    .panel-body {
      padding: 10px;
      display: grid;
      gap: 8px;
    }

    .step-list {
      display: grid;
      gap: 6px;
    }

    .step-item {
      width: 100%;
      border: 1px solid #d7e1ee;
      border-radius: 8px;
      background: linear-gradient(180deg, #ffffff 0%, #fafcff 100%);
      padding: 9px 10px;
      text-align: left;
      cursor: pointer;
      display: grid;
      gap: 4px;
      transition: border-color .15s ease, background .15s ease, transform .15s ease, box-shadow .15s ease;
    }

    .step-item:hover {
      border-color: #bfd2e7;
      background: #f8fbff;
      transform: translateY(-1px);
      box-shadow: 0 8px 18px rgba(36, 91, 143, 0.08);
    }

    .step-item.active {
      border-color: #9ec2e7;
      background: linear-gradient(180deg, #f7fbff 0%, #eef6ff 100%);
      box-shadow: inset 3px 0 0 #245b8f;
    }

    .step-item strong,
    .task-card strong,
    .summary-row strong {
      color: #203247;
      font-size: 13px;
    }

    .workflow-steps,
    .inline-metrics,
    .action-row {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      align-items: center;
    }

    .workflow-step,
    .mini-stat,
    .status-chip {
      display: inline-flex;
      align-items: center;
      min-height: 22px;
      padding: 0 8px;
      border: 1px solid #d7e1ee;
      border-radius: 999px;
      background: linear-gradient(180deg, #fbfdff 0%, #f4f8fc 100%);
      color: #526477;
      font-size: 10px;
      font-weight: 700;
    }

    .workflow-step.active {
      border-color: #245b8f;
      background: linear-gradient(180deg, #eef5fc 0%, #e5f0fb 100%);
      color: #1c3f60;
    }

    .workflow-step.done {
      border-color: #b7e3d8;
      background: linear-gradient(180deg, #f0fdf8 0%, #e8fbf2 100%);
      color: #16624a;
    }

    .status-chip.good {
      border-color: #b7e3d8;
      background: linear-gradient(180deg, #f0fdf8 0%, #e8fbf2 100%);
      color: #16624a;
    }

    .status-chip.warn {
      border-color: #f2d59a;
      background: linear-gradient(180deg, #fff9eb 0%, #fff4d8 100%);
      color: #8a5a00;
    }

    .status-chip.danger {
      border-color: #f4c7c3;
      background: linear-gradient(180deg, #fff5f4 0%, #ffeceb 100%);
      color: #b42318;
    }

    .task-card,
    .drawer-card,
    .ai-card {
      border: 1px solid #d7e1ee;
      border-radius: 8px;
      background: linear-gradient(180deg, #ffffff 0%, #fafcff 100%);
      padding: 10px;
      display: grid;
      gap: 6px;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.8);
    }

    .task-card h4,
    .drawer-card h4,
    .ai-card h4 {
      margin: 0;
      color: #18283a;
      font-size: 15px;
      line-height: 1.2;
    }

    .kicker {
      color: #245b8f;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: .05em;
      text-transform: uppercase;
    }

    .task-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 12px;
    }

    .task-table th,
    .task-table td {
      padding: 8px 6px;
      border-bottom: 1px solid #e7edf4;
      text-align: left;
      vertical-align: top;
    }

    .task-table th {
      color: #61758a;
      font-size: 10px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: .04em;
      background: linear-gradient(180deg, #fbfcff 0%, #f4f8fc 100%);
    }

    .task-table tr:last-child td { border-bottom: 0; }

    .banner {
      display: grid;
      gap: 3px;
      padding: 8px 10px;
      border: 1px solid #d7e1ee;
      border-radius: 8px;
      background: linear-gradient(180deg, #fbfdff 0%, #f4f8fc 100%);
    }

    .banner strong {
      color: #203247;
      font-size: 12px;
    }

    .banner span {
      color: #61758a;
      font-size: 11px;
      line-height: 1.35;
    }

    .banner.good {
      border-color: #b7e3d8;
      background: linear-gradient(180deg, #f0fdf8 0%, #e8fbf2 100%);
    }

    .banner.warn {
      border-color: #f2d59a;
      background: linear-gradient(180deg, #fff9eb 0%, #fff4d8 100%);
    }

    .action-row button {
      height: 28px;
      border: 1px solid #d7e1ee;
      border-radius: 6px;
      background: linear-gradient(180deg, #ffffff 0%, #f4f8fc 100%);
      color: #203247;
      padding: 0 10px;
      font: inherit;
      font-size: 11px;
      cursor: pointer;
      transition: border-color .15s ease, background .15s ease, transform .15s ease, box-shadow .15s ease;
    }

    .action-row button:hover:not(:disabled) {
      border-color: #b7c9dc;
      background: linear-gradient(180deg, #ffffff 0%, #eef4fa 100%);
      transform: translateY(-1px);
    }

    .action-row button.primary {
      border-color: #245b8f;
      background: linear-gradient(180deg, #2c6398 0%, #245b8f 100%);
      color: #fff;
      box-shadow: 0 8px 18px rgba(36, 91, 143, 0.18);
    }

    .action-row button:disabled {
      opacity: .55;
      cursor: not-allowed;
    }

    .summary-list,
    .finding-list {
      display: grid;
      gap: 6px;
    }

    .summary-row,
    .finding-row {
      display: grid;
      gap: 2px;
      border-bottom: 1px solid #e7edf4;
      padding-bottom: 6px;
    }

    .finding-row {
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 8px;
      align-items: center;
    }

    .ai-card {
      border-color: #d6e4f7;
      background: linear-gradient(180deg, #f9fbff 0%, #eef5fe 100%);
    }

    .ai-card ul {
      margin: 0;
      padding-left: 16px;
      color: #61758a;
      font-size: 11px;
      line-height: 1.45;
    }

    .drawer-note {
      color: #61758a;
      font-size: 11px;
      line-height: 1.45;
    }

    .micro-list {
      display: grid;
      gap: 4px;
    }

    .micro-list div {
      display: grid;
      gap: 2px;
      border-bottom: 1px solid #e7edf4;
      padding-bottom: 5px;
    }

    .micro-list div:last-child {
      border-bottom: 0;
      padding-bottom: 0;
    }

    .micro-list strong {
      color: #203247;
      font-size: 12px;
    }

    .micro-list span {
      color: #61758a;
      font-size: 11px;
      line-height: 1.35;
    }

    @media (max-width: 1180px) {
      .workflow-shell {
        grid-template-columns: 220px minmax(0, 1fr);
      }

      .drawer-column {
        grid-column: 1 / -1;
      }
    }

    @media (max-width: 900px) {
      .workflow-shell {
        grid-template-columns: 1fr;
      }
    }
  `],
  template: `
    <section class="workflow-shell" *ngIf="state as config">
      <article class="workflow-panel">
        <header class="panel-header">
          <b>Facility Draft Steps</b>
          <span>{{ config.facilityTypeLabel }}</span>
        </header>
        <div class="panel-body">
          <div class="step-list">
            <button
              *ngFor="let step of steps"
              type="button"
              class="step-item"
              [class.active]="activeStep === step.id"
              (click)="activeStep = step.id"
            >
              <strong>{{ step.order }}. {{ step.label }}</strong>
              <p>{{ step.description }}</p>
            </button>
          </div>
        </div>
      </article>

      <article class="workflow-panel">
        <header class="panel-header">
          <b>Facility Draft Editor</b>
          <span>{{ config.intakeTemplate }} · {{ config.moduleStatus }}</span>
        </header>
        <div class="panel-body">
          <div class="workflow-steps">
            <span class="workflow-step" *ngFor="let step of steps" [class.active]="activeStep === step.id" [class.done]="isStepDone(step.id, config)">{{ step.label }}</span>
          </div>

          <div class="banner" [ngClass]="config.moduleStatus === 'published' ? 'good' : unresolvedFindings(config) ? 'warn' : 'good'">
            <strong>{{ uxBannerTitle(config) }}</strong>
            <span>{{ uxBannerText(config) }}</span>
          </div>

          <div class="task-card">
            <div class="kicker">Local facility draft</div>
            <h4>{{ activeStepMeta().title }}</h4>
            <p>{{ activeStepMeta().description }}</p>
            <div class="inline-metrics">
              <span class="mini-stat"><strong>{{ config.draftOrigin === 'blank' ? 'blank' : 'template' }}</strong> origin</span>
              <span class="mini-stat"><strong>v{{ config.draftVersion }}</strong> draft</span>
              <span class="mini-stat"><strong>{{ activeStepMetrics(config)[0].value }}</strong> {{ activeStepMetrics(config)[0].label }}</span>
              <span class="mini-stat" *ngIf="activeStepMetrics(config)[1]"><strong>{{ activeStepMetrics(config)[1].value }}</strong> {{ activeStepMetrics(config)[1].label }}</span>
              <span class="mini-stat" *ngIf="activeStepMetrics(config)[2]"><strong>{{ activeStepMetrics(config)[2].value }}</strong> {{ activeStepMetrics(config)[2].label }}</span>
            </div>
            <div class="micro-list">
              <div>
                <strong>Draft scope</strong>
                <span>{{ config.facilityTypeLabel }} · facility-local intake governance</span>
              </div>
              <div>
                <strong>Runtime impact</strong>
                <span>{{ config.moduleStatus === 'published' ? 'This intake version is already live.' : 'Operations continue to use the last published version until this draft is published.' }}</span>
              </div>
            </div>
          </div>

          <div class="task-card" *ngIf="activeStep === 'profile'">
            <h4>Required sections for this facility type</h4>
            <table class="task-table">
              <thead><tr><th>Section</th><th>Applicability</th><th>Requirement</th></tr></thead>
              <tbody>
                <tr *ngFor="let section of config.requiredSections">
                  <td><strong>{{ section.label }}</strong></td>
                  <td>{{ section.applicability }}</td>
                  <td><span class="status-chip" [ngClass]="section.required ? 'good' : 'warn'">{{ section.required ? 'Required' : 'Optional' }}</span></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="task-card" *ngIf="activeStep === 'sources'">
            <h4>Active intake sources</h4>
            <table class="task-table">
              <thead><tr><th>Source</th><th>Owner</th><th>SLA</th><th>Action</th></tr></thead>
              <tbody>
                <tr *ngFor="let channel of config.referralChannels">
                  <td><strong>{{ channel.name }}</strong></td>
                  <td>{{ channel.intakeOwnerRole }}</td>
                  <td>{{ channel.slaHours }}h</td>
                  <td>
                    <button type="button" (click)="toggleChannel.emit(channel.id)" [disabled]="!access.allowed">
                      {{ channel.enabled ? 'Enabled' : 'Disabled' }}
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="task-card" *ngIf="activeStep === 'evidence'">
            <h4>Required evidence rules</h4>
            <table class="task-table">
              <thead><tr><th>Evidence</th><th>Stage</th><th>Source</th><th>Requirement</th><th>Action</th></tr></thead>
              <tbody>
                <tr *ngFor="let document of config.requiredDocuments">
                  <td><strong>{{ document.name }}</strong></td>
                  <td>{{ document.stage | titlecase }}</td>
                  <td>{{ document.source | titlecase }}</td>
                  <td><span class="status-chip" [ngClass]="document.required ? 'good' : 'warn'">{{ document.required ? 'Required' : 'Optional' }}</span></td>
                  <td>
                    <button type="button" (click)="toggleDocument.emit(document.id)" [disabled]="!access.allowed">
                      {{ document.required ? 'Make Optional' : 'Make Required' }}
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="task-card" *ngIf="activeStep === 'movement'">
            <h4>Movement, duplicate, and routing rules</h4>
            <table class="task-table">
              <thead><tr><th>Rule</th><th>Setting</th><th>Effect</th><th>Action</th></tr></thead>
              <tbody>
                <tr *ngFor="let rule of config.duplicateRules">
                  <td><strong>{{ rule.label }}</strong></td>
                  <td>{{ rule.threshold }}</td>
                  <td>{{ rule.enabled ? 'Active in local draft' : 'Disabled in local draft' }}</td>
                  <td><button type="button" (click)="toggleDuplicateRule.emit(rule.id)" [disabled]="!access.allowed">{{ rule.enabled ? 'Disable' : 'Enable' }}</button></td>
                </tr>
                <tr *ngFor="let policy of config.stagePolicies">
                  <td><strong>{{ policy.stage }}</strong></td>
                  <td>{{ policy.ownerRole }} · {{ policy.maxAgeHours }}h</td>
                  <td>{{ policy.autoAdvance ? 'Auto advance' : 'Manual progression' }}</td>
                  <td><button type="button" (click)="toggleStageAutoAdvance.emit(policy.id)" [disabled]="!access.allowed">{{ policy.autoAdvance ? 'Manual' : 'Auto' }}</button></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="task-card" *ngIf="activeStep === 'publish'">
            <h4>Validate and publish local version</h4>
            <div class="finding-list">
              <div class="finding-row" *ngFor="let finding of config.validationFindings">
                <span>{{ finding.label }}</span>
                <strong class="status-chip" [ngClass]="finding.resolved ? 'good' : finding.severity === 'urgent' || finding.severity === 'critical' ? 'danger' : 'warn'">{{ finding.resolved ? 'Resolved' : finding.severity }}</strong>
              </div>
            </div>
            <div class="action-row">
              <button type="button" (click)="validate.emit()" [disabled]="!access.allowed">Validate</button>
              <button type="button" class="primary" (click)="publish.emit()" [disabled]="!canPublish(config)">Publish Facility Version</button>
            </div>
            <small class="drawer-note" *ngIf="!canPublish(config)">Publish requires a validated draft and current publish authority.</small>
          </div>
        </div>
      </article>

      <article class="workflow-panel drawer-column">
        <header class="panel-header">
          <b>Detail Drawer</b>
          <small>Secondary detail only</small>
        </header>
        <div class="panel-body" *ngIf="state as config">
          <div class="drawer-card">
            <h4>Lineage and effective behavior</h4>
            <div class="summary-list">
              <div class="summary-row">
                <strong>Editing target</strong>
                <span>Facility-owned intake draft for {{ config.facilityTypeLabel }}</span>
              </div>
              <div class="summary-row">
                <strong>Template lineage</strong>
                <span>{{ config.sourceTemplateId ? config.intakeTemplate : 'Blank facility-authored draft' }}</span>
              </div>
              <div class="summary-row">
                <strong>Publish state</strong>
                <span>{{ publishStateLabel(config) }}</span>
              </div>
              <div class="summary-row">
                <strong>Draft origin</strong>
                <span>{{ config.draftOrigin === 'blank' ? 'Started from blank intake draft' : 'Imported from server template and then customized locally' }}</span>
              </div>
            </div>
          </div>

          <div class="ai-card">
            <h4>AI editing assist</h4>
            <ul>
              <li *ngIf="activeStep === 'profile'">Suggests which sections are likely unnecessary for this facility type and which should move earlier.</li>
              <li *ngIf="activeStep === 'sources'">Flags intake sources that create friction or have weak ownership coverage.</li>
              <li *ngIf="activeStep === 'evidence'">Highlights evidence rules that block too early or fail to cover later enrollment gates.</li>
              <li *ngIf="activeStep === 'movement'">Warns when duplicate, waitlist, or routing logic creates dead ends or inconsistent ownership.</li>
              <li *ngIf="activeStep === 'publish'">Explains what still blocks publish and which unresolved warnings can remain as policy choices.</li>
            </ul>
          </div>

          <div class="drawer-card" *ngIf="activeStep === 'movement'">
            <h4>Movement side detail</h4>
            <div class="summary-list">
              <div class="summary-row">
                <strong>Waitlist prioritization</strong>
                <small>{{ config.waitlistPolicy.prioritizationModel }} · {{ config.waitlistPolicy.holdDays }} day hold · {{ config.waitlistPolicy.overbookPercentage }}% overbook ceiling</small>
              </div>
              <div class="summary-row">
                <strong>Enrollment gate</strong>
                <small>Clinical approval {{ config.enrollmentPolicy.requireClinicalApproval ? 'required' : 'optional' }} · Financial review {{ config.enrollmentPolicy.requireFinancialClassReview ? 'required' : 'optional' }}</small>
              </div>
              <div class="summary-row" *ngFor="let bundle of config.routingBundles">
                <strong>{{ bundle.trigger }}</strong>
                <small>{{ bundle.roles.join(', ') }} · {{ bundle.escalationHours }}h escalation</small>
              </div>
            </div>
          </div>

          <div class="drawer-card" *ngIf="activeStep === 'publish'">
            <h4>Published output preview</h4>
            <div class="summary-list">
              <div class="summary-row" *ngFor="let item of config.effectiveSummary">
                <span>{{ item }}</span>
              </div>
            </div>
            <small class="drawer-note">{{ access.allowed ? access.permissionCode + ' allowed in current scope' : access.denialReason }}</small>
          </div>
        </div>
      </article>
    </section>
  `,
})
export class IntakeConfigurationPanelComponent {
  activeStep: 'profile' | 'sources' | 'evidence' | 'movement' | 'publish' = 'profile';
  readonly steps = [
    { id: 'profile' as const, order: 1, label: 'Profile', description: 'Facility and program intake shape.' },
    { id: 'sources' as const, order: 2, label: 'Sources', description: 'Who can start intake and how.' },
    { id: 'evidence' as const, order: 3, label: 'Evidence', description: 'What blocks movement when missing.' },
    { id: 'movement' as const, order: 4, label: 'Movement', description: 'Routing, duplicate, and waitlist control.' },
    { id: 'publish' as const, order: 5, label: 'Publish', description: 'Validate and release the local version.' },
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

  canPublish(config: IntakeConfigurationState): boolean {
    return config.moduleStatus === 'validated' && this.publishAccess.allowed;
  }

  unresolvedFindings(config: IntakeConfigurationState): number {
    return config.validationFindings.filter((item) => !item.resolved).length;
  }

  publishStateLabel(config: IntakeConfigurationState): string {
    if (config.moduleStatus === 'published') return 'Published and available to runtime operations.';
    if (config.moduleStatus === 'validated') return 'Validated and ready for publish.';
    return 'Still a local draft under active editing.';
  }

  activeStepMeta(): { title: string; description: string } {
    switch (this.activeStep) {
      case 'profile':
        return { title: 'Profile step', description: 'Define the local intake profile that operations will later use.' };
      case 'sources':
        return { title: 'Sources step', description: 'Control which intake paths are active for this facility draft.' };
      case 'evidence':
        return { title: 'Evidence step', description: 'Edit the local rules that decide what must be collected before movement.' };
      case 'movement':
        return { title: 'Movement step', description: 'Tune duplicate rules, stage progression, routing, and waitlist behavior.' };
      case 'publish':
        return { title: 'Publish step', description: 'Validate the local version, review findings, and publish to operations.' };
    }
  }

  activeStepMetrics(config: IntakeConfigurationState): { label: string; value: string }[] {
    switch (this.activeStep) {
      case 'profile':
        return [
          { label: 'sections', value: String(config.requiredSections.length) },
          { label: 'required', value: String(config.requiredSections.filter((item) => item.required).length) },
          { label: 'status', value: config.moduleStatus },
        ];
      case 'sources':
        return [
          { label: 'sources', value: String(config.referralChannels.length) },
          { label: 'active', value: String(config.referralChannels.filter((item) => item.enabled).length) },
          { label: 'owners', value: String(new Set(config.referralChannels.map((item) => item.intakeOwnerRole)).size) },
        ];
      case 'evidence':
        return [
          { label: 'documents', value: String(config.requiredDocuments.length) },
          { label: 'required', value: String(config.requiredDocuments.filter((item) => item.required).length) },
          { label: 'stages', value: String(new Set(config.requiredDocuments.map((item) => item.stage)).size) },
        ];
      case 'movement':
        return [
          { label: 'duplicate rules', value: String(config.duplicateRules.length) },
          { label: 'stage policies', value: String(config.stagePolicies.length) },
          { label: 'routing bundles', value: String(config.routingBundles.length) },
        ];
      case 'publish':
        return [
          { label: 'findings', value: String(config.validationFindings.length) },
          { label: 'unresolved', value: String(config.validationFindings.filter((item) => !item.resolved).length) },
          { label: 'simulations', value: String(config.simulationChecks.length) },
        ];
    }
  }

  isStepDone(stepId: 'profile' | 'sources' | 'evidence' | 'movement' | 'publish', config: IntakeConfigurationState): boolean {
    if (stepId === 'publish') return config.moduleStatus === 'published';
    if (stepId === 'profile') return config.requiredSections.filter((item) => item.required).length > 0;
    if (stepId === 'sources') return config.referralChannels.some((item) => item.enabled);
    if (stepId === 'evidence') return config.requiredDocuments.some((item) => item.required);
    if (stepId === 'movement') return config.duplicateRules.some((item) => item.enabled) && config.stagePolicies.some((item) => item.ownerRole.trim());
    return false;
  }

  uxBannerTitle(config: IntakeConfigurationState): string {
    if (config.moduleStatus === 'published') return 'Intake version is published';
    if (config.moduleStatus === 'validated') return 'Intake draft is ready to publish';
    if (config.draftOrigin === 'blank') return 'Blank intake draft needs completion';
    return 'Template-derived intake draft needs review';
  }

  uxBannerText(config: IntakeConfigurationState): string {
    if (config.moduleStatus === 'published') return 'This facility is already using the current intake version at runtime.';
    if (config.moduleStatus === 'validated') return 'The step content is valid. Publishing will make these intake rules effective for operations.';
    if (config.draftOrigin === 'blank') return 'Enable sources, set evidence gates, and confirm movement ownership before this facility can publish intake.';
    return 'The imported structure is loaded, but facility-specific rules still need to be confirmed before publish.';
  }
}
