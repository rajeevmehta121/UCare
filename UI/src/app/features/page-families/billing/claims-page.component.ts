import { Component } from '@angular/core';

@Component({
  selector: 'cp-billing-claims-page',
  template: `
    <section class="page-family-component" data-screen="billing" data-page="claims">
      <header>
        <b>claims</b>
        <span>billing.view · M-ViewApprove</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Billing queues show claim value, blocker, payer, authorization, and human-submit status compactly.</span>
        <span>Validation: Claim submit requires final evidence, units, payer rules, and human approval.</span>
        <span>Security: Billing submit and appeal submit are protected actions with scoped permission and audit.</span>
        <span>Recovery: Payer outages create retryable queued states rather than silent failure.</span>
      </div>
      <button type="button">Open claims Workspace</button>
    </section>
  `,
})
export class BillingClaimsPageFamilyComponent {
  readonly screenId = 'billing';
  readonly pageFamily = 'claims';
  readonly sortOrder = 6;
}
