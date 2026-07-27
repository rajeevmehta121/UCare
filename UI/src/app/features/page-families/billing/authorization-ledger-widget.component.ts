import { Component } from '@angular/core';

@Component({
  selector: 'cp-billing-authorization-ledger-widget',
  template: `
    <section class="component-family-widget" data-screen="billing" data-component="authorization-ledger">
      <header>
        <b>authorization ledger</b>
        <span>billing.view</span>
      </header>
      <div>
        <span>Validation: Claim submit requires final evidence, units, payer rules, and human approval.</span>
        <span>Security: Billing submit and appeal submit are protected actions with scoped permission and audit.</span>
      </div>
      <button type="button">Review authorization ledger</button>
    </section>
  `,
})
export class BillingAuthorizationLedgerComponentFamilyWidget {
  readonly screenId = 'billing';
  readonly componentFamily = 'authorization ledger';
  readonly sortOrder = 1;
}
