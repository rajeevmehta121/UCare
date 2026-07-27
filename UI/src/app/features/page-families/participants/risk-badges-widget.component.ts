import { Component } from '@angular/core';

@Component({
  selector: 'cp-participants-risk-badges-widget',
  template: `
    <section class="component-family-widget" data-screen="participants" data-component="risk-badges">
      <header>
        <b>risk badges</b>
        <span>people.view</span>
      </header>
      <div>
        <span>Validation: Duplicate prevention, required demographics, payer readiness, and relationship authority are surfaced.</span>
        <span>Security: Family/partner views never inherit employee-level detail exposure.</span>
      </div>
      <button type="button">Review risk badges</button>
    </section>
  `,
})
export class ParticipantsRiskBadgesComponentFamilyWidget {
  readonly screenId = 'participants';
  readonly componentFamily = 'risk badges';
  readonly sortOrder = 3;
}
