import { Component, Input } from '@angular/core';
import { CpStatusBadgeComponent } from './status-badge.component';

@Component({
  selector: 'cp-record-header',
  imports: [CpStatusBadgeComponent],
  template: `
    <header class="record-header">
      <span>
        <strong>{{ title }}</strong>
        <small>{{ subtitle }}</small>
      </span>
      <cp-status-badge [label]="status" [tone]="tone" />
    </header>
  `,
})
export class CpRecordHeaderComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() status = 'Active';
  @Input() tone: 'informational' | 'normal' | 'important' | 'urgent' | 'critical' = 'normal';
}
