import { NgFor } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'cp-activity-feed',
  imports: [NgFor],
  template: `
    <div class="activity-feed">
      <article *ngFor="let item of items">
        <strong>{{ item.actor }}</strong>
        <span>{{ item.action }}</span>
        <small>{{ item.when }}</small>
      </article>
    </div>
  `,
})
export class CpActivityFeedComponent {
  @Input() items: Array<{ actor: string; action: string; when: string }> = [];
}
