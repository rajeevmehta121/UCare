import { Component } from '@angular/core';

@Component({
  selector: 'cp-participants-timeline-preview-widget',
  template: `
    <section class="component-family-widget" data-screen="participants" data-component="timeline-preview">
      <header>
        <b>timeline preview</b>
        <span>people.view</span>
      </header>
      <div>
        <span>Validation: Duplicate prevention, required demographics, payer readiness, and relationship authority are surfaced.</span>
        <span>Security: Family/partner views never inherit employee-level detail exposure.</span>
      </div>
      <button type="button">Review timeline preview</button>
    </section>
  `,
})
export class ParticipantsTimelinePreviewComponentFamilyWidget {
  readonly screenId = 'participants';
  readonly componentFamily = 'timeline preview';
  readonly sortOrder = 4;
}
