import { Component } from '@angular/core';

@Component({
  selector: 'cp-company-company-overview-page',
  template: `
    <section class="page-family-component" data-screen="company" data-page="company-overview">
      <header>
        <b>company overview</b>
        <span>company.view · M-ViewApprove</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Dense company/facility rows expose capacity, region, programs, and urgent indicators.</span>
        <span>Validation: Setup blocks missing addresses, time zones, billing responsibility, and enabled programs.</span>
        <span>Security: Organization administration actions require scoped company permissions and audit.</span>
        <span>Recovery: Setup progress autosaves and can be resumed after navigation.</span>
      </div>
      <button type="button">Open company overview Workspace</button>
    </section>
  `,
})
export class CompanyCompanyOverviewPageFamilyComponent {
  readonly screenId = 'company';
  readonly pageFamily = 'company overview';
  readonly sortOrder = 1;
}
