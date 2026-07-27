import { Component } from '@angular/core';

@Component({
  selector: 'cp-services-credential-requirement-matrix-widget',
  template: `
    <section class="component-family-widget" data-screen="services" data-component="credential-requirement-matrix">
      <header>
        <b>credential requirement matrix</b>
        <span>services.manage</span>
      </header>
      <div>
        <span>Validation: Service publish blocks missing units, rates, credentials, authorization mapping, or incompatible package rules.</span>
        <span>Security: Service definition changes require services permission and preserve historical billing reproducibility.</span>
      </div>
      <button type="button">Review credential requirement matrix</button>
    </section>
  `,
})
export class ServicesCredentialRequirementMatrixComponentFamilyWidget {
  readonly screenId = 'services';
  readonly componentFamily = 'credential requirement matrix';
  readonly sortOrder = 3;
}
