import { Component } from '@angular/core';

@Component({
  selector: 'cp-capa-five-whys-widget',
  template: `
    <section class="component-family-widget" data-screen="capa" data-component="five-whys">
      <header>
        <b>five whys</b>
        <span>capa.manage</span>
      </header>
      <div>
        <span>Validation: Effectiveness review blocks closure until evidence and independent review are complete.</span>
        <span>Security: CAPA close enforces independent reviewer and scoped quality permission.</span>
      </div>
      <button type="button">Review five whys</button>
    </section>
  `,
})
export class CapaFiveWhysComponentFamilyWidget {
  readonly screenId = 'capa';
  readonly componentFamily = 'five whys';
  readonly sortOrder = 1;
}
