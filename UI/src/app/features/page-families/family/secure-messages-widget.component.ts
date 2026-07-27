import { Component } from '@angular/core';

@Component({
  selector: 'cp-family-secure-messages-widget',
  template: `
    <section class="component-family-widget" data-screen="family" data-component="secure-messages">
      <header>
        <b>secure messages</b>
        <span>family.access</span>
      </header>
      <div>
        <span>Validation: Signatures and sharing require correct authority, current form version, and consent.</span>
        <span>Security: Family users receive only approved progress and minimum necessary details.</span>
      </div>
      <button type="button">Review secure messages</button>
    </section>
  `,
})
export class FamilySecureMessagesComponentFamilyWidget {
  readonly screenId = 'family';
  readonly componentFamily = 'secure messages';
  readonly sortOrder = 4;
}
