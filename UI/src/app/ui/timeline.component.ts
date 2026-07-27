import { NgFor } from '@angular/common';
import { Component, Input } from '@angular/core';

export interface CpTimelineEvent {
  time: string;
  title: string;
  detail: string;
}

@Component({
  selector: 'cp-timeline',
  imports: [NgFor],
  template: `
    <ol class="timeline">
      <li *ngFor="let item of events">
        <time>{{ item.time }}</time>
        <strong>{{ item.title }}</strong>
        <span>{{ item.detail }}</span>
      </li>
    </ol>
  `,
})
export class CpTimelineComponent {
  @Input() events: CpTimelineEvent[] = [];
}
