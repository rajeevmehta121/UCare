import { Component } from '@angular/core';

@Component({
  selector: 'cp-work-priority-actions-widget',
  template: `
    <section class="component-family-widget" data-screen="work" data-component="priority-actions">
      <header>
        <b>priority actions</b>
        <span>work.view</span>
      </header>
      <div>
        <span>Validation: High-risk dismissal requires reason; stale tasks revalidate before resolution.</span>
        <span>Security: Work projection trims data to minimum necessary for every routed role.</span>
      </div>
      <button type="button">Review priority actions</button>
    </section>
  `,
})
export class WorkPriorityActionsComponentFamilyWidget {
  readonly screenId = 'work';
  readonly componentFamily = 'priority actions';
  readonly sortOrder = 3;
}
