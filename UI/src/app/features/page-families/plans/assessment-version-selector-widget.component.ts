import { Component } from '@angular/core';

@Component({
  selector: 'cp-plans-assessment-version-selector-widget',
  template: `
    <section class="component-family-widget" data-screen="plans" data-component="assessment-version-selector">
      <header>
        <b>assessment version selector</b>
        <span>plans.view</span>
      </header>
      <div>
        <span>Validation: Plan finalization requires current required fields, configured approvals, signatures, and goal linkage.</span>
        <span>Security: Plan edits and signature actions are scoped to clinical/workspace authority and audit.</span>
      </div>
      <button type="button">Review assessment version selector</button>
    </section>
  `,
})
export class PlansAssessmentVersionSelectorComponentFamilyWidget {
  readonly screenId = 'plans';
  readonly componentFamily = 'assessment version selector';
  readonly sortOrder = 1;
}
