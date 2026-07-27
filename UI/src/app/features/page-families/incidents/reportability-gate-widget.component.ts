import { Component } from '@angular/core';

@Component({
  selector: 'cp-incidents-reportability-gate-widget',
  template: `
    <section class="component-family-widget" data-screen="incidents" data-component="reportability-gate">
      <header>
        <b>reportability gate</b>
        <span>incident.triage</span>
      </header>
      <div>
        <span>Validation: Close is blocked by missing medical follow-up, reportability facts, or independent review.</span>
        <span>Security: Serious incident close is protected by separation-of-duty and audit controls.</span>
      </div>
      <button type="button">Review reportability gate</button>
    </section>
  `,
})
export class IncidentsReportabilityGateComponentFamilyWidget {
  readonly screenId = 'incidents';
  readonly componentFamily = 'reportability gate';
  readonly sortOrder = 4;
}
