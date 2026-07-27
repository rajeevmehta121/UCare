import { NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { OperationalRecord } from '../domain';
import { CpStatusBadgeComponent } from './status-badge.component';

@Component({
  selector: 'cp-mobile-record-list',
  imports: [NgFor, CpStatusBadgeComponent],
  template: `
    <div class="mobile-record-list">
      <button *ngFor="let record of records" type="button" (click)="open.emit(record)">
        <strong>{{ record.label }}</strong>
        <span>{{ record.category }} · {{ record.owner }}</span>
        <small>{{ record.dueOrTime }}</small>
        <cp-status-badge [label]="record.status" [tone]="record.severity" />
      </button>
    </div>
  `,
})
export class CpMobileRecordListComponent {
  @Input() records: OperationalRecord[] = [];
  @Output() open = new EventEmitter<OperationalRecord>();
}
