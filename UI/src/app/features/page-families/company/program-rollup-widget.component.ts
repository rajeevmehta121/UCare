import { Component } from '@angular/core';

@Component({
  selector: 'cp-company-program-rollup-widget',
  template: `
    <section class="component-family-widget" data-screen="company" data-component="program-rollup">
      <header>
        <b>program rollup</b>
        <span>company.view</span>
      </header>
      <div>
        <span>Validation: Setup blocks missing addresses, time zones, billing responsibility, and enabled programs.</span>
        <span>Security: Organization administration actions require scoped company permissions and audit.</span>
      </div>
      <button type="button">Review program rollup</button>
    </section>
  `,
})
export class CompanyProgramRollupComponentFamilyWidget {
  readonly screenId = 'company';
  readonly componentFamily = 'program rollup';
  readonly sortOrder = 2;
}
