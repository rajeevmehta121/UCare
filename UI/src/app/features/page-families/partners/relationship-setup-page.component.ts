import { Component } from '@angular/core';

@Component({
  selector: 'cp-partners-relationship-setup-page',
  template: `
    <section class="page-family-component" data-screen="partners" data-page="relationship-setup">
      <header>
        <b>relationship setup</b>
        <span>partner.manage · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Partner work shows request, SLA, invoice, integration, and secure thread state in compact rows.</span>
        <span>Validation: Partner setup requires service scope, contacts, integration, insurance, and data sharing limits.</span>
        <span>Security: Partner portal users never see unrelated participant or operational records.</span>
        <span>Recovery: Integration failures route to monitor and retry queue with disclosure audit.</span>
      </div>
      <button type="button">Open relationship setup Workspace</button>
    </section>
  `,
})
export class PartnersRelationshipSetupPageFamilyComponent {
  readonly screenId = 'partners';
  readonly pageFamily = 'relationship setup';
  readonly sortOrder = 3;
}
