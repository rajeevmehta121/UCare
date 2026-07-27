import { Component } from '@angular/core';

@Component({
  selector: 'cp-compliance-survey-finding-board-widget',
  template: `
    <section class="component-family-widget" data-screen="compliance" data-component="survey-finding-board">
      <header>
        <b>survey finding board</b>
        <span>compliance.view</span>
      </header>
      <div>
        <span>Validation: Closure requires evidence completeness, attestation, reviewer independence, and current rule version.</span>
        <span>Security: Compliance evidence and restricted allegations require scoped case or quality authority.</span>
      </div>
      <button type="button">Review survey finding board</button>
    </section>
  `,
})
export class ComplianceSurveyFindingBoardComponentFamilyWidget {
  readonly screenId = 'compliance';
  readonly componentFamily = 'survey finding board';
  readonly sortOrder = 3;
}
