import { Component } from '@angular/core';

@Component({
  selector: 'cp-schedule-group-activity-page',
  template: `
    <section class="page-family-component" data-screen="schedule" data-page="group-activity">
      <header>
        <b>group activity</b>
        <span>scheduling.view · M-Simplified</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Dense appointment rows show staff, participant, authorization, service, and conflict state.</span>
        <span>Validation: Placement checks authorization, credentials, availability, travel, and capacity before save.</span>
        <span>Security: Schedule edits require scoped scheduling permission and prevent toxic self-approval.</span>
        <span>Recovery: Draft schedule changes warn on stale versions before final placement.</span>
      </div>
      <button type="button">Open group activity Workspace</button>
    </section>
  `,
})
export class ScheduleGroupActivityPageFamilyComponent {
  readonly screenId = 'schedule';
  readonly pageFamily = 'group activity';
  readonly sortOrder = 6;
}
