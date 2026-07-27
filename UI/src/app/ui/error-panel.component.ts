import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'cp-error-panel',
  template: `
    <section class="error-panel">
      <strong>{{ title }}</strong>
      <span>{{ detail }}</span>
      <button type="button" (click)="retry.emit()">Retry</button>
    </section>
  `,
})
export class CpErrorPanelComponent {
  @Input() title = 'Service unavailable';
  @Input() detail = 'Local draft remains protected.';
  @Output() retry = new EventEmitter<void>();
}
