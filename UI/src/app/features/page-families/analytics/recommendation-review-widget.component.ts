import { Component } from '@angular/core';

@Component({
  selector: 'cp-analytics-recommendation-review-widget',
  template: `
    <section class="component-family-widget" data-screen="analytics" data-component="recommendation-review">
      <header>
        <b>recommendation review</b>
        <span>reports.view</span>
      </header>
      <div>
        <span>Validation: Report designer allows controlled datasets and approved formulas only.</span>
        <span>Security: Exports are permissioned, audited, and scoped to current tenant/facility visibility.</span>
      </div>
      <button type="button">Review recommendation review</button>
    </section>
  `,
})
export class AnalyticsRecommendationReviewComponentFamilyWidget {
  readonly screenId = 'analytics';
  readonly componentFamily = 'recommendation review';
  readonly sortOrder = 3;
}
