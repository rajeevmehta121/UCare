import { Component } from '@angular/core';

@Component({
  selector: 'cp-incidents-voice-provenance-widget',
  template: `
    <section class="component-family-widget" data-screen="incidents" data-component="voice-provenance">
      <header>
        <b>voice provenance</b>
        <span>incident.triage</span>
      </header>
      <div>
        <span>Validation: Close is blocked by missing medical follow-up, reportability facts, or independent review.</span>
        <span>Security: Serious incident close is protected by separation-of-duty and audit controls.</span>
      </div>
      <button type="button">Review voice provenance</button>
    </section>
  `,
})
export class IncidentsVoiceProvenanceComponentFamilyWidget {
  readonly screenId = 'incidents';
  readonly componentFamily = 'voice provenance';
  readonly sortOrder = 3;
}
