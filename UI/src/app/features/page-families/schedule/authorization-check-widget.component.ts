import { Component } from '@angular/core';

@Component({
  selector: 'cp-schedule-authorization-check-widget',
  template: `
    <section class="component-family-widget" data-screen="schedule" data-component="authorization-check">
      <header>
        <b>authorization check</b>
        <span>scheduling.view</span>
      </header>
      <div>
        <span>Validation: Placement checks authorization, credentials, availability, travel, and capacity before save.</span>
        <span>Security: Schedule edits require scoped scheduling permission and prevent toxic self-approval.</span>
      </div>
      <button type="button">Review authorization check</button>
    </section>
  `,
})
export class ScheduleAuthorizationCheckComponentFamilyWidget {
  readonly screenId = 'schedule';
  readonly componentFamily = 'authorization check';
  readonly sortOrder = 3;
}
