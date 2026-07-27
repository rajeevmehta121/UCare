import { Component } from '@angular/core';

@Component({
  selector: 'cp-admin-effective-access-preview-widget',
  template: `
    <section class="component-family-widget" data-screen="admin" data-component="effective-access-preview">
      <header>
        <b>effective access preview</b>
        <span>users.manage</span>
      </header>
      <div>
        <span>Validation: Last-admin, toxic combination, delegation, case access, and date validity checks run before save.</span>
        <span>Security: Role management cannot approve its own elevation and always audits requested permission.</span>
      </div>
      <button type="button">Review effective access preview</button>
    </section>
  `,
})
export class AdminEffectiveAccessPreviewComponentFamilyWidget {
  readonly screenId = 'admin';
  readonly componentFamily = 'effective access preview';
  readonly sortOrder = 1;
}
