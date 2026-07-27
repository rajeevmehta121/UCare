import { NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { WorkItem } from '../../domain';

@Component({
  selector: 'cp-work-list',
  imports: [NgFor],
  template: `
    <div class="work-list">
      <article *ngFor="let item of items" class="work-item" [class]="item.severity" (click)="open.emit(item)" tabindex="0">
        <span class="severity-dot"></span>
        <div>
          <strong>{{ item.title }}</strong>
          <p>{{ item.context }} · {{ item.whyItMatters }}</p>
          <small>Due {{ item.due }} · Owner {{ item.owner }} · Routed by {{ item.routingReasons.join(', ') }}</small>
        </div>
        <button type="button" (click)="resolve.emit(item.id); $event.stopPropagation()">{{ item.action }}</button>
      </article>
    </div>
  `,
})
export class CpWorkListComponent {
  @Input() items: WorkItem[] = [];
  @Output() open = new EventEmitter<WorkItem>();
  @Output() resolve = new EventEmitter<string>();
}
