import { Component } from '@angular/core';

@Component({
  selector: 'cp-intake-duplicate-review-widget',
  template: `
    <section class="component-family-widget" data-screen="intake" data-component="duplicate-review">
      <header>
        <b>duplicate review</b>
        <span>intake.view</span>
      </header>
      <div>
        <span>Validation: Eligibility and enrollment submit are blocked by missing required documents or duplicate risk.</span>
        <span>Security: Referral source and diagnostic documents are scoped to intake permissions.</span>
      </div>
      <button type="button">Review duplicate review</button>
    </section>
  `,
})
export class IntakeDuplicateReviewComponentFamilyWidget {
  readonly screenId = 'intake';
  readonly componentFamily = 'duplicate review';
  readonly sortOrder = 2;
}
