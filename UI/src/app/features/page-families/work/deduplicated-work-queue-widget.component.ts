import { Component } from '@angular/core';

@Component({
  selector: 'cp-work-deduplicated-work-queue-widget',
  template: `
    <section class="component-family-widget" data-screen="work" data-component="deduplicated-work-queue">
      <header>
        <b>deduplicated work queue</b>
        <span>work.view</span>
      </header>
      <div>
        <span>Validation: High-risk dismissal requires reason; stale tasks revalidate before resolution.</span>
        <span>Security: Work projection trims data to minimum necessary for every routed role.</span>
      </div>
      <button type="button">Review deduplicated work queue</button>
    </section>
  `,
})
export class WorkDeduplicatedWorkQueueComponentFamilyWidget {
  readonly screenId = 'work';
  readonly componentFamily = 'deduplicated work queue';
  readonly sortOrder = 1;
}
