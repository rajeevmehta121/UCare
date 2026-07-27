import { Component } from '@angular/core';

@Component({
  selector: 'cp-operations-family-update-preview-widget',
  template: `
    <section class="component-family-widget" data-screen="operations" data-component="family-update-preview">
      <header>
        <b>family update preview</b>
        <span>service.submit</span>
      </header>
      <div>
        <span>Validation: Final service records require configured note, EVV, authorization, signature, and approval gates.</span>
        <span>Security: Protected clinical and billing actions are separated and independently audited.</span>
      </div>
      <button type="button">Review family update preview</button>
    </section>
  `,
})
export class OperationsFamilyUpdatePreviewComponentFamilyWidget {
  readonly screenId = 'operations';
  readonly componentFamily = 'family update preview';
  readonly sortOrder = 4;
}
