import { Component } from '@angular/core';

@Component({
  selector: 'cp-documents-rag-assistant-page',
  template: `
    <section class="page-family-component" data-screen="documents" data-page="rag-assistant">
      <header>
        <b>RAG assistant</b>
        <span>documents.view · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Document rows show owner, sensitivity, storage state, version, retention, and blocker.</span>
        <span>Validation: Availability requires scan pass, retention policy, sensitivity, and owner metadata.</span>
        <span>Security: Document visibility follows sensitivity, relationship authority, and minimum necessary rules.</span>
        <span>Recovery: Backblaze outage queues upload and blocks final document availability.</span>
      </div>
      <button type="button">Open RAG assistant Workspace</button>
    </section>
  `,
})
export class DocumentsRAGAssistantPageFamilyComponent {
  readonly screenId = 'documents';
  readonly pageFamily = 'RAG assistant';
  readonly sortOrder = 8;
}
