import { NgClass, NgFor, NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AccessDecision, Facility, FacilityProgram, TemplateRecord, TemplateSetupState } from '../../domain';

@Component({
  selector: 'cp-template-setup-panel',
  imports: [NgClass, NgFor, NgIf],
  template: `
    <section class="panel template-setup-panel" *ngIf="setup">
      <div class="toolbar">
        <strong>Template-First Setup</strong>
        <span>{{ facility.name }} · {{ program.name }} · {{ setup.status }}</span>
      </div>

      <div class="template-setup-grid">
        <article>
          <b>1. Template</b>
          <button
            *ngFor="let template of templates"
            type="button"
            [class.active]="template.id === setup.selectedTemplateId"
            (click)="selectTemplate.emit(template.id)"
          >
            <strong>{{ template.name }}</strong>
            <span>{{ template.version }} · {{ template.validationScore }}% · {{ template.packs.length }} packs</span>
          </button>
        </article>

        <article>
          <b>2. Guided Questions</b>
          <label *ngFor="let answer of setup.answers">
            <span>{{ answer.question }}</span>
            <input [value]="answer.answer" [attr.required]="answer.required ? true : null" (input)="answerChange.emit({ code: answer.code, answer: $any($event.target).value })" />
          </label>
        </article>

        <article>
          <b>3. Capability Packs</b>
          <button *ngFor="let pack of setup.availablePacks" type="button" [class.active]="setup.selectedPacks.includes(pack)" (click)="togglePack.emit(pack)">
            {{ pack }}
          </button>
        </article>

        <article>
          <b>4. Guided Configuration Sections</b>
          <div *ngFor="let section of guidedSections()" class="template-preview-row">
            <strong>{{ section.label }}</strong>
            <span>{{ section.mode }}</span>
            <small>{{ section.detail }}</small>
          </div>
        </article>

        <article>
          <b>5. Role Preview</b>
          <div *ngFor="let role of setup.rolePreview" class="template-preview-row">
            <strong>{{ role.role }}</strong>
            <span>{{ role.permissionCount }} permissions · {{ role.visibleWorkspaces.join(', ') }}</span>
            <small>Restricted: {{ role.restrictedFields.join(', ') }}</small>
          </div>
        </article>

        <article>
          <b>6. Device Preview</b>
          <div *ngFor="let device of setup.devicePreview" class="template-preview-row">
            <strong>{{ device.device }}</strong>
            <span>{{ device.mode }} · {{ device.enabledActions.join(', ') }}</span>
          </div>
        </article>

        <article>
          <b>7. Validation and Security</b>
          <div *ngFor="let finding of setup.validationFindings" class="template-finding">
            <span>{{ finding.label }}</span>
            <strong [ngClass]="finding.resolved ? 'normal' : finding.severity">{{ finding.resolved ? 'resolved' : finding.severity }}</strong>
          </div>
          <small>{{ access.allowed ? access.permissionCode + ' allowed' : access.denialReason }}</small>
        </article>

        <article class="template-effective">
          <b>8. Effective Configuration Inspector</b>
          <span *ngFor="let item of setup.effectiveSummary">{{ item }}</span>
        </article>

        <article class="template-actions">
          <b>Publish Controls</b>
          <button type="button" (click)="validate.emit()">Validate dependencies</button>
          <button type="button" class="primary" [disabled]="!canPublish" (click)="publish.emit()">Publish to workspace</button>
          <small>Publish requires attestation, reauthentication, and scoped configuration permission.</small>
        </article>
      </div>
    </section>
  `,
})
export class TemplateSetupPanelComponent {
  @Input() setup: TemplateSetupState | undefined;
  @Input() templates: TemplateRecord[] = [];
  @Input({ required: true }) facility!: Facility;
  @Input({ required: true }) program!: FacilityProgram;
  @Input({ required: true }) access!: AccessDecision;
  @Output() selectTemplate = new EventEmitter<string>();
  @Output() answerChange = new EventEmitter<{ code: string; answer: string }>();
  @Output() togglePack = new EventEmitter<string>();
  @Output() validate = new EventEmitter<void>();
  @Output() publish = new EventEmitter<void>();

  get canPublish(): boolean {
    return !!this.setup && this.setup.status === 'validated' && this.access.allowed;
  }

  guidedSections(): { label: string; mode: string; detail: string }[] {
    const facilityType = this.facility?.facilityType ?? '';
    const sections = [
      { label: 'Organization', mode: 'required', detail: 'Identity, ownership, hours, provider identifiers, and scope.' },
      { label: 'Programs', mode: 'required', detail: 'Enabled programs, capacity, staffing, and workspace activation.' },
      { label: 'Intake', mode: 'required', detail: 'Pipeline, wizard sections, document gates, duplicate checks, waitlist, and enrollment rules.' },
      { label: 'Services', mode: 'required', detail: 'Service definitions, documentation expectations, and payer mapping.' },
      { label: 'Workforce', mode: 'required', detail: 'Role bundles, credential rules, and staffing constraints.' },
      { label: 'Compliance', mode: 'required', detail: 'Facility-type compliance profile, attestation, and evidence expectations.' },
      { label: 'Billing', mode: 'required', detail: 'Authorization, claim-readiness, and revenue controls.' },
      { label: 'Mobile', mode: 'required', detail: 'Coverage classification, offline behavior, and device-specific workflows.' },
      { label: 'AI', mode: 'licensed', detail: 'AI draft, voice, privacy tier, and review controls.' },
    ];

    if (facilityType.includes('transport')) {
      sections.splice(5, 0, { label: 'Transportation', mode: 'primary', detail: 'Rider profile, handoff authority, vehicle constraints, and dispatch rules.' });
    } else if (facilityType.includes('adult-day')) {
      sections.splice(5, 0, { label: 'Transportation', mode: 'enabled', detail: 'Route, pickup, overflow transport, and family ETA behavior.' });
      sections.splice(6, 0, { label: 'Medication', mode: 'enabled', detail: 'Medication operating depth, nurse review, and administration safeguards.' });
      sections.splice(7, 0, { label: 'Family', mode: 'enabled', detail: 'Transport ETA, approved updates, pickup authority, and care conference visibility.' });
    } else if (facilityType.includes('home')) {
      sections.splice(5, 0, { label: 'Transportation', mode: 'travel', detail: 'Geography, mileage, personal vehicle authorization, and appointment travel rules.' });
      sections.splice(6, 0, { label: 'Family', mode: 'enabled', detail: 'Home access, consumer-directed coordination, and family message policy.' });
    } else if (facilityType.includes('aba')) {
      sections.splice(5, 0, { label: 'Family', mode: 'enabled', detail: 'Guardian authority, parent training, signature, and family-safe progress summaries.' });
    } else if (facilityType.includes('group-home') || facilityType.includes('multi-service')) {
      sections.splice(5, 0, { label: 'Transportation', mode: 'enabled', detail: 'Community outings, appointments, and participant transport profile rules.' });
      sections.splice(6, 0, { label: 'Medication', mode: 'enabled', detail: 'Residential medication administration depth and immutable correction rules.' });
      sections.splice(7, 0, { label: 'Family', mode: 'enabled', detail: 'Guardian approvals, visits, and approved residential updates.' });
    }

    return sections;
  }
}
