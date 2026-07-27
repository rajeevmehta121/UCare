import { Component, Input } from '@angular/core';

@Component({
  selector: 'cp-offline-indicator',
  template: `
    <div class="offline-indicator" [class.online]="!offline">
      <strong>{{ offline ? 'Offline' : 'Online' }}</strong>
      <span>{{ offline ? 'Secure local queue active' : 'Server sync active' }}</span>
    </div>
  `,
})
export class CpOfflineIndicatorComponent {
  @Input() offline = false;
}
