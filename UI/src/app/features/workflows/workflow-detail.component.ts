import { NgFor, NgIf } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccessDecision, AuditEvent, LookupValue, WorkflowFieldEdit, WorkflowRun } from '../../domain';
import { WorkflowArtifactsComponent } from './workflow-artifacts.component';
import { WorkflowDetailHeaderComponent } from './workflow-detail-header.component';
import { WorkflowActionPayload, WorkflowDetailField } from './workflow-detail.models';
import { WorkflowGatesComponent } from './workflow-gates.component';
import { WorkflowHistoryComponent } from './workflow-history.component';
import { WorkflowResilienceComponent } from './workflow-resilience.component';
import { WorkflowSpecializedFieldsComponent } from './workflow-specialized-fields.component';
import { WorkflowStepsComponent } from './workflow-steps.component';

@Component({
  selector: 'cp-workflow-detail',
  imports: [
    FormsModule,
    NgFor,
    NgIf,
    WorkflowArtifactsComponent,
    WorkflowDetailHeaderComponent,
    WorkflowGatesComponent,
    WorkflowHistoryComponent,
    WorkflowResilienceComponent,
    WorkflowSpecializedFieldsComponent,
    WorkflowStepsComponent,
  ],
  template: `
    <section class="panel workflow-detail">
      <div class="toolbar">
        <strong>Workflow Detail Page</strong>
        <span>{{ run.id }} · {{ run.workspace }} · {{ run.status }}</span>
      </div>
      <cp-workflow-detail-header [run]="run" />
      <div class="resilience-grid workflow-detail-grid">
        <cp-workflow-steps [steps]="run.steps" />
        <cp-workflow-artifacts [artifacts]="run.artifacts" />
        <cp-workflow-gates title="Validation Gates" [gates]="run.validationGates" />
        <cp-workflow-gates title="Security & Access" [gates]="run.securityGates" [access]="access" />
      </div>
      <div class="resilience-grid workflow-detail-grid compact">
        <cp-workflow-resilience [offlineBehavior]="run.offlineBehavior" [aiVoiceBehavior]="run.aiVoiceBehavior" />
        <cp-workflow-history [audit]="audit" [fieldEdits]="fieldEdits" />
      </div>
      <cp-workflow-specialized-fields [fields]="workflowFields" />
      <div class="form-grid">
        <label>
          <span>Outcome *</span>
          <select [(ngModel)]="selectedOutcomeCode">
            <option *ngFor="let option of outcomeOptions" [value]="option.code">{{ option.label }}</option>
          </select>
        </label>
        <label [class.warn-field]="!trimmedNote()">
          <span>Required note *</span>
          <input [(ngModel)]="actionNote" maxlength="140" />
        </label>
        <label [class.warn-field]="submitBlocked()">
          <span>Submit Gate</span>
          <input [value]="submitGateText()" readonly />
        </label>
        <label>
          <span>Five Passes</span>
          <input value="UI · UX · Ease · Validation · Security complete" readonly />
        </label>
      </div>
      <div class="validation-summary workflow-submit-summary">
        <strong>Controls</strong>
        <span>{{ selectedOutcomeLabel() }} · {{ trimmedNote() ? 'note present' : 'note required' }}</span>
        <span>{{ access.allowed ? access.permissionCode + ' allowed' : access.denialReason }}</span>
        <span>{{ reauthenticated ? 'Reauthenticated in current session' : access.requiresReauthentication ? 'Reauthentication pending' : 'Step-up not required' }}</span>
      </div>
      <footer>
        <button type="button" (click)="saveDraft.emit(actionPayload())" [disabled]="!trimmedNote()">Save Draft</button>
        <button type="button" (click)="reauthenticate()" *ngIf="access.requiresReauthentication && !reauthenticated">Reauthenticate</button>
        <button type="button" class="primary" (click)="submit.emit(actionPayload())" [disabled]="submitBlocked()">Submit</button>
        <button type="button" class="primary" (click)="advance.emit(run.id)" [disabled]="run.status === 'blocked' || run.status === 'complete'">Advance</button>
        <button type="button" (click)="resolveBlocker.emit(run.id)" [disabled]="run.status !== 'blocked'">Resolve Blocker</button>
      </footer>
    </section>
  `,
})
export class CpWorkflowDetailComponent implements OnChanges {
  @Input({ required: true }) run!: WorkflowRun;
  @Input({ required: true }) access!: AccessDecision;
  @Input() audit: AuditEvent[] = [];
  @Input() fieldEdits: WorkflowFieldEdit[] = [];
  @Input() outcomeOptions: LookupValue[] = [];
  @Output() advance = new EventEmitter<string>();
  @Output() resolveBlocker = new EventEmitter<string>();
  @Output() saveDraft = new EventEmitter<WorkflowActionPayload>();
  @Output() submit = new EventEmitter<WorkflowActionPayload>();
  selectedOutcomeCode = 'review-required';
  actionNote = 'Reviewed current step, artifacts, validations, and scoped permissions.';
  reauthenticated = false;
  workflowFields: WorkflowDetailField[] = [];

  ngOnChanges(): void {
    this.workflowFields = this.fieldsForRun(this.run);
    this.reauthenticated = false;
  }

  trimmedNote(): string {
    return this.actionNote.trim();
  }

  missingRequiredField(): boolean {
    return this.workflowFields.some((field) => field.required && !field.value.trim());
  }

  selectedOutcomeLabel(): string {
    return this.outcomeOptions.find((item) => item.code === this.selectedOutcomeCode)?.label ?? this.selectedOutcomeCode;
  }

  actionPayload(): WorkflowActionPayload {
    return {
      runId: this.run.id,
      outcomeCode: this.selectedOutcomeCode,
      note: this.trimmedNote(),
      fields: this.workflowFields.map((field) => ({ label: field.label, value: field.value.trim(), required: field.required })),
    };
  }

  reauthenticate(): void {
    this.reauthenticated = true;
    this.selectedOutcomeCode = 'reauthenticated';
  }

  submitBlocked(): boolean {
    return this.missingRequiredField() || !this.trimmedNote() || !this.access.allowed || this.run.status === 'blocked' || this.run.status === 'complete' || (this.access.requiresReauthentication && !this.reauthenticated);
  }

  submitGateText(): string {
    if (this.missingRequiredField()) return 'Required workflow fields must be completed before submit.';
    if (!this.trimmedNote()) return 'Required note must be captured before submit.';
    if (!this.access.allowed) return this.access.denialReason ?? 'Permission denied.';
    if (this.run.status === 'blocked') return 'Resolve blocker before submit.';
    if (this.run.status === 'complete') return 'Workflow is already complete.';
    if (this.access.requiresReauthentication && !this.reauthenticated) return 'Step-up reauthentication required before submit.';
    return 'Ready to submit with current validation and permission context.';
  }

  private fieldsForRun(run: WorkflowRun): WorkflowDetailField[] {
    if (!run) return [];
    const map: Record<string, WorkflowDetailField[]> = {
      'run-aba-session': [
        { label: 'Target behavior data', value: 'Tantrum 1, elopement 0, prompted communication 8', required: true },
        { label: 'RBT signature', value: 'Sarah Nguyen signed 10:38 AM', required: true },
        { label: 'BCBA review', value: 'Dr. Maya Patel pending final review', required: true, warning: 'Human clinical review required' },
        { label: 'Authorization units', value: '32 remaining after session', required: true },
      ],
      'run-adult-day-journey': [
        { label: 'Medication refusal reason', value: 'Participant declined after education; nurse notified', required: true },
        { label: 'Family notification preview', value: 'Minimum necessary wording reviewed', required: true },
        { label: 'Pickup authority', value: 'Priya Smith verified', required: true },
        { label: 'Incident linkage', value: 'Draft incident waiting for nurse follow-up', required: true, warning: 'Submit blocked while workflow status is blocked' },
      ],
      'run-idd-shift': [
        { label: 'Personal funds receipt', value: 'Receipt PF-7742 attached; $18.42', required: true },
        { label: 'Goal progress offline', value: 'Community participation goal captured on device', required: true },
        { label: 'Conflict decision', value: 'Coordinator merge required before sync', required: true, warning: 'Conflict review required' },
        { label: 'Next shift handoff', value: 'Overnight staff acknowledgment pending', required: true },
      ],
      'run-transport-disruption': [
        { label: 'Replacement driver credential', value: 'Luis Ramirez credential and vehicle check passed', required: true },
        { label: 'Route impact', value: '7 riders affected; ETA +18 minutes', required: true },
        { label: 'Family ETA message', value: 'Queued push with SMS fallback', required: true },
        { label: 'No-show reason', value: 'Not applicable', required: true },
      ],
      'run-billing-denial': [
        { label: 'Denial reason code', value: 'AUTH-UNIT-MISMATCH simulated payer denial', required: true },
        { label: 'Evidence packet', value: 'Signed note, EVV, authorization ledger linked', required: true },
        { label: 'Appeal draft source', value: 'AI appeal draft references claim evidence only', required: true, warning: 'Human submit required' },
        { label: 'Payer adapter state', value: 'Retryable sandbox response', required: true },
      ],
      'run-family-partner': [
        { label: 'Recipient authority', value: 'Priya Smith authorized for care updates', required: true },
        { label: 'Partner transaction scope', value: 'David Chen sees refill request only', required: true },
        { label: 'Attachment scan', value: 'Medication list available; new upload queues if storage degraded', required: true },
        { label: 'Secure thread', value: 'Family and partner messages separated', required: true },
      ],
      'run-template-publish': [
        { label: 'Customer attestation name', value: 'Raj Mehta for Sunrise demo configuration', required: true },
        { label: 'Capability pack validation', value: 'Transportation, medication, memory support compatible', required: true },
        { label: 'Role/device preview', value: 'Admin preview grants no production access', required: true },
        { label: 'Publish snapshot', value: 'Version 2026.7 staged', required: true, warning: 'Reauthentication required' },
      ],
    };
    return map[run.id] ?? [
      { label: 'Primary workflow fact', value: run.participantName, required: true },
      { label: 'Responsible actor', value: run.primaryActor, required: true },
      { label: 'Workspace context', value: run.workspace, required: true },
    ];
  }
}
