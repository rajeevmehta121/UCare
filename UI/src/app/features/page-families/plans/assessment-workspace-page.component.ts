import { Component } from '@angular/core';

@Component({
  selector: 'cp-plans-assessment-workspace-page',
  template: `
    <section class="page-family-component" data-screen="plans" data-page="assessment-workspace">
      <header>
        <b>assessment workspace</b>
        <span>plans.view · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Plan rows show assessment status, signature state, goals, compliance, and owner in compact rows.</span>
        <span>Validation: Plan finalization requires current required fields, configured approvals, signatures, and goal linkage.</span>
        <span>Security: Plan edits and signature actions are scoped to clinical/workspace authority and audit.</span>
        <span>Recovery: Plan and assessment drafts preserve offline edits and stale-version warnings.</span>
      </div>
      <button type="button">Open assessment workspace Workspace</button>
    </section>
  `,
})
export class PlansAssessmentWorkspacePageFamilyComponent {
  readonly screenId = 'plans';
  readonly pageFamily = 'assessment workspace';
  readonly sortOrder = 2;
}
