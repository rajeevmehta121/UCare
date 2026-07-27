import { Component } from '@angular/core';

@Component({
  selector: 'cp-admin-session-revoke-widget',
  template: `
    <section class="component-family-widget" data-screen="admin" data-component="session-revoke">
      <header>
        <b>session revoke</b>
        <span>users.manage</span>
      </header>
      <div>
        <span>Validation: Last-admin, toxic combination, delegation, case access, and date validity checks run before save.</span>
        <span>Security: Role management cannot approve its own elevation and always audits requested permission.</span>
      </div>
      <button type="button">Review session revoke</button>
    </section>
  `,
})
export class AdminSessionRevokeComponentFamilyWidget {
  readonly screenId = 'admin';
  readonly componentFamily = 'session revoke';
  readonly sortOrder = 4;
}
