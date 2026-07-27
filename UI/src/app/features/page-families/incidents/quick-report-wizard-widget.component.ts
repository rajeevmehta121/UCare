import { Component } from '@angular/core';

@Component({
  selector: 'cp-incidents-quick-report-wizard-widget',
  template: `
    <section class="component-family-widget" data-screen="incidents" data-component="quick-report-wizard">
      <header>
        <b>quick report wizard</b>
        <span>incident.triage</span>
      </header>
      <div>
        <span>Validation: Close is blocked by missing medical follow-up, reportability facts, or independent review.</span>
        <span>Security: Serious incident close is protected by separation-of-duty and audit controls.</span>
      </div>
      <button type="button">Review quick report wizard</button>
    </section>
  `,
})
export class IncidentsQuickReportWizardComponentFamilyWidget {
  readonly screenId = 'incidents';
  readonly componentFamily = 'quick report wizard';
  readonly sortOrder = 1;
}
