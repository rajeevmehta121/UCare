import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'cp-confirm-action',
  template: `
    <section class="confirm-action">
      <strong>{{ action }}</strong>
      <span>{{ requirement }}</span>
      <button type="button" (click)="confirm.emit()">Confirm</button>
    </section>
  `,
})
export class CpConfirmActionComponent {
  @Input() action = 'Submit';
  @Input() requirement = 'Reauthentication and permission check required';
  @Output() confirm = new EventEmitter<void>();
}
