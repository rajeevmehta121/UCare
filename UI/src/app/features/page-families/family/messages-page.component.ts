import { Component } from '@angular/core';

@Component({
  selector: 'cp-family-messages-page',
  template: `
    <section class="page-family-component" data-screen="family" data-page="messages">
      <header>
        <b>messages</b>
        <span>family.access · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Family screens use comfortable density but retain compact operational status rows.</span>
        <span>Validation: Signatures and sharing require correct authority, current form version, and consent.</span>
        <span>Security: Family users receive only approved progress and minimum necessary details.</span>
        <span>Recovery: Uploads and forms remain pending if storage or network is unavailable.</span>
      </div>
      <button type="button">Open messages Workspace</button>
    </section>
  `,
})
export class FamilyMessagesPageFamilyComponent {
  readonly screenId = 'family';
  readonly pageFamily = 'messages';
  readonly sortOrder = 7;
}
