import { Component } from '@angular/core';

@Component({
  selector: 'cp-plans-plan-compliance-queue-page',
  template: `
    <section class="page-family-component" data-screen="plans" data-page="plan-compliance-queue">
      <header>
        <b>plan compliance queue</b>
        <span>plans.view · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Plan rows show assessment status, signature state, goals, compliance, and owner in compact rows.</span>
        <span>Validation: Plan finalization requires current required fields, configured approvals, signatures, and goal linkage.</span>
        <span>Security: Plan edits and signature actions are scoped to clinical/workspace authority and audit.</span>
        <span>Recovery: Plan and assessment drafts preserve offline edits and stale-version warnings.</span>
      </div>
      <button type="button">Open plan compliance queue Workspace</button>
    </section>
  `,
})
export class PlansPlanComplianceQueuePageFamilyComponent {
  readonly screenId = 'plans';
  readonly pageFamily = 'plan compliance queue';
  readonly sortOrder = 7;
}
