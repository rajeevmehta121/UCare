import { Component } from '@angular/core';

@Component({
  selector: 'cp-capa-effectiveness-review-page',
  template: `
    <section class="page-family-component" data-screen="capa" data-page="effectiveness-review">
      <header>
        <b>effectiveness review</b>
        <span>capa.manage · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: CAPA rows show root cause state, action owners, evidence, due dates, and effectiveness status.</span>
        <span>Validation: Effectiveness review blocks closure until evidence and independent review are complete.</span>
        <span>Security: CAPA close enforces independent reviewer and scoped quality permission.</span>
        <span>Recovery: Evidence upload and action edits are draftable when storage is unavailable.</span>
      </div>
      <button type="button">Open effectiveness review Workspace</button>
    </section>
  `,
})
export class CapaEffectivenessReviewPageFamilyComponent {
  readonly screenId = 'capa';
  readonly pageFamily = 'effectiveness review';
  readonly sortOrder = 5;
}
