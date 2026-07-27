import { Component } from '@angular/core';

@Component({
  selector: 'cp-operations-daily-command-center-page',
  template: `
    <section class="page-family-component" data-screen="operations" data-page="daily-command-center">
      <header>
        <b>daily command center</b>
        <span>service.submit · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Command rows emphasize attendance, exceptions, handoff, and claim readiness in compact tables.</span>
        <span>Validation: Final service records require configured note, EVV, authorization, signature, and approval gates.</span>
        <span>Security: Protected clinical and billing actions are separated and independently audited.</span>
        <span>Recovery: Service drafts remain local if offline and replay through sync once online.</span>
      </div>
      <button type="button">Open daily command center Workspace</button>
    </section>
  `,
})
export class OperationsDailyCommandCenterPageFamilyComponent {
  readonly screenId = 'operations';
  readonly pageFamily = 'daily command center';
  readonly sortOrder = 1;
}
