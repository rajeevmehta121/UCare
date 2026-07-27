import { NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'cp-status-badge',
  imports: [NgClass],
  template: `<span class="badge" [ngClass]="tone">{{ label }}</span>`,
})
export class CpStatusBadgeComponent {
  @Input() label = 'Active';
  @Input() tone: 'informational' | 'normal' | 'important' | 'urgent' | 'critical' = 'normal';
}
