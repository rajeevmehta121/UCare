import { Component } from '@angular/core';

@Component({
  selector: 'cp-intake-document-checklist-widget',
  template: `
    <section class="component-family-widget" data-screen="intake" data-component="document-checklist">
      <header>
        <b>document checklist</b>
        <span>intake.view</span>
      </header>
      <div>
        <span>Validation: Eligibility and enrollment submit are blocked by missing required documents or duplicate risk.</span>
        <span>Security: Referral source and diagnostic documents are scoped to intake permissions.</span>
      </div>
      <button type="button">Review document checklist</button>
    </section>
  `,
})
export class IntakeDocumentChecklistComponentFamilyWidget {
  readonly screenId = 'intake';
  readonly componentFamily = 'document checklist';
  readonly sortOrder = 4;
}
