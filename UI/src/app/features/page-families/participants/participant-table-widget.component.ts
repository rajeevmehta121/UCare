import { Component } from '@angular/core';

@Component({
  selector: 'cp-participants-participant-table-widget',
  template: `
    <section class="component-family-widget" data-screen="participants" data-component="participant-table">
      <header>
        <b>participant table</b>
        <span>people.view</span>
      </header>
      <div>
        <span>Validation: Duplicate prevention, required demographics, payer readiness, and relationship authority are surfaced.</span>
        <span>Security: Family/partner views never inherit employee-level detail exposure.</span>
      </div>
      <button type="button">Review participant table</button>
    </section>
  `,
})
export class ParticipantsParticipantTableComponentFamilyWidget {
  readonly screenId = 'participants';
  readonly componentFamily = 'participant table';
  readonly sortOrder = 1;
}
