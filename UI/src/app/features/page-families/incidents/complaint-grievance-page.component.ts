import { Component } from '@angular/core';

@Component({
  selector: 'cp-incidents-complaint-grievance-page',
  template: `
    <section class="page-family-component" data-screen="incidents" data-page="complaint-grievance">
      <header>
        <b>complaint/grievance</b>
        <span>incident.triage · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Incident screens keep safety actions and reportability facts above longer narratives.</span>
        <span>Validation: Close is blocked by missing medical follow-up, reportability facts, or independent review.</span>
        <span>Security: Serious incident close is protected by separation-of-duty and audit controls.</span>
        <span>Recovery: Voice transcript and attachments stay with the draft if storage is delayed.</span>
      </div>
      <button type="button">Open complaint/grievance Workspace</button>
    </section>
  `,
})
export class IncidentsComplaintGrievancePageFamilyComponent {
  readonly screenId = 'incidents';
  readonly pageFamily = 'complaint/grievance';
  readonly sortOrder = 6;
}
