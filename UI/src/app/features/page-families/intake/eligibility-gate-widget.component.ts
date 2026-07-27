import { Component } from '@angular/core';

@Component({
  selector: 'cp-intake-eligibility-gate-widget',
  template: `
    <section class="component-family-widget" data-screen="intake" data-component="eligibility-gate">
      <header>
        <b>eligibility gate</b>
        <span>intake.view</span>
      </header>
      <div>
        <span>Validation: Eligibility and enrollment submit are blocked by missing required documents or duplicate risk.</span>
        <span>Security: Referral source and diagnostic documents are scoped to intake permissions.</span>
      </div>
      <button type="button">Review eligibility gate</button>
    </section>
  `,
})
export class IntakeEligibilityGateComponentFamilyWidget {
  readonly screenId = 'intake';
  readonly componentFamily = 'eligibility gate';
  readonly sortOrder = 3;
}
