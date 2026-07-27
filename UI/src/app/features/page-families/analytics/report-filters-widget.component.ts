import { Component } from '@angular/core';

@Component({
  selector: 'cp-analytics-report-filters-widget',
  template: `
    <section class="component-family-widget" data-screen="analytics" data-component="report-filters">
      <header>
        <b>report filters</b>
        <span>reports.view</span>
      </header>
      <div>
        <span>Validation: Report designer allows controlled datasets and approved formulas only.</span>
        <span>Security: Exports are permissioned, audited, and scoped to current tenant/facility visibility.</span>
      </div>
      <button type="button">Review report filters</button>
    </section>
  `,
})
export class AnalyticsReportFiltersComponentFamilyWidget {
  readonly screenId = 'analytics';
  readonly componentFamily = 'report filters';
  readonly sortOrder = 2;
}
