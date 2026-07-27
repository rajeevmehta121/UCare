import { Component } from '@angular/core';

@Component({
  selector: 'cp-billing-batch-controls-widget',
  template: `
    <section class="component-family-widget" data-screen="billing" data-component="batch-controls">
      <header>
        <b>batch controls</b>
        <span>billing.view</span>
      </header>
      <div>
        <span>Validation: Claim submit requires final evidence, units, payer rules, and human approval.</span>
        <span>Security: Billing submit and appeal submit are protected actions with scoped permission and audit.</span>
      </div>
      <button type="button">Review batch controls</button>
    </section>
  `,
})
export class BillingBatchControlsComponentFamilyWidget {
  readonly screenId = 'billing';
  readonly componentFamily = 'batch controls';
  readonly sortOrder = 3;
}
