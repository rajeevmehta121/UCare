import { NgFor, NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { AccessDecision, WorkflowScenario } from '../../domain';

@Component({
  selector: 'cp-guided-workspace',
  imports: [NgFor, NgIf],
  template: `
    <section class="panel guided-panel">
      <div class="toolbar">
        <strong>{{ title }} Guided Workspace</strong>
        <span>{{ scenario.name }} · submit validation is stricter than draft validation</span>
      </div>
      <div class="form-grid">
        <label *ngFor="let field of fields" [class.warn-field]="field.warning">
          <span>{{ field.label }}{{ field.required ? ' *' : '' }}</span>
          <input [value]="field.value" readonly />
          <small *ngIf="field.warning">{{ field.warning }}</small>
        </label>
      </div>
      <div class="action-grid">
        <button *ngFor="let action of actions; let i = index" type="button" [class.primary]="i === 0">{{ action }}</button>
      </div>
      <div class="validation-summary">
        <strong>Submit Gate</strong>
        <span>{{ access.allowed ? 'Permission passed' : access.denialReason }}</span>
        <span>{{ scenario.validationFindings.join(' · ') }}</span>
        <span>{{ offline ? 'Offline mode: local draft preserved; final submit blocked until sync.' : 'Online: action revalidates record version and scope.' }}</span>
      </div>
    </section>
  `,
})
export class CpGuidedWorkspaceComponent {
  @Input({ required: true }) title = '';
  @Input() fields: { label: string; value: string; required: boolean; warning?: string }[] = [];
  @Input() actions: string[] = [];
  @Input({ required: true }) scenario!: WorkflowScenario;
  @Input({ required: true }) access!: AccessDecision;
  @Input() offline = false;
}
