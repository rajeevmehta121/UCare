import { Component } from '@angular/core';

@Component({
  selector: 'cp-plans-plan-goal-grid-widget',
  template: `
    <section class="component-family-widget" data-screen="plans" data-component="plan-goal-grid">
      <header>
        <b>plan goal grid</b>
        <span>plans.view</span>
      </header>
      <div>
        <span>Validation: Plan finalization requires current required fields, configured approvals, signatures, and goal linkage.</span>
        <span>Security: Plan edits and signature actions are scoped to clinical/workspace authority and audit.</span>
      </div>
      <button type="button">Review plan goal grid</button>
    </section>
  `,
})
export class PlansPlanGoalGridComponentFamilyWidget {
  readonly screenId = 'plans';
  readonly componentFamily = 'plan goal grid';
  readonly sortOrder = 2;
}
