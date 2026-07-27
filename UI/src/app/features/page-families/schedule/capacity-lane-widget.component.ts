import { Component } from '@angular/core';

@Component({
  selector: 'cp-schedule-capacity-lane-widget',
  template: `
    <section class="component-family-widget" data-screen="schedule" data-component="capacity-lane">
      <header>
        <b>capacity lane</b>
        <span>scheduling.view</span>
      </header>
      <div>
        <span>Validation: Placement checks authorization, credentials, availability, travel, and capacity before save.</span>
        <span>Security: Schedule edits require scoped scheduling permission and prevent toxic self-approval.</span>
      </div>
      <button type="button">Review capacity lane</button>
    </section>
  `,
})
export class ScheduleCapacityLaneComponentFamilyWidget {
  readonly screenId = 'schedule';
  readonly componentFamily = 'capacity lane';
  readonly sortOrder = 4;
}
