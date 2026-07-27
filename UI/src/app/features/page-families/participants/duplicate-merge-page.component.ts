import { Component } from '@angular/core';

@Component({
  selector: 'cp-participants-duplicate-merge-page',
  template: `
    <section class="page-family-component" data-screen="participants" data-page="duplicate-merge">
      <header>
        <b>duplicate merge</b>
        <span>people.view · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Participant rows keep identifiers, payer, status, next service, and alert risk in one scan line.</span>
        <span>Validation: Duplicate prevention, required demographics, payer readiness, and relationship authority are surfaced.</span>
        <span>Security: Family/partner views never inherit employee-level detail exposure.</span>
        <span>Recovery: Person edits remain drafts until submit validation and permission checks pass.</span>
      </div>
      <button type="button">Open duplicate merge Workspace</button>
    </section>
  `,
})
export class ParticipantsDuplicateMergePageFamilyComponent {
  readonly screenId = 'participants';
  readonly pageFamily = 'duplicate merge';
  readonly sortOrder = 5;
}
