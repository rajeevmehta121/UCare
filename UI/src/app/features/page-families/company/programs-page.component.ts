import { Component } from '@angular/core';

@Component({
  selector: 'cp-company-programs-page',
  template: `
    <section class="page-family-component" data-screen="company" data-page="programs">
      <header>
        <b>programs</b>
        <span>company.view · M-ViewApprove</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Dense company/facility rows expose capacity, region, programs, and urgent indicators.</span>
        <span>Validation: Setup blocks missing addresses, time zones, billing responsibility, and enabled programs.</span>
        <span>Security: Organization administration actions require scoped company permissions and audit.</span>
        <span>Recovery: Setup progress autosaves and can be resumed after navigation.</span>
      </div>
      <button type="button">Open programs Workspace</button>
    </section>
  `,
})
export class CompanyProgramsPageFamilyComponent {
  readonly screenId = 'company';
  readonly pageFamily = 'programs';
  readonly sortOrder = 6;
}
