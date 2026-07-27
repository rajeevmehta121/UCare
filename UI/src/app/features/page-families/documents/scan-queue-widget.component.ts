import { Component } from '@angular/core';

@Component({
  selector: 'cp-documents-scan-queue-widget',
  template: `
    <section class="component-family-widget" data-screen="documents" data-component="scan-queue">
      <header>
        <b>scan queue</b>
        <span>documents.view</span>
      </header>
      <div>
        <span>Validation: Availability requires scan pass, retention policy, sensitivity, and owner metadata.</span>
        <span>Security: Document visibility follows sensitivity, relationship authority, and minimum necessary rules.</span>
      </div>
      <button type="button">Review scan queue</button>
    </section>
  `,
})
export class DocumentsScanQueueComponentFamilyWidget {
  readonly screenId = 'documents';
  readonly componentFamily = 'scan queue';
  readonly sortOrder = 2;
}
