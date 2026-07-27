import { Component } from '@angular/core';

@Component({
  selector: 'cp-schedule-availability-page',
  template: `
    <section class="page-family-component" data-screen="schedule" data-page="availability">
      <header>
        <b>availability</b>
        <span>scheduling.view · M-Simplified</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Dense appointment rows show staff, participant, authorization, service, and conflict state.</span>
        <span>Validation: Placement checks authorization, credentials, availability, travel, and capacity before save.</span>
        <span>Security: Schedule edits require scoped scheduling permission and prevent toxic self-approval.</span>
        <span>Recovery: Draft schedule changes warn on stale versions before final placement.</span>
      </div>
      <button type="button">Open availability Workspace</button>
    </section>
  `,
})
export class ScheduleAvailabilityPageFamilyComponent {
  readonly screenId = 'schedule';
  readonly pageFamily = 'availability';
  readonly sortOrder = 5;
}
