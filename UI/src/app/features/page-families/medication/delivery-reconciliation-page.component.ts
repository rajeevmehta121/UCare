import { Component } from '@angular/core';

@Component({
  selector: 'cp-medication-delivery-reconciliation-page',
  template: `
    <section class="page-family-component" data-screen="medication" data-page="delivery-reconciliation">
      <header>
        <b>delivery reconciliation</b>
        <span>medication.review · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Medication rows use safety-readable 14px text and compact persistent alerts.</span>
        <span>Validation: Administration/refusal requires identity, active order, timing, reason, and nurse review when configured.</span>
        <span>Security: Medication finalization requires medication permissions and audit-grade evidence.</span>
        <span>Recovery: Offline pass events queue but protected submit remains gated by sync and revalidation.</span>
      </div>
      <button type="button">Open delivery reconciliation Workspace</button>
    </section>
  `,
})
export class MedicationDeliveryReconciliationPageFamilyComponent {
  readonly screenId = 'medication';
  readonly pageFamily = 'delivery reconciliation';
  readonly sortOrder = 6;
}
