import { Component, Input } from '@angular/core';

@Component({
  selector: 'cp-draft-status',
  template: `
    <div class="draft-status">
      <strong>{{ state }}</strong>
      <span>{{ detail }}</span>
    </div>
  `,
})
export class CpDraftStatusComponent {
  @Input() state = 'Saved as draft';
  @Input() detail = 'IndexedDB recovery enabled';
}
