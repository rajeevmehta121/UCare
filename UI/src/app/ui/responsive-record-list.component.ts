import { NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { OperationalRecord } from '../domain';
import { CpStatusBadgeComponent } from './status-badge.component';

@Component({
  selector: 'cp-responsive-record-list',
  imports: [NgFor, CpStatusBadgeComponent],
  template: `
    <div class="responsive-record-list" role="list">
      <button *ngFor="let record of records" type="button" role="listitem" (click)="open.emit(record)">
        <span>
          <strong>{{ record.label }}</strong>
          <small>{{ record.category }} · {{ record.owner }}</small>
        </span>
        <span>{{ record.dueOrTime }}</span>
        <cp-status-badge [label]="record.severity" [tone]="record.severity" />
      </button>
    </div>
  `,
})
export class CpResponsiveRecordListComponent {
  @Input() records: OperationalRecord[] = [];
  @Output() open = new EventEmitter<OperationalRecord>();
}
