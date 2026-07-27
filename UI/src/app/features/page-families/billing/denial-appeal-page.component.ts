import { Component } from '@angular/core';

@Component({
  selector: 'cp-billing-denial-appeal-page',
  template: `
    <section class="page-family-component" data-screen="billing" data-page="denial-appeal">
      <header>
        <b>denial appeal</b>
        <span>billing.view · M-ViewApprove</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Billing queues show claim value, blocker, payer, authorization, and human-submit status compactly.</span>
        <span>Validation: Claim submit requires final evidence, units, payer rules, and human approval.</span>
        <span>Security: Billing submit and appeal submit are protected actions with scoped permission and audit.</span>
        <span>Recovery: Payer outages create retryable queued states rather than silent failure.</span>
      </div>
      <button type="button">Open denial appeal Workspace</button>
    </section>
  `,
})
export class BillingDenialAppealPageFamilyComponent {
  readonly screenId = 'billing';
  readonly pageFamily = 'denial appeal';
  readonly sortOrder = 8;
}
