import { Component } from '@angular/core';

@Component({
  selector: 'cp-medication-order-validation-widget',
  template: `
    <section class="component-family-widget" data-screen="medication" data-component="order-validation">
      <header>
        <b>order validation</b>
        <span>medication.review</span>
      </header>
      <div>
        <span>Validation: Administration/refusal requires identity, active order, timing, reason, and nurse review when configured.</span>
        <span>Security: Medication finalization requires medication permissions and audit-grade evidence.</span>
      </div>
      <button type="button">Review order validation</button>
    </section>
  `,
})
export class MedicationOrderValidationComponentFamilyWidget {
  readonly screenId = 'medication';
  readonly componentFamily = 'order validation';
  readonly sortOrder = 3;
}
