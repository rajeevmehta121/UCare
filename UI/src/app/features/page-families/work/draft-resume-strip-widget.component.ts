import { Component } from '@angular/core';

@Component({
  selector: 'cp-work-draft-resume-strip-widget',
  template: `
    <section class="component-family-widget" data-screen="work" data-component="draft-resume-strip">
      <header>
        <b>draft resume strip</b>
        <span>work.view</span>
      </header>
      <div>
        <span>Validation: High-risk dismissal requires reason; stale tasks revalidate before resolution.</span>
        <span>Security: Work projection trims data to minimum necessary for every routed role.</span>
      </div>
      <button type="button">Review draft resume strip</button>
    </section>
  `,
})
export class WorkDraftResumeStripComponentFamilyWidget {
  readonly screenId = 'work';
  readonly componentFamily = 'draft resume strip';
  readonly sortOrder = 4;
}
