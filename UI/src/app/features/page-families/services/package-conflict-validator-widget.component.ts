import { Component } from '@angular/core';

@Component({
  selector: 'cp-services-package-conflict-validator-widget',
  template: `
    <section class="component-family-widget" data-screen="services" data-component="package-conflict-validator">
      <header>
        <b>package conflict validator</b>
        <span>services.manage</span>
      </header>
      <div>
        <span>Validation: Service publish blocks missing units, rates, credentials, authorization mapping, or incompatible package rules.</span>
        <span>Security: Service definition changes require services permission and preserve historical billing reproducibility.</span>
      </div>
      <button type="button">Review package conflict validator</button>
    </section>
  `,
})
export class ServicesPackageConflictValidatorComponentFamilyWidget {
  readonly screenId = 'services';
  readonly componentFamily = 'package conflict validator';
  readonly sortOrder = 4;
}
