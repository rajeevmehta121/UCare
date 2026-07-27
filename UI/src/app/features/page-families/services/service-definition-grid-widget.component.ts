import { Component } from '@angular/core';

@Component({
  selector: 'cp-services-service-definition-grid-widget',
  template: `
    <section class="component-family-widget" data-screen="services" data-component="service-definition-grid">
      <header>
        <b>service definition grid</b>
        <span>services.manage</span>
      </header>
      <div>
        <span>Validation: Service publish blocks missing units, rates, credentials, authorization mapping, or incompatible package rules.</span>
        <span>Security: Service definition changes require services permission and preserve historical billing reproducibility.</span>
      </div>
      <button type="button">Review service definition grid</button>
    </section>
  `,
})
export class ServicesServiceDefinitionGridComponentFamilyWidget {
  readonly screenId = 'services';
  readonly componentFamily = 'service definition grid';
  readonly sortOrder = 1;
}
