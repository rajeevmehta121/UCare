import { Component } from '@angular/core';

@Component({
  selector: 'cp-capa-evidence-tracker-widget',
  template: `
    <section class="component-family-widget" data-screen="capa" data-component="evidence-tracker">
      <header>
        <b>evidence tracker</b>
        <span>capa.manage</span>
      </header>
      <div>
        <span>Validation: Effectiveness review blocks closure until evidence and independent review are complete.</span>
        <span>Security: CAPA close enforces independent reviewer and scoped quality permission.</span>
      </div>
      <button type="button">Review evidence tracker</button>
    </section>
  `,
})
export class CapaEvidenceTrackerComponentFamilyWidget {
  readonly screenId = 'capa';
  readonly componentFamily = 'evidence tracker';
  readonly sortOrder = 3;
}
