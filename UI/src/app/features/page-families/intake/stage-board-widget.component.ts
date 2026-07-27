import { Component } from '@angular/core';

@Component({
  selector: 'cp-intake-stage-board-widget',
  template: `
    <section class="component-family-widget" data-screen="intake" data-component="stage-board">
      <header>
        <b>stage board</b>
        <span>intake.view</span>
      </header>
      <div>
        <span>Validation: Eligibility and enrollment submit are blocked by missing required documents or duplicate risk.</span>
        <span>Security: Referral source and diagnostic documents are scoped to intake permissions.</span>
      </div>
      <button type="button">Review stage board</button>
    </section>
  `,
})
export class IntakeStageBoardComponentFamilyWidget {
  readonly screenId = 'intake';
  readonly componentFamily = 'stage board';
  readonly sortOrder = 1;
}
