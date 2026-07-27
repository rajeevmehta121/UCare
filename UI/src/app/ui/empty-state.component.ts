import { Component, Input } from '@angular/core';

@Component({
  selector: 'cp-empty-state',
  template: `
    <section class="empty-state">
      <strong>{{ title }}</strong>
      <span>{{ detail }}</span>
    </section>
  `,
})
export class CpEmptyStateComponent {
  @Input() title = 'No records';
  @Input() detail = 'Adjust filters or create a new record.';
}
