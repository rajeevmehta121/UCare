import { NgFor } from '@angular/common';
import { Component, Input } from '@angular/core';
import { CpFieldShellComponent } from './field-shell.component';

export interface CpFormField {
  label: string;
  value: string;
  hint: string;
  required: boolean;
}

@Component({
  selector: 'cp-form-grid',
  imports: [NgFor, CpFieldShellComponent],
  template: `
    <div class="form-grid">
      <cp-field-shell *ngFor="let field of fields" [label]="field.label" [value]="field.value" [hint]="field.hint" [required]="field.required" />
    </div>
  `,
})
export class CpFormGridComponent {
  @Input() fields: CpFormField[] = [];
}
