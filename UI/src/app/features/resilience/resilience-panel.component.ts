import { NgFor, NgIf } from '@angular/common';
import { Component, Input } from '@angular/core';
import { AiVoiceJob, DocumentStorageItem, FailureSimulationState } from '../../domain';

@Component({
  selector: 'cp-resilience-panel',
  imports: [NgFor, NgIf],
  template: `
    <section class="panel resilience-panel">
      <div class="toolbar">
        <strong>Documents, AI, Voice Resilience</strong>
        <span>{{ storageItems.length }} documents · {{ aiJobs.length }} AI/voice jobs · {{ activeFailureLabels.length }} simulations</span>
      </div>
      <div class="resilience-grid">
        <article>
          <strong>Failure Simulation Impact</strong>
          <div *ngFor="let label of activeFailureLabels" class="resilience-row">
            <span>{{ label }}</span>
            <b>degraded</b>
            <small>{{ impactFor(label) }}</small>
          </div>
          <div *ngIf="activeFailureLabels.length === 0" class="resilience-row">
            <span>All dependencies normal</span>
            <b>ready</b>
            <small>Manual and automated workflows can proceed with normal validation.</small>
          </div>
        </article>
        <article>
          <strong>Document Lifecycle</strong>
          <div *ngFor="let item of storageItems" class="resilience-row">
            <span>{{ item.filename }}</span>
            <b>{{ item.storageState }}</b>
            <small>{{ item.ownerLabel }} · {{ item.sensitivity }} · v{{ item.version }} · {{ item.blocker || item.retention }}</small>
          </div>
        </article>
        <article>
          <strong>AI / Voice Jobs</strong>
          <div *ngFor="let job of aiJobs" class="resilience-row">
            <span>{{ job.outputTitle }}</span>
            <b>Risk {{ job.riskLevel }} · {{ job.status }}</b>
            <small>{{ job.sourceRecord }} · {{ job.requiredReview }} · {{ job.externalProcessing ? 'external processing' : 'local/private processing' }}</small>
          </div>
        </article>
      </div>
    </section>
  `,
})
export class CpResiliencePanelComponent {
  @Input() storageItems: DocumentStorageItem[] = [];
  @Input() aiJobs: AiVoiceJob[] = [];
  @Input({ required: true }) failureSimulation!: FailureSimulationState;
  @Input() activeFailureLabels: string[] = [];

  impactFor(label: string): string {
    if (label.includes('Backblaze')) return 'Document upload metadata queues and binary transfer waits.';
    if (label.includes('malware')) return 'Malware test file is rejected with preserved audit trail.';
    if (label.includes('AI')) return 'AI drafts remain human-review only with manual fallback.';
    if (label.includes('Push') || label.includes('SMS')) return 'Notification routing falls back and records delivery disclosure.';
    if (label.includes('Partner')) return 'Partner transactions stay scoped and move to retry.';
    if (label.includes('EVV')) return 'Claim readiness blocks service until EVV rejection is resolved.';
    if (label.includes('analytics')) return 'Morning brief marks deterministic facts stale.';
    if (label.includes('Offline')) return 'Drafts save locally and submit waits for sync.';
    return 'Core work is preserved with explicit retry or review state.';
  }
}
