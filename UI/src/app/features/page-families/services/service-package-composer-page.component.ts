import { Component } from '@angular/core';

@Component({
  selector: 'cp-services-service-package-composer-page',
  template: `
    <section class="page-family-component" data-screen="services" data-page="service-package-composer">
      <header>
        <b>service package composer</b>
        <span>services.manage · D-Preferred</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Service catalog rows expose rate, unit, credential, payer, authorization, and version state.</span>
        <span>Validation: Service publish blocks missing units, rates, credentials, authorization mapping, or incompatible package rules.</span>
        <span>Security: Service definition changes require services permission and preserve historical billing reproducibility.</span>
        <span>Recovery: Draft service versions and package conflicts survive navigation and failed validation.</span>
      </div>
      <button type="button">Open service package composer Workspace</button>
    </section>
  `,
})
export class ServicesServicePackageComposerPageFamilyComponent {
  readonly screenId = 'services';
  readonly pageFamily = 'service package composer';
  readonly sortOrder = 3;
}
