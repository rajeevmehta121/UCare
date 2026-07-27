import { Component } from '@angular/core';

@Component({
  selector: 'cp-billing-claim-blocker-grid-widget',
  template: `
    <section class="component-family-widget" data-screen="billing" data-component="claim-blocker-grid">
      <header>
        <b>claim blocker grid</b>
        <span>billing.view</span>
      </header>
      <div>
        <span>Validation: Claim submit requires final evidence, units, payer rules, and human approval.</span>
        <span>Security: Billing submit and appeal submit are protected actions with scoped permission and audit.</span>
      </div>
      <button type="button">Review claim blocker grid</button>
    </section>
  `,
})
export class BillingClaimBlockerGridComponentFamilyWidget {
  readonly screenId = 'billing';
  readonly componentFamily = 'claim blocker grid';
  readonly sortOrder = 2;
}
