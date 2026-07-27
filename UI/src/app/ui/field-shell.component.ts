import { Component, Input } from '@angular/core';

@Component({
  selector: 'cp-field-shell',
  template: `
    <label class="field-shell">
      <span>{{ label }}</span>
      <input [value]="value" [attr.required]="required ? true : null" />
      <small>{{ hint }}</small>
    </label>
  `,
})
export class CpFieldShellComponent {
  @Input() label = '';
  @Input() value = '';
  @Input() hint = '';
  @Input() required = false;
}
