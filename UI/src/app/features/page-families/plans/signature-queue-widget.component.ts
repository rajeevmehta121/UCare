import { Component } from '@angular/core';

@Component({
  selector: 'cp-plans-signature-queue-widget',
  template: `
    <section class="component-family-widget" data-screen="plans" data-component="signature-queue">
      <header>
        <b>signature queue</b>
        <span>plans.view</span>
      </header>
      <div>
        <span>Validation: Plan finalization requires current required fields, configured approvals, signatures, and goal linkage.</span>
        <span>Security: Plan edits and signature actions are scoped to clinical/workspace authority and audit.</span>
      </div>
      <button type="button">Review signature queue</button>
    </section>
  `,
})
export class PlansSignatureQueueComponentFamilyWidget {
  readonly screenId = 'plans';
  readonly componentFamily = 'signature queue';
  readonly sortOrder = 3;
}
