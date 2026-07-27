import { Component } from '@angular/core';

@Component({
  selector: 'cp-work-role-routing-reasons-widget',
  template: `
    <section class="component-family-widget" data-screen="work" data-component="role-routing-reasons">
      <header>
        <b>role routing reasons</b>
        <span>work.view</span>
      </header>
      <div>
        <span>Validation: High-risk dismissal requires reason; stale tasks revalidate before resolution.</span>
        <span>Security: Work projection trims data to minimum necessary for every routed role.</span>
      </div>
      <button type="button">Review role routing reasons</button>
    </section>
  `,
})
export class WorkRoleRoutingReasonsComponentFamilyWidget {
  readonly screenId = 'work';
  readonly componentFamily = 'role routing reasons';
  readonly sortOrder = 2;
}
