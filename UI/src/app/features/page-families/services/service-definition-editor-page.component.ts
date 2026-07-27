import { Component } from '@angular/core';

@Component({
  selector: 'cp-services-service-definition-editor-page',
  template: `
    <section class="page-family-component" data-screen="services" data-page="service-definition-editor">
      <header>
        <b>service definition editor</b>
        <span>services.manage · D-Preferred</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Service catalog rows expose rate, unit, credential, payer, authorization, and version state.</span>
        <span>Validation: Service publish blocks missing units, rates, credentials, authorization mapping, or incompatible package rules.</span>
        <span>Security: Service definition changes require services permission and preserve historical billing reproducibility.</span>
        <span>Recovery: Draft service versions and package conflicts survive navigation and failed validation.</span>
      </div>
      <button type="button">Open service definition editor Workspace</button>
    </section>
  `,
})
export class ServicesServiceDefinitionEditorPageFamilyComponent {
  readonly screenId = 'services';
  readonly pageFamily = 'service definition editor';
  readonly sortOrder = 2;
}
