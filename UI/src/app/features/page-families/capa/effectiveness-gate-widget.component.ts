import { Component } from '@angular/core';

@Component({
  selector: 'cp-capa-effectiveness-gate-widget',
  template: `
    <section class="component-family-widget" data-screen="capa" data-component="effectiveness-gate">
      <header>
        <b>effectiveness gate</b>
        <span>capa.manage</span>
      </header>
      <div>
        <span>Validation: Effectiveness review blocks closure until evidence and independent review are complete.</span>
        <span>Security: CAPA close enforces independent reviewer and scoped quality permission.</span>
      </div>
      <button type="button">Review effectiveness gate</button>
    </section>
  `,
})
export class CapaEffectivenessGateComponentFamilyWidget {
  readonly screenId = 'capa';
  readonly componentFamily = 'effectiveness gate';
  readonly sortOrder = 4;
}
