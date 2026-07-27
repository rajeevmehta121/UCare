import { Component } from '@angular/core';

@Component({
  selector: 'cp-medication-controlled-count-page',
  template: `
    <section class="page-family-component" data-screen="medication" data-page="controlled-count">
      <header>
        <b>controlled count</b>
        <span>medication.review · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Medication rows use safety-readable 14px text and compact persistent alerts.</span>
        <span>Validation: Administration/refusal requires identity, active order, timing, reason, and nurse review when configured.</span>
        <span>Security: Medication finalization requires medication permissions and audit-grade evidence.</span>
        <span>Recovery: Offline pass events queue but protected submit remains gated by sync and revalidation.</span>
      </div>
      <button type="button">Open controlled count Workspace</button>
    </section>
  `,
})
export class MedicationControlledCountPageFamilyComponent {
  readonly screenId = 'medication';
  readonly pageFamily = 'controlled count';
  readonly sortOrder = 7;
}
