import { CurrencyPipe } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'cp-summary-strip',
  imports: [CurrencyPipe],
  template: `
    <section class="status-strip" aria-label="Operational summary">
      <button type="button"><span>Active people</span><strong>{{ participants }}</strong></button>
      <button type="button"><span>Urgent work</span><strong>{{ urgent }}</strong></button>
      <button type="button"><span>Facilities</span><strong>{{ facilities }}</strong></button>
      <button type="button"><span>Drafts</span><strong>{{ drafts }}</strong></button>
      <button type="button"><span>Claim value</span><strong>{{ claimValue | currency:'USD':'symbol':'1.0-0' }}</strong></button>
      <button type="button"><span>AI</span><strong>{{ aiUnavailable ? 'Degraded' : 'Ready' }}</strong></button>
      <button type="button"><span>Storage</span><strong>{{ storageUnavailable ? 'Queued' : 'Ready' }}</strong></button>
    </section>
  `,
})
export class CpSummaryStripComponent {
  @Input() participants = 0;
  @Input() urgent = 0;
  @Input() facilities = 0;
  @Input() drafts = 0;
  @Input() claimValue = 0;
  @Input() aiUnavailable = false;
  @Input() storageUnavailable = false;
}
