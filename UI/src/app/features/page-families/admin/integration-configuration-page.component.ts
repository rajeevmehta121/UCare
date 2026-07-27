import { Component } from '@angular/core';

@Component({
  selector: 'cp-admin-integration-configuration-page',
  template: `
    <section class="page-family-component" data-screen="admin" data-page="integration-configuration">
      <header>
        <b>integration configuration</b>
        <span>users.manage · D-Preferred</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Admin rows expose user, scope, role bundles, entitlements, risk, and last action without broad cards.</span>
        <span>Validation: Last-admin, toxic combination, delegation, case access, and date validity checks run before save.</span>
        <span>Security: Role management cannot approve its own elevation and always audits requested permission.</span>
        <span>Recovery: Permission changes invalidate cached access and warn if context changed during editing.</span>
      </div>
      <button type="button">Open integration configuration Workspace</button>
    </section>
  `,
})
export class AdminIntegrationConfigurationPageFamilyComponent {
  readonly screenId = 'admin';
  readonly pageFamily = 'integration configuration';
  readonly sortOrder = 4;
}
