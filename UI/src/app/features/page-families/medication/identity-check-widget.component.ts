import { Component } from '@angular/core';

@Component({
  selector: 'cp-medication-identity-check-widget',
  template: `
    <section class="component-family-widget" data-screen="medication" data-component="identity-check">
      <header>
        <b>identity check</b>
        <span>medication.review</span>
      </header>
      <div>
        <span>Validation: Administration/refusal requires identity, active order, timing, reason, and nurse review when configured.</span>
        <span>Security: Medication finalization requires medication permissions and audit-grade evidence.</span>
      </div>
      <button type="button">Review identity check</button>
    </section>
  `,
})
export class MedicationIdentityCheckComponentFamilyWidget {
  readonly screenId = 'medication';
  readonly componentFamily = 'identity check';
  readonly sortOrder = 2;
}
