import { Component } from '@angular/core';

@Component({
  selector: 'cp-analytics-ai-usage-page',
  template: `
    <section class="page-family-component" data-screen="analytics" data-page="ai-usage">
      <header>
        <b>AI usage</b>
        <span>reports.view · M-ViewApprove</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Analytics never relies on giant KPI cards; every insight has table-backed evidence.</span>
        <span>Validation: Report designer allows controlled datasets and approved formulas only.</span>
        <span>Security: Exports are permissioned, audited, and scoped to current tenant/facility visibility.</span>
        <span>Recovery: AI unavailable state preserves manual report workflows and flags stale recommendations.</span>
      </div>
      <button type="button">Open AI usage Workspace</button>
    </section>
  `,
})
export class AnalyticsAIUsagePageFamilyComponent {
  readonly screenId = 'analytics';
  readonly pageFamily = 'AI usage';
  readonly sortOrder = 6;
}
