import { NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AccessDecision, WorkflowScenario } from '../../domain';

@Component({
  selector: 'cp-detail-drawer',
  imports: [NgIf],
  template: `
    <aside class="drawer" *ngIf="record" aria-label="Quick detail">
      <div class="drawer-header">
        <div>
          <h2>{{ title }}</h2>
          <p>{{ subtitle }}</p>
        </div>
        <button type="button" aria-label="Close detail" (click)="close.emit()">×</button>
      </div>
      <div class="alert-banner" *ngIf="alerts.length">{{ alerts.join(' · ') }}</div>
      <dl>
        <div><dt>Authority</dt><dd>{{ authority }}</dd></div>
        <div><dt>Status</dt><dd>{{ status }}</dd></div>
        <div><dt>Validation</dt><dd>{{ scenario.validationFindings.join(' · ') }}</dd></div>
        <div><dt>Privacy</dt><dd>{{ scenario.securityFindings.join(' · ') }}</dd></div>
        <div><dt>Access</dt><dd>{{ access.allowed ? 'Allowed' : access.denialReason }}{{ access.requiresReauthentication ? ' · Reauthentication required' : '' }}</dd></div>
        <div><dt>Offline</dt><dd>{{ offline ? 'Saved securely on this device; sync pending.' : 'Synced with application repository.' }}</dd></div>
        <div *ngIf="$any(record)?.provenance?.length"><dt>Provenance</dt><dd>{{ $any(record).provenance.join(' · ') }}</dd></div>
      </dl>
      <div class="drawer-actions">
        <button type="button" class="primary">{{ primaryAction }}</button>
        <button type="button">Assign</button>
        <button type="button">Audit</button>
      </div>
    </aside>
  `,
})
export class CpDetailDrawerComponent {
  @Input() record: unknown;
  @Input({ required: true }) title = '';
  @Input() subtitle = '';
  @Input() alerts: string[] = [];
  @Input() authority = '';
  @Input() status = '';
  @Input({ required: true }) scenario!: WorkflowScenario;
  @Input({ required: true }) access!: AccessDecision;
  @Input() offline = false;
  @Input() primaryAction = 'Open';
  @Output() close = new EventEmitter<void>();
}
