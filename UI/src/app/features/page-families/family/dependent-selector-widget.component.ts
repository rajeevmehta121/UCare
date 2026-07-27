import { Component } from '@angular/core';

@Component({
  selector: 'cp-family-dependent-selector-widget',
  template: `
    <section class="component-family-widget" data-screen="family" data-component="dependent-selector">
      <header>
        <b>dependent selector</b>
        <span>family.access</span>
      </header>
      <div>
        <span>Validation: Signatures and sharing require correct authority, current form version, and consent.</span>
        <span>Security: Family users receive only approved progress and minimum necessary details.</span>
      </div>
      <button type="button">Review dependent selector</button>
    </section>
  `,
})
export class FamilyDependentSelectorComponentFamilyWidget {
  readonly screenId = 'family';
  readonly componentFamily = 'dependent selector';
  readonly sortOrder = 1;
}
