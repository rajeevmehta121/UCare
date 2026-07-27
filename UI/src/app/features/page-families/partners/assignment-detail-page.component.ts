import { Component } from '@angular/core';

@Component({
  selector: 'cp-partners-assignment-detail-page',
  template: `
    <section class="page-family-component" data-screen="partners" data-page="assignment-detail">
      <header>
        <b>assignment detail</b>
        <span>partner.manage · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Partner work shows request, SLA, invoice, integration, and secure thread state in compact rows.</span>
        <span>Validation: Partner setup requires service scope, contacts, integration, insurance, and data sharing limits.</span>
        <span>Security: Partner portal users never see unrelated participant or operational records.</span>
        <span>Recovery: Integration failures route to monitor and retry queue with disclosure audit.</span>
      </div>
      <button type="button">Open assignment detail Workspace</button>
    </section>
  `,
})
export class PartnersAssignmentDetailPageFamilyComponent {
  readonly screenId = 'partners';
  readonly pageFamily = 'assignment detail';
  readonly sortOrder = 7;
}
