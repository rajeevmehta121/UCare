import { Component } from '@angular/core';

@Component({
  selector: 'cp-schedule-credential-gate-widget',
  template: `
    <section class="component-family-widget" data-screen="schedule" data-component="credential-gate">
      <header>
        <b>credential gate</b>
        <span>scheduling.view</span>
      </header>
      <div>
        <span>Validation: Placement checks authorization, credentials, availability, travel, and capacity before save.</span>
        <span>Security: Schedule edits require scoped scheduling permission and prevent toxic self-approval.</span>
      </div>
      <button type="button">Review credential gate</button>
    </section>
  `,
})
export class ScheduleCredentialGateComponentFamilyWidget {
  readonly screenId = 'schedule';
  readonly componentFamily = 'credential gate';
  readonly sortOrder = 2;
}
