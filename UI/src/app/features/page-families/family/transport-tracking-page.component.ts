import { Component } from '@angular/core';

@Component({
  selector: 'cp-family-transport-tracking-page',
  template: `
    <section class="page-family-component" data-screen="family" data-page="transport-tracking">
      <header>
        <b>transport tracking</b>
        <span>family.access · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Family screens use comfortable density but retain compact operational status rows.</span>
        <span>Validation: Signatures and sharing require correct authority, current form version, and consent.</span>
        <span>Security: Family users receive only approved progress and minimum necessary details.</span>
        <span>Recovery: Uploads and forms remain pending if storage or network is unavailable.</span>
      </div>
      <button type="button">Open transport tracking Workspace</button>
    </section>
  `,
})
export class FamilyTransportTrackingPageFamilyComponent {
  readonly screenId = 'family';
  readonly pageFamily = 'transport tracking';
  readonly sortOrder = 4;
}
