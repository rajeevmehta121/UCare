import { Component } from '@angular/core';

@Component({
  selector: 'cp-admin-role-bundle-editor-widget',
  template: `
    <section class="component-family-widget" data-screen="admin" data-component="role-bundle-editor">
      <header>
        <b>role bundle editor</b>
        <span>users.manage</span>
      </header>
      <div>
        <span>Validation: Last-admin, toxic combination, delegation, case access, and date validity checks run before save.</span>
        <span>Security: Role management cannot approve its own elevation and always audits requested permission.</span>
      </div>
      <button type="button">Review role bundle editor</button>
    </section>
  `,
})
export class AdminRoleBundleEditorComponentFamilyWidget {
  readonly screenId = 'admin';
  readonly componentFamily = 'role bundle editor';
  readonly sortOrder = 3;
}
