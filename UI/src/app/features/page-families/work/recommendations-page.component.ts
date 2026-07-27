import { Component } from '@angular/core';

@Component({
  selector: 'cp-work-recommendations-page',
  template: `
    <section class="page-family-component" data-screen="work" data-page="recommendations">
      <header>
        <b>recommendations</b>
        <span>work.view · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Compact rows with severity dots, direct action buttons, and no decorative task cards.</span>
        <span>Validation: High-risk dismissal requires reason; stale tasks revalidate before resolution.</span>
        <span>Security: Work projection trims data to minimum necessary for every routed role.</span>
        <span>Recovery: Draft and recommendation actions preserve local state when offline.</span>
      </div>
      <button type="button">Open recommendations Workspace</button>
    </section>
  `,
})
export class WorkRecommendationsPageFamilyComponent {
  readonly screenId = 'work';
  readonly pageFamily = 'recommendations';
  readonly sortOrder = 6;
}
