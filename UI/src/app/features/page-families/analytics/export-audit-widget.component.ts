import { Component } from '@angular/core';

@Component({
  selector: 'cp-analytics-export-audit-widget',
  template: `
    <section class="component-family-widget" data-screen="analytics" data-component="export-audit">
      <header>
        <b>export audit</b>
        <span>reports.view</span>
      </header>
      <div>
        <span>Validation: Report designer allows controlled datasets and approved formulas only.</span>
        <span>Security: Exports are permissioned, audited, and scoped to current tenant/facility visibility.</span>
      </div>
      <button type="button">Review export audit</button>
    </section>
  `,
})
export class AnalyticsExportAuditComponentFamilyWidget {
  readonly screenId = 'analytics';
  readonly componentFamily = 'export audit';
  readonly sortOrder = 4;
}
