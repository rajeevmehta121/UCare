import { Component } from '@angular/core';

@Component({
  selector: 'cp-company-facility-comparison-grid-widget',
  template: `
    <section class="component-family-widget" data-screen="company" data-component="facility-comparison-grid">
      <header>
        <b>facility comparison grid</b>
        <span>company.view</span>
      </header>
      <div>
        <span>Validation: Setup blocks missing addresses, time zones, billing responsibility, and enabled programs.</span>
        <span>Security: Organization administration actions require scoped company permissions and audit.</span>
      </div>
      <button type="button">Review facility comparison grid</button>
    </section>
  `,
})
export class CompanyFacilityComparisonGridComponentFamilyWidget {
  readonly screenId = 'company';
  readonly componentFamily = 'facility comparison grid';
  readonly sortOrder = 1;
}
