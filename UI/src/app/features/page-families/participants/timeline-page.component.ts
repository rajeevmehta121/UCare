import { Component } from '@angular/core';

@Component({
  selector: 'cp-participants-timeline-page',
  template: `
    <section class="page-family-component" data-screen="participants" data-page="timeline">
      <header>
        <b>timeline</b>
        <span>people.view · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Participant rows keep identifiers, payer, status, next service, and alert risk in one scan line.</span>
        <span>Validation: Duplicate prevention, required demographics, payer readiness, and relationship authority are surfaced.</span>
        <span>Security: Family/partner views never inherit employee-level detail exposure.</span>
        <span>Recovery: Person edits remain drafts until submit validation and permission checks pass.</span>
      </div>
      <button type="button">Open timeline Workspace</button>
    </section>
  `,
})
export class ParticipantsTimelinePageFamilyComponent {
  readonly screenId = 'participants';
  readonly pageFamily = 'timeline';
  readonly sortOrder = 6;
}
