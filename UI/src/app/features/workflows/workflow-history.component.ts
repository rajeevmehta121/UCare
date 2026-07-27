import { NgFor, NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { AuditEvent, WorkflowFieldEdit } from '../../domain';

@Component({
  selector: 'cp-workflow-history',
  imports: [NgFor, NgIf],
  styles: [':host { display: contents; }'],
  template: `
    <article>
      <strong>Recent Transactions</strong>
      <div *ngFor="let event of audit.slice(0, 4)" class="resilience-row">
        <span>{{ event.action }}</span>
        <b>{{ event.result }}</b>
        <small>{{ event.authority }} · {{ event.reason }}</small>
      </div>
    </article>
    <article>
      <strong>Field Edit History</strong>
      <div *ngFor="let edit of fieldEdits" class="resilience-row">
        <span>{{ edit.fieldLabel }}</span>
        <b>{{ edit.action }}</b>
        <small>{{ edit.previousValue }} -> {{ edit.newValue }} · {{ edit.actorUserId }}</small>
      </div>
      <p *ngIf="fieldEdits.length === 0">No edits recorded in this session yet.</p>
    </article>
  `,
})
export class WorkflowHistoryComponent {
  @Input() audit: AuditEvent[] = [];
  @Input() fieldEdits: WorkflowFieldEdit[] = [];
}
