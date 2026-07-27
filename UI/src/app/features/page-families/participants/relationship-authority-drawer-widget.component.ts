import { Component } from '@angular/core';

@Component({
  selector: 'cp-participants-relationship-authority-drawer-widget',
  template: `
    <section class="component-family-widget" data-screen="participants" data-component="relationship-authority-drawer">
      <header>
        <b>relationship authority drawer</b>
        <span>people.view</span>
      </header>
      <div>
        <span>Validation: Duplicate prevention, required demographics, payer readiness, and relationship authority are surfaced.</span>
        <span>Security: Family/partner views never inherit employee-level detail exposure.</span>
      </div>
      <button type="button">Review relationship authority drawer</button>
    </section>
  `,
})
export class ParticipantsRelationshipAuthorityDrawerComponentFamilyWidget {
  readonly screenId = 'participants';
  readonly componentFamily = 'relationship authority drawer';
  readonly sortOrder = 2;
}
