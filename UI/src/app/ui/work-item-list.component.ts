import { NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { WorkItem } from '../domain';

@Component({
  selector: 'cp-work-item-list',
  imports: [NgFor],
  template: `
    <div class="work-item-list">
      <button *ngFor="let item of items" type="button" (click)="open.emit(item)">
        <i class="severity-dot" [class]="item.severity"></i>
        <span>
          <strong>{{ item.title }}</strong>
          <small>{{ item.context }} · {{ item.owner }}</small>
        </span>
        <em>{{ item.due }}</em>
      </button>
    </div>
  `,
})
export class CpWorkItemListComponent {
  @Input() items: WorkItem[] = [];
  @Output() open = new EventEmitter<WorkItem>();
}
