import { NgFor, NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { AccessDecision, OperationalRecord } from '../../domain';

export interface SpecializedOperationsView {
  title: string;
  subtitle: string;
  lanes: { label: string; count: number; severity: string }[];
  validations: string[];
  securityControls: string[];
  nextActions: string[];
}

@Component({
  selector: 'cp-specialized-operations-panel',
  imports: [NgFor, NgIf],
  template: `
    <section class="panel specialized-panel" *ngIf="view">
      <div class="toolbar">
        <strong>{{ view.title }}</strong>
        <span>{{ view.subtitle }} · {{ records.length }} scoped records</span>
      </div>
      <div class="specialized-grid">
        <article>
          <b>Operational Lanes</b>
          <div *ngFor="let lane of view.lanes" class="specialized-row">
            <span>{{ lane.label }}</span>
            <strong [class]="lane.severity">{{ lane.count }}</strong>
          </div>
        </article>
        <article>
          <b>Validation Gates</b>
          <span *ngFor="let item of view.validations">{{ item }}</span>
        </article>
        <article>
          <b>Security / Permissions</b>
          <span>{{ access.allowed ? access.permissionCode + ' allowed' : access.denialReason }}</span>
          <span *ngFor="let item of view.securityControls">{{ item }}</span>
        </article>
        <article>
          <b>Next Actions</b>
          <button *ngFor="let action of view.nextActions; let first = first" type="button" [class.primary]="first">{{ action }}</button>
        </article>
      </div>
    </section>
  `,
})
export class SpecializedOperationsPanelComponent {
  @Input() view: SpecializedOperationsView | undefined;
  @Input() records: OperationalRecord[] = [];
  @Input({ required: true }) access!: AccessDecision;
}
