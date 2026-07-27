import { Component } from '@angular/core';

@Component({
  selector: 'cp-partners-partner-directory-widget',
  template: `
    <section class="component-family-widget" data-screen="partners" data-component="partner-directory">
      <header>
        <b>partner directory</b>
        <span>partner.manage</span>
      </header>
      <div>
        <span>Validation: Partner setup requires service scope, contacts, integration, insurance, and data sharing limits.</span>
        <span>Security: Partner portal users never see unrelated participant or operational records.</span>
      </div>
      <button type="button">Review partner directory</button>
    </section>
  `,
})
export class PartnersPartnerDirectoryComponentFamilyWidget {
  readonly screenId = 'partners';
  readonly componentFamily = 'partner directory';
  readonly sortOrder = 1;
}
