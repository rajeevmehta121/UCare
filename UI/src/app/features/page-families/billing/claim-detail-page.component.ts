import { Component } from '@angular/core';

@Component({
  selector: 'cp-billing-claim-detail-page',
  template: `
    <section class="page-family-component" data-screen="billing" data-page="claim-detail">
      <header>
        <b>claim detail</b>
        <span>billing.view · M-ViewApprove</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Billing queues show claim value, blocker, payer, authorization, and human-submit status compactly.</span>
        <span>Validation: Claim submit requires final evidence, units, payer rules, and human approval.</span>
        <span>Security: Billing submit and appeal submit are protected actions with scoped permission and audit.</span>
        <span>Recovery: Payer outages create retryable queued states rather than silent failure.</span>
      </div>
      <button type="button">Open claim detail Workspace</button>
    </section>
  `,
})
export class BillingClaimDetailPageFamilyComponent {
  readonly screenId = 'billing';
  readonly pageFamily = 'claim detail';
  readonly sortOrder = 7;
}
