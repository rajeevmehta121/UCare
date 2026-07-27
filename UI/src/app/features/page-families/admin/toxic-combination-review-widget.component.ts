import { Component } from '@angular/core';

@Component({
  selector: 'cp-admin-toxic-combination-review-widget',
  template: `
    <section class="component-family-widget" data-screen="admin" data-component="toxic-combination-review">
      <header>
        <b>toxic combination review</b>
        <span>users.manage</span>
      </header>
      <div>
        <span>Validation: Last-admin, toxic combination, delegation, case access, and date validity checks run before save.</span>
        <span>Security: Role management cannot approve its own elevation and always audits requested permission.</span>
      </div>
      <button type="button">Review toxic combination review</button>
    </section>
  `,
})
export class AdminToxicCombinationReviewComponentFamilyWidget {
  readonly screenId = 'admin';
  readonly componentFamily = 'toxic combination review';
  readonly sortOrder = 2;
}
