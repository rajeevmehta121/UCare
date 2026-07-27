import { Component } from '@angular/core';

@Component({
  selector: 'cp-analytics-morning-brief-page',
  template: `
    <section class="page-family-component" data-screen="analytics" data-page="morning-brief">
      <header>
        <b>morning brief</b>
        <span>reports.view · M-ViewApprove</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Analytics never relies on giant KPI cards; every insight has table-backed evidence.</span>
        <span>Validation: Report designer allows controlled datasets and approved formulas only.</span>
        <span>Security: Exports are permissioned, audited, and scoped to current tenant/facility visibility.</span>
        <span>Recovery: AI unavailable state preserves manual report workflows and flags stale recommendations.</span>
      </div>
      <button type="button">Open morning brief Workspace</button>
    </section>
  `,
})
export class AnalyticsMorningBriefPageFamilyComponent {
  readonly screenId = 'analytics';
  readonly pageFamily = 'morning brief';
  readonly sortOrder = 1;
}
