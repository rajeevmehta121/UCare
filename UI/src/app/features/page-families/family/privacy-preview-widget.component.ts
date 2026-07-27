import { Component } from '@angular/core';

@Component({
  selector: 'cp-family-privacy-preview-widget',
  template: `
    <section class="component-family-widget" data-screen="family" data-component="privacy-preview">
      <header>
        <b>privacy preview</b>
        <span>family.access</span>
      </header>
      <div>
        <span>Validation: Signatures and sharing require correct authority, current form version, and consent.</span>
        <span>Security: Family users receive only approved progress and minimum necessary details.</span>
      </div>
      <button type="button">Review privacy preview</button>
    </section>
  `,
})
export class FamilyPrivacyPreviewComponentFamilyWidget {
  readonly screenId = 'family';
  readonly componentFamily = 'privacy preview';
  readonly sortOrder = 2;
}
