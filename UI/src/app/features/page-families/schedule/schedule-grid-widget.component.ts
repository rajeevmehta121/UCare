import { Component } from '@angular/core';

@Component({
  selector: 'cp-schedule-schedule-grid-widget',
  template: `
    <section class="component-family-widget" data-screen="schedule" data-component="schedule-grid">
      <header>
        <b>schedule grid</b>
        <span>scheduling.view</span>
      </header>
      <div>
        <span>Validation: Placement checks authorization, credentials, availability, travel, and capacity before save.</span>
        <span>Security: Schedule edits require scoped scheduling permission and prevent toxic self-approval.</span>
      </div>
      <button type="button">Review schedule grid</button>
    </section>
  `,
})
export class ScheduleScheduleGridComponentFamilyWidget {
  readonly screenId = 'schedule';
  readonly componentFamily = 'schedule grid';
  readonly sortOrder = 1;
}
