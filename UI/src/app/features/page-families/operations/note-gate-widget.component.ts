import { Component } from '@angular/core';

@Component({
  selector: 'cp-operations-note-gate-widget',
  template: `
    <section class="component-family-widget" data-screen="operations" data-component="note-gate">
      <header>
        <b>note gate</b>
        <span>service.submit</span>
      </header>
      <div>
        <span>Validation: Final service records require configured note, EVV, authorization, signature, and approval gates.</span>
        <span>Security: Protected clinical and billing actions are separated and independently audited.</span>
      </div>
      <button type="button">Review note gate</button>
    </section>
  `,
})
export class OperationsNoteGateComponentFamilyWidget {
  readonly screenId = 'operations';
  readonly componentFamily = 'note gate';
  readonly sortOrder = 3;
}
