import { Component } from '@angular/core';

@Component({
  selector: 'cp-incidents-triage-checklist-widget',
  template: `
    <section class="component-family-widget" data-screen="incidents" data-component="triage-checklist">
      <header>
        <b>triage checklist</b>
        <span>incident.triage</span>
      </header>
      <div>
        <span>Validation: Close is blocked by missing medical follow-up, reportability facts, or independent review.</span>
        <span>Security: Serious incident close is protected by separation-of-duty and audit controls.</span>
      </div>
      <button type="button">Review triage checklist</button>
    </section>
  `,
})
export class IncidentsTriageChecklistComponentFamilyWidget {
  readonly screenId = 'incidents';
  readonly componentFamily = 'triage checklist';
  readonly sortOrder = 2;
}
