import { NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AccessDecision, PartnerServiceRequest } from '../../domain';

@Component({
  selector: 'cp-partner-requests-panel',
  imports: [NgFor],
  template: `
    <section class="partner-requests-panel">
      <div class="toolbar">
        <strong>Partner Request Portal</strong>
        <span>Transaction-specific scope, SLA, integration, invoice, and secure-message context.</span>
      </div>

      <div class="partner-request-grid">
        <article class="partner-request-card" *ngFor="let request of requests">
          <header>
            <div>
              <b>{{ request.partnerName }}</b>
              <small>{{ request.requestType }} · {{ request.participantName }}</small>
            </div>
            <span class="badge">{{ request.status }}</span>
          </header>

          <div class="brief-row">
            <b>Scoped Portal View</b>
            <span>{{ request.scopeSummary }}</span>
          </div>

          <div class="partner-state-row">
            <span>SLA <b>{{ request.slaDue }}</b></span>
            <span>Integration <b>{{ request.integrationState }}</b></span>
            <span>Invoice <b>{{ request.invoiceState }}</b></span>
          </div>

          <section class="partner-subgrid">
            <div>
              <b>Validation</b>
              <div class="brief-row" *ngFor="let finding of request.validationFindings">
                <span>{{ finding.label }}</span>
                <small>{{ finding.resolved ? 'resolved' : finding.severity }}</small>
              </div>
            </div>
            <div>
              <b>Status History</b>
              <div class="brief-row" *ngFor="let event of request.statusHistory.slice(0, 3)">
                <span>{{ event.action }}</span>
                <small>{{ event.actor }} · {{ event.note }}</small>
              </div>
            </div>
          </section>

          <footer>
            <button type="button" (click)="accept.emit(request.id)" [disabled]="!access.allowed || request.status === 'reconciled'">Accept</button>
            <button type="button" (click)="clarify.emit(request.id)" [disabled]="!access.allowed">Clarify</button>
            <button type="button" (click)="reconcile.emit(request.id)" [disabled]="!access.allowed">Reconcile invoice</button>
          </footer>
        </article>
      </div>
    </section>
  `,
})
export class PartnerRequestsPanelComponent {
  @Input() requests: PartnerServiceRequest[] = [];
  @Input({ required: true }) access!: AccessDecision;
  @Output() accept = new EventEmitter<string>();
  @Output() clarify = new EventEmitter<string>();
  @Output() reconcile = new EventEmitter<string>();
}
