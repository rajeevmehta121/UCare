import { NgClass, NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { OperationalRecord, Participant, TemplateRecord, WorkItem } from '../../domain';

@Component({
  selector: 'cp-data-grid',
  imports: [NgClass, NgFor],
  template: `
    <div class="responsive-table" role="table">
      <div class="thead" role="row">
        <span role="columnheader">Record</span>
        <span role="columnheader">Context</span>
        <span role="columnheader">Status</span>
        <span role="columnheader">Risk</span>
        <span role="columnheader">Due/Time</span>
        <span role="columnheader">Action</span>
      </div>
      <button class="trow" *ngFor="let row of rows.slice(0, 75)" type="button" role="row" (click)="open.emit(row)">
        <span role="cell">
          <strong>{{ isParticipant(row) ? row.legalName : ($any(row).label || $any(row).name) }}</strong>
          <small>{{ isParticipant(row) ? row.identifier + ' · ' + row.primaryPayer : ($any(row).category || $any(row).code || $any(row).version) }}</small>
        </span>
        <span role="cell">{{ isParticipant(row) ? row.familyContact : ($any(row).owner || $any(row).facilityType || $any(row).packs?.join(', ')) }}</span>
        <span role="cell">{{ isParticipant(row) ? row.status : ($any(row).status || 'Active') }}</span>
        <span role="cell"><span class="badge" [ngClass]="isParticipant(row) ? row.authRisk : ($any(row).severity || 'normal')">{{ isParticipant(row) ? row.authRisk : ($any(row).severity || 'normal') }}</span></span>
        <span role="cell">{{ isParticipant(row) ? row.nextServiceAt : ($any(row).dueOrTime || $any(row).capacity || $any(row).validationScore) }}</span>
        <span role="cell"><span class="link-action">Open</span></span>
      </button>
    </div>
  `,
})
export class CpDataGridComponent {
  @Input() rows: Array<Participant | OperationalRecord | WorkItem | TemplateRecord | Record<string, unknown>> = [];
  @Output() open = new EventEmitter<Participant | OperationalRecord | WorkItem | TemplateRecord | Record<string, unknown>>();

  isParticipant(record: unknown): record is Participant {
    return !!record && typeof record === 'object' && 'legalName' in record;
  }
}
