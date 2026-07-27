import { Component } from '@angular/core';

@Component({
  selector: 'cp-admin-notification-policy-page',
  template: `
    <section class="page-family-component" data-screen="admin" data-page="notification-policy">
      <header>
        <b>notification policy</b>
        <span>users.manage · D-Preferred</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Admin rows expose user, scope, role bundles, entitlements, risk, and last action without broad cards.</span>
        <span>Validation: Last-admin, toxic combination, delegation, case access, and date validity checks run before save.</span>
        <span>Security: Role management cannot approve its own elevation and always audits requested permission.</span>
        <span>Recovery: Permission changes invalidate cached access and warn if context changed during editing.</span>
      </div>
      <button type="button">Open notification policy Workspace</button>
    </section>
  `,
})
export class AdminNotificationPolicyPageFamilyComponent {
  readonly screenId = 'admin';
  readonly pageFamily = 'notification policy';
  readonly sortOrder = 5;
}
