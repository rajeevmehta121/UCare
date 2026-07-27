import { Component } from '@angular/core';

@Component({
  selector: 'cp-medication-controlled-inventory-panel-widget',
  template: `
    <section class="component-family-widget" data-screen="medication" data-component="controlled-inventory-panel">
      <header>
        <b>controlled inventory panel</b>
        <span>medication.review</span>
      </header>
      <div>
        <span>Validation: Administration/refusal requires identity, active order, timing, reason, and nurse review when configured.</span>
        <span>Security: Medication finalization requires medication permissions and audit-grade evidence.</span>
      </div>
      <button type="button">Review controlled inventory panel</button>
    </section>
  `,
})
export class MedicationControlledInventoryPanelComponentFamilyWidget {
  readonly screenId = 'medication';
  readonly componentFamily = 'controlled inventory panel';
  readonly sortOrder = 4;
}
