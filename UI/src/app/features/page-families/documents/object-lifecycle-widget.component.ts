import { Component } from '@angular/core';

@Component({
  selector: 'cp-documents-object-lifecycle-widget',
  template: `
    <section class="component-family-widget" data-screen="documents" data-component="object-lifecycle">
      <header>
        <b>object lifecycle</b>
        <span>documents.view</span>
      </header>
      <div>
        <span>Validation: Availability requires scan pass, retention policy, sensitivity, and owner metadata.</span>
        <span>Security: Document visibility follows sensitivity, relationship authority, and minimum necessary rules.</span>
      </div>
      <button type="button">Review object lifecycle</button>
    </section>
  `,
})
export class DocumentsObjectLifecycleComponentFamilyWidget {
  readonly screenId = 'documents';
  readonly componentFamily = 'object lifecycle';
  readonly sortOrder = 1;
}
