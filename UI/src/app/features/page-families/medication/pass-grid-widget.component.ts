import { Component } from '@angular/core';

@Component({
  selector: 'cp-medication-pass-grid-widget',
  template: `
    <section class="component-family-widget" data-screen="medication" data-component="pass-grid">
      <header>
        <b>pass grid</b>
        <span>medication.review</span>
      </header>
      <div>
        <span>Validation: Administration/refusal requires identity, active order, timing, reason, and nurse review when configured.</span>
        <span>Security: Medication finalization requires medication permissions and audit-grade evidence.</span>
      </div>
      <button type="button">Review pass grid</button>
    </section>
  `,
})
export class MedicationPassGridComponentFamilyWidget {
  readonly screenId = 'medication';
  readonly componentFamily = 'pass grid';
  readonly sortOrder = 1;
}
