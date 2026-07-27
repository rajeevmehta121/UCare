import { Component } from '@angular/core';

@Component({
  selector: 'cp-family-home-page',
  template: `
    <section class="page-family-component" data-screen="family" data-page="home">
      <header>
        <b>home</b>
        <span>family.access · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Family screens use comfortable density but retain compact operational status rows.</span>
        <span>Validation: Signatures and sharing require correct authority, current form version, and consent.</span>
        <span>Security: Family users receive only approved progress and minimum necessary details.</span>
        <span>Recovery: Uploads and forms remain pending if storage or network is unavailable.</span>
      </div>
      <button type="button">Open home Workspace</button>
    </section>
  `,
})
export class FamilyHomePageFamilyComponent {
  readonly screenId = 'family';
  readonly pageFamily = 'home';
  readonly sortOrder = 1;
}
