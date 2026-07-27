import { Component } from '@angular/core';

@Component({
  selector: 'cp-admin-users-and-access-page',
  template: `
    <section class="page-family-component" data-screen="admin" data-page="users-and-access">
      <header>
        <b>users and access</b>
        <span>users.manage · D-Preferred</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Admin rows expose user, scope, role bundles, entitlements, risk, and last action without broad cards.</span>
        <span>Validation: Last-admin, toxic combination, delegation, case access, and date validity checks run before save.</span>
        <span>Security: Role management cannot approve its own elevation and always audits requested permission.</span>
        <span>Recovery: Permission changes invalidate cached access and warn if context changed during editing.</span>
      </div>
      <button type="button">Open users and access Workspace</button>
    </section>
  `,
})
export class AdminUsersAndAccessPageFamilyComponent {
  readonly screenId = 'admin';
  readonly pageFamily = 'users and access';
  readonly sortOrder = 1;
}
