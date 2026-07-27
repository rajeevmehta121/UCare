import { Component } from '@angular/core';

@Component({
  selector: 'cp-documents-retention-legal-hold-widget',
  template: `
    <section class="component-family-widget" data-screen="documents" data-component="retention-legal-hold">
      <header>
        <b>retention/legal hold</b>
        <span>documents.view</span>
      </header>
      <div>
        <span>Validation: Availability requires scan pass, retention policy, sensitivity, and owner metadata.</span>
        <span>Security: Document visibility follows sensitivity, relationship authority, and minimum necessary rules.</span>
      </div>
      <button type="button">Review retention/legal hold</button>
    </section>
  `,
})
export class DocumentsRetentionLegalHoldComponentFamilyWidget {
  readonly screenId = 'documents';
  readonly componentFamily = 'retention/legal hold';
  readonly sortOrder = 4;
}
