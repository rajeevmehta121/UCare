import { Component } from '@angular/core';

@Component({
  selector: 'cp-documents-upload-scan-page',
  template: `
    <section class="page-family-component" data-screen="documents" data-page="upload-scan">
      <header>
        <b>upload/scan</b>
        <span>documents.view · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Document rows show owner, sensitivity, storage state, version, retention, and blocker.</span>
        <span>Validation: Availability requires scan pass, retention policy, sensitivity, and owner metadata.</span>
        <span>Security: Document visibility follows sensitivity, relationship authority, and minimum necessary rules.</span>
        <span>Recovery: Backblaze outage queues upload and blocks final document availability.</span>
      </div>
      <button type="button">Open upload/scan Workspace</button>
    </section>
  `,
})
export class DocumentsUploadScanPageFamilyComponent {
  readonly screenId = 'documents';
  readonly pageFamily = 'upload/scan';
  readonly sortOrder = 2;
}
