import { Component } from '@angular/core';

@Component({
  selector: 'cp-capa-action-owner-grid-widget',
  template: `
    <section class="component-family-widget" data-screen="capa" data-component="action-owner-grid">
      <header>
        <b>action owner grid</b>
        <span>capa.manage</span>
      </header>
      <div>
        <span>Validation: Effectiveness review blocks closure until evidence and independent review are complete.</span>
        <span>Security: CAPA close enforces independent reviewer and scoped quality permission.</span>
      </div>
      <button type="button">Review action owner grid</button>
    </section>
  `,
})
export class CapaActionOwnerGridComponentFamilyWidget {
  readonly screenId = 'capa';
  readonly componentFamily = 'action owner grid';
  readonly sortOrder = 2;
}
