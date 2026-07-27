import { Component } from '@angular/core';

@Component({
  selector: 'cp-documents-version-history-widget',
  template: `
    <section class="component-family-widget" data-screen="documents" data-component="version-history">
      <header>
        <b>version history</b>
        <span>documents.view</span>
      </header>
      <div>
        <span>Validation: Availability requires scan pass, retention policy, sensitivity, and owner metadata.</span>
        <span>Security: Document visibility follows sensitivity, relationship authority, and minimum necessary rules.</span>
      </div>
      <button type="button">Review version history</button>
    </section>
  `,
})
export class DocumentsVersionHistoryComponentFamilyWidget {
  readonly screenId = 'documents';
  readonly componentFamily = 'version history';
  readonly sortOrder = 3;
}
