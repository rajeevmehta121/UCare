import { CurrencyPipe, NgFor } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AccessDecision, BillingWorkbenchState } from '../../domain';

@Component({
  selector: 'cp-billing-workbench-panel',
  imports: [CurrencyPipe, NgFor],
  template: `
    <section class="billing-workbench-panel">
      <div class="toolbar">
        <strong>Billing Workbench</strong>
        <span>Authorization burn-down, claim blockers, denial appeal drafting, and evidence-first claim release controls.</span>
      </div>

      <div class="billing-hero">
        <article>
          <span>Authorization cards</span>
          <strong>{{ state.authorizationCards.length }}</strong>
          <small>Renewal and utilization risk by payer and service</small>
        </article>
        <article>
          <span>Claim blockers</span>
          <strong>{{ state.claimBlockers.length }}</strong>
          <small>{{ queuedCount() }} queued for batch after evidence review</small>
        </article>
        <article>
          <span>Denial reviews</span>
          <strong>{{ state.denialReviews.length }}</strong>
          <small>{{ reviewedCount() }} appeal drafts already reviewed</small>
        </article>
        <article>
          <span>Blocked value</span>
          <strong>{{ blockedValue() | currency:'USD':'symbol':'1.0-0' }}</strong>
          <small>Release stays gated until signatures, EVV, and documents align</small>
        </article>
      </div>

      <div class="billing-workbench-grid">
        <article class="billing-card">
          <header>
            <b>Authorization Ledger</b>
            <span>LookType-driven status model</span>
          </header>
          <div class="billing-authorization-row" *ngFor="let authorization of state.authorizationCards">
            <div>
              <b>{{ authorization.participantName }}</b>
              <small>{{ authorization.payer }} · {{ authorization.service }}</small>
            </div>
            <small>{{ authorization.unitsRemaining }} remaining / {{ authorization.unitsAtRisk }} at risk</small>
            <span class="badge">{{ authorization.status }} · {{ authorization.expires }}</span>
          </div>
        </article>

        <article class="billing-card">
          <header>
            <b>Claim Blockers</b>
            <span>Submit gate</span>
          </header>
          <div class="billing-blocker-row" *ngFor="let blocker of state.claimBlockers">
            <div>
              <b>{{ blocker.participantName }}</b>
              <small>{{ blocker.claimLabel }} · {{ blocker.blocker }}</small>
            </div>
            <small>{{ blocker.value | currency:'USD':'symbol':'1.0-0' }}</small>
            <button type="button" (click)="queueBlocker.emit(blocker.id)" [disabled]="!access.allowed || blocker.status !== 'blocked'">
              {{ blocker.status === 'blocked' ? 'Queue batch' : blocker.status }}
            </button>
          </div>
        </article>

        <article class="billing-card">
          <header>
            <b>Denial Appeal Review</b>
            <span>Human disposition required</span>
          </header>
          <div class="billing-denial-row" *ngFor="let denial of state.denialReviews">
            <div>
              <b>{{ denial.participantName }}</b>
              <small>{{ denial.denialCode }} · {{ denial.rationale }}</small>
              <small>{{ denial.appealDraft }}</small>
            </div>
            <button type="button" (click)="simulateAppeal.emit(denial.id)" [disabled]="!access.allowed || denial.status !== 'draft'">
              {{ denial.status === 'draft' ? 'Review appeal draft' : denial.status }}
            </button>
          </div>
        </article>
      </div>
    </section>
  `,
})
export class BillingWorkbenchPanelComponent {
  @Input({ required: true }) state!: BillingWorkbenchState;
  @Input({ required: true }) access!: AccessDecision;
  @Output() queueBlocker = new EventEmitter<string>();
  @Output() simulateAppeal = new EventEmitter<string>();

  blockedValue(): number {
    return this.state.claimBlockers.reduce((sum, item) => sum + item.value, 0);
  }

  queuedCount(): number {
    return this.state.claimBlockers.filter((item) => item.status === 'queued-batch').length;
  }

  reviewedCount(): number {
    return this.state.denialReviews.filter((item) => item.status === 'reviewed').length;
  }
}
