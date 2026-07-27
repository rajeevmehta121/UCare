import { Component } from '@angular/core';

@Component({
  selector: 'cp-plans-review-and-signature-page',
  template: `
    <section class="page-family-component" data-screen="plans" data-page="review-and-signature">
      <header>
        <b>review and signature</b>
        <span>plans.view · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Plan rows show assessment status, signature state, goals, compliance, and owner in compact rows.</span>
        <span>Validation: Plan finalization requires current required fields, configured approvals, signatures, and goal linkage.</span>
        <span>Security: Plan edits and signature actions are scoped to clinical/workspace authority and audit.</span>
        <span>Recovery: Plan and assessment drafts preserve offline edits and stale-version warnings.</span>
      </div>
      <button type="button">Open review and signature Workspace</button>
    </section>
  `,
})
export class PlansReviewAndSignaturePageFamilyComponent {
  readonly screenId = 'plans';
  readonly pageFamily = 'review and signature';
  readonly sortOrder = 5;
}
