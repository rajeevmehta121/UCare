import { Component } from '@angular/core';

@Component({
  selector: 'cp-company-setup-checklist-widget',
  template: `
    <section class="component-family-widget" data-screen="company" data-component="setup-checklist">
      <header>
        <b>setup checklist</b>
        <span>company.view</span>
      </header>
      <div>
        <span>Validation: Setup blocks missing addresses, time zones, billing responsibility, and enabled programs.</span>
        <span>Security: Organization administration actions require scoped company permissions and audit.</span>
      </div>
      <button type="button">Review setup checklist</button>
    </section>
  `,
})
export class CompanySetupChecklistComponentFamilyWidget {
  readonly screenId = 'company';
  readonly componentFamily = 'setup checklist';
  readonly sortOrder = 4;
}
