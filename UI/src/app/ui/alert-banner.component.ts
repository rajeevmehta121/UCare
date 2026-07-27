import { NgFor, NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'cp-alert-banner',
  imports: [NgFor, NgIf],
  template: `
    <div class="alert-banner" *ngIf="messages.length">
      <strong>{{ title }}</strong>
      <span *ngFor="let message of messages">{{ message }}</span>
    </div>
  `,
})
export class CpAlertBannerComponent {
  @Input() title = 'Attention';
  @Input() messages: string[] = [];
}
