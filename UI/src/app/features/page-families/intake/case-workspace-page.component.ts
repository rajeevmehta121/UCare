import { Component } from '@angular/core';

@Component({
  selector: 'cp-intake-case-workspace-page',
  template: `
    <section class="page-family-component" data-screen="intake" data-page="case-workspace">
      <header>
        <b>case workspace</b>
        <span>intake.view · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Pipeline rows show stage, blocker, owner, and next decision without spacious kanban cards.</span>
        <span>Validation: Eligibility and enrollment submit are blocked by missing required documents or duplicate risk.</span>
        <span>Security: Referral source and diagnostic documents are scoped to intake permissions.</span>
        <span>Recovery: Document upload outages queue metadata and preserve the intake draft.</span>
      </div>
      <button type="button">Open case workspace Workspace</button>
    </section>
  `,
})
export class IntakeCaseWorkspacePageFamilyComponent {
  readonly screenId = 'intake';
  readonly pageFamily = 'case workspace';
  readonly sortOrder = 3;
}
