import { Component } from '@angular/core';

@Component({
  selector: 'cp-configuration-role-device-preview-widget',
  template: `
    <section class="component-family-widget" data-screen="configuration" data-component="role-device-preview">
      <header>
        <b>role/device preview</b>
        <span>configuration.publish</span>
      </header>
      <div>
        <span>Validation: Publish requires template compatibility, conflict checks, simulation pass, attestation, and reauthentication.</span>
        <span>Security: Configuration publish is protected and cannot grant production access from preview alone.</span>
      </div>
      <button type="button">Review role/device preview</button>
    </section>
  `,
})
export class ConfigurationRoleDevicePreviewComponentFamilyWidget {
  readonly screenId = 'configuration';
  readonly componentFamily = 'role/device preview';
  readonly sortOrder = 3;
}
