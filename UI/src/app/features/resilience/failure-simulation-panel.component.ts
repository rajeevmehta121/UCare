import { NgFor, NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FailureSimulationState, Persona } from '../../domain';

type FailureKey = keyof FailureSimulationState;

@Component({
  selector: 'cp-failure-simulation-panel',
  imports: [NgFor, NgIf],
  template: `
    <section class="failure-simulation-panel" *ngIf="persona.demoOnly">
      <header>
        <strong>Failure Simulation</strong>
        <span>{{ activeLabels.length || 0 }} active · demo admin only</span>
      </header>
      <div class="failure-toggle-grid">
        <button *ngFor="let toggle of toggles" type="button" [class.active]="state[toggle.key]" (click)="toggleFailure.emit(toggle.key)">
          <strong>{{ toggle.label }}</strong>
          <small>{{ toggle.effect }}</small>
        </button>
      </div>
      <div class="failure-active" *ngIf="activeLabels.length; else cleanState">
        <b>Active degraded behavior</b>
        <span *ngFor="let label of activeLabels">{{ label }}</span>
      </div>
      <ng-template #cleanState>
        <div class="failure-active">
          <b>Normal behavior</b>
          <span>All services are available; workflow submits revalidate normally.</span>
        </div>
      </ng-template>
    </section>
  `,
})
export class FailureSimulationPanelComponent {
  @Input({ required: true }) state!: FailureSimulationState;
  @Input({ required: true }) persona!: Persona;
  @Input() activeLabels: string[] = [];
  @Output() toggleFailure = new EventEmitter<FailureKey>();

  readonly toggles: Array<{ key: FailureKey; label: string; effect: string }> = [
    { key: 'offline', label: 'Offline', effect: 'Drafts save locally; final submit waits for sync.' },
    { key: 'slowNetwork', label: 'Slow network', effect: 'Actions show pending/retry language.' },
    { key: 'saveFailure', label: 'Save failure', effect: 'Draft remains recoverable with retry.' },
    { key: 'conflictOnNextSave', label: 'Conflict on next save', effect: 'Merge review is required before sync.' },
    { key: 'backblazeUnavailable', label: 'Backblaze unavailable', effect: 'Document metadata queues before upload.' },
    { key: 'documentMalwareRejection', label: 'Document malware rejection', effect: 'Test file is quarantined and rejected.' },
    { key: 'aiUnavailable', label: 'AI unavailable', effect: 'Manual workflow remains available.' },
    { key: 'aiSlow', label: 'AI slow', effect: 'AI jobs stay processing with human fallback.' },
    { key: 'pushDeliveryFailure', label: 'Push delivery failure', effect: 'Notification falls back to SMS/in-app.' },
    { key: 'smsDeliveryFailure', label: 'SMS delivery failure', effect: 'External reminder escalates in-app.' },
    { key: 'partnerApiUnavailable', label: 'Partner API unavailable', effect: 'Partner transactions move to retry queue.' },
    { key: 'evvAggregatorRejection', label: 'EVV aggregator rejection', effect: 'Claim readiness blocks affected services.' },
    { key: 'overnightAnalyticsStale', label: 'Overnight analytics stale', effect: 'Morning brief marks facts stale.' },
  ];
}
