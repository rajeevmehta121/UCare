import { Component } from '@angular/core';

@Component({
  selector: 'cp-plans-compliance-gate-widget',
  template: `
    <section class="component-family-widget" data-screen="plans" data-component="compliance-gate">
      <header>
        <b>compliance gate</b>
        <span>plans.view</span>
      </header>
      <div>
        <span>Validation: Plan finalization requires current required fields, configured approvals, signatures, and goal linkage.</span>
        <span>Security: Plan edits and signature actions are scoped to clinical/workspace authority and audit.</span>
      </div>
      <button type="button">Review compliance gate</button>
    </section>
  `,
})
export class PlansComplianceGateComponentFamilyWidget {
  readonly screenId = 'plans';
  readonly componentFamily = 'compliance gate';
  readonly sortOrder = 4;
}
