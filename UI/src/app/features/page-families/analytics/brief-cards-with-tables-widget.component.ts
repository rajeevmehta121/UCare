import { Component } from '@angular/core';

@Component({
  selector: 'cp-analytics-brief-cards-with-tables-widget',
  template: `
    <section class="component-family-widget" data-screen="analytics" data-component="brief-cards-with-tables">
      <header>
        <b>brief cards with tables</b>
        <span>reports.view</span>
      </header>
      <div>
        <span>Validation: Report designer allows controlled datasets and approved formulas only.</span>
        <span>Security: Exports are permissioned, audited, and scoped to current tenant/facility visibility.</span>
      </div>
      <button type="button">Review brief cards with tables</button>
    </section>
  `,
})
export class AnalyticsBriefCardsWithTablesComponentFamilyWidget {
  readonly screenId = 'analytics';
  readonly componentFamily = 'brief cards with tables';
  readonly sortOrder = 1;
}
