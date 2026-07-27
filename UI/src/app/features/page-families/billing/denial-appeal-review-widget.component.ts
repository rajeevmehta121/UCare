import { Component } from '@angular/core';

@Component({
  selector: 'cp-billing-denial-appeal-review-widget',
  template: `
    <section class="component-family-widget" data-screen="billing" data-component="denial-appeal-review">
      <header>
        <b>denial appeal review</b>
        <span>billing.view</span>
      </header>
      <div>
        <span>Validation: Claim submit requires final evidence, units, payer rules, and human approval.</span>
        <span>Security: Billing submit and appeal submit are protected actions with scoped permission and audit.</span>
      </div>
      <button type="button">Review denial appeal review</button>
    </section>
  `,
})
export class BillingDenialAppealReviewComponentFamilyWidget {
  readonly screenId = 'billing';
  readonly componentFamily = 'denial appeal review';
  readonly sortOrder = 4;
}
