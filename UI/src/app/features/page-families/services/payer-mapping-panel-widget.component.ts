import { Component } from '@angular/core';

@Component({
  selector: 'cp-services-payer-mapping-panel-widget',
  template: `
    <section class="component-family-widget" data-screen="services" data-component="payer-mapping-panel">
      <header>
        <b>payer mapping panel</b>
        <span>services.manage</span>
      </header>
      <div>
        <span>Validation: Service publish blocks missing units, rates, credentials, authorization mapping, or incompatible package rules.</span>
        <span>Security: Service definition changes require services permission and preserve historical billing reproducibility.</span>
      </div>
      <button type="button">Review payer mapping panel</button>
    </section>
  `,
})
export class ServicesPayerMappingPanelComponentFamilyWidget {
  readonly screenId = 'services';
  readonly componentFamily = 'payer mapping panel';
  readonly sortOrder = 2;
}
