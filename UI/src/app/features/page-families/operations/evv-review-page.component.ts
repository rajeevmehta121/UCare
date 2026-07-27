import { Component } from '@angular/core';

@Component({
  selector: 'cp-operations-evv-review-page',
  template: `
    <section class="page-family-component" data-screen="operations" data-page="evv-review">
      <header>
        <b>EVV review</b>
        <span>service.submit · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Command rows emphasize attendance, exceptions, handoff, and claim readiness in compact tables.</span>
        <span>Validation: Final service records require configured note, EVV, authorization, signature, and approval gates.</span>
        <span>Security: Protected clinical and billing actions are separated and independently audited.</span>
        <span>Recovery: Service drafts remain local if offline and replay through sync once online.</span>
      </div>
      <button type="button">Open EVV review Workspace</button>
    </section>
  `,
})
export class OperationsEVVReviewPageFamilyComponent {
  readonly screenId = 'operations';
  readonly pageFamily = 'EVV review';
  readonly sortOrder = 4;
}
