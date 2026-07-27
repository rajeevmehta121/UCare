import { Component } from '@angular/core';

@Component({
  selector: 'cp-operations-service-exception-grid-widget',
  template: `
    <section class="component-family-widget" data-screen="operations" data-component="service-exception-grid">
      <header>
        <b>service exception grid</b>
        <span>service.submit</span>
      </header>
      <div>
        <span>Validation: Final service records require configured note, EVV, authorization, signature, and approval gates.</span>
        <span>Security: Protected clinical and billing actions are separated and independently audited.</span>
      </div>
      <button type="button">Review service exception grid</button>
    </section>
  `,
})
export class OperationsServiceExceptionGridComponentFamilyWidget {
  readonly screenId = 'operations';
  readonly componentFamily = 'service exception grid';
  readonly sortOrder = 2;
}
