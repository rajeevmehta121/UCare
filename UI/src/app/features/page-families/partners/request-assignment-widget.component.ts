import { Component } from '@angular/core';

@Component({
  selector: 'cp-partners-request-assignment-widget',
  template: `
    <section class="component-family-widget" data-screen="partners" data-component="request-assignment">
      <header>
        <b>request assignment</b>
        <span>partner.manage</span>
      </header>
      <div>
        <span>Validation: Partner setup requires service scope, contacts, integration, insurance, and data sharing limits.</span>
        <span>Security: Partner portal users never see unrelated participant or operational records.</span>
      </div>
      <button type="button">Review request assignment</button>
    </section>
  `,
})
export class PartnersRequestAssignmentComponentFamilyWidget {
  readonly screenId = 'partners';
  readonly componentFamily = 'request assignment';
  readonly sortOrder = 2;
}
