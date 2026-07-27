import { Component } from '@angular/core';

@Component({
  selector: 'cp-configuration-role-device-preview-page',
  template: `
    <section class="page-family-component" data-screen="configuration" data-page="role-device-preview">
      <header>
        <b>role/device preview</b>
        <span>configuration.publish · D-Preferred</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Configuration screens are dense editors with tabs, validation panels, and compact publish controls.</span>
        <span>Validation: Publish requires template compatibility, conflict checks, simulation pass, attestation, and reauthentication.</span>
        <span>Security: Configuration publish is protected and cannot grant production access from preview alone.</span>
        <span>Recovery: Draft configuration snapshots survive navigation and failed publication attempts.</span>
      </div>
      <button type="button">Open role/device preview Workspace</button>
    </section>
  `,
})
export class ConfigurationRoleDevicePreviewPageFamilyComponent {
  readonly screenId = 'configuration';
  readonly pageFamily = 'role/device preview';
  readonly sortOrder = 6;
}
