import { NgFor, NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { WorkflowDetailField } from './workflow-detail.models';

@Component({
  selector: 'cp-workflow-specialized-fields',
  imports: [FormsModule, NgFor, NgIf],
  template: `
    <div class="toolbar">
      <strong>Specialized Workflow Fields</strong>
      <span>{{ fields.length }} fields · required values feed submit validation</span>
    </div>
    <div class="form-grid">
      <label *ngFor="let field of fields" [class.warn-field]="field.warning || (field.required && !field.value.trim())">
        <span>{{ field.label }}{{ field.required ? ' *' : '' }}</span>
        <input [(ngModel)]="field.value" />
        <small *ngIf="field.warning">{{ field.warning }}</small>
      </label>
    </div>
  `,
})
export class WorkflowSpecializedFieldsComponent {
  @Input() fields: WorkflowDetailField[] = [];
}
