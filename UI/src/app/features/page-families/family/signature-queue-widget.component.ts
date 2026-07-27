import { Component } from '@angular/core';

@Component({
  selector: 'cp-family-signature-queue-widget',
  template: `
    <section class="component-family-widget" data-screen="family" data-component="signature-queue">
      <header>
        <b>signature queue</b>
        <span>family.access</span>
      </header>
      <div>
        <span>Validation: Signatures and sharing require correct authority, current form version, and consent.</span>
        <span>Security: Family users receive only approved progress and minimum necessary details.</span>
      </div>
      <button type="button">Review signature queue</button>
    </section>
  `,
})
export class FamilySignatureQueueComponentFamilyWidget {
  readonly screenId = 'family';
  readonly componentFamily = 'signature queue';
  readonly sortOrder = 3;
}
