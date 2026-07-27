import { Component } from '@angular/core';

@Component({
  selector: 'cp-configuration-publish-attestation-widget',
  template: `
    <section class="component-family-widget" data-screen="configuration" data-component="publish-attestation">
      <header>
        <b>publish attestation</b>
        <span>configuration.publish</span>
      </header>
      <div>
        <span>Validation: Publish requires template compatibility, conflict checks, simulation pass, attestation, and reauthentication.</span>
        <span>Security: Configuration publish is protected and cannot grant production access from preview alone.</span>
      </div>
      <button type="button">Review publish attestation</button>
    </section>
  `,
})
export class ConfigurationPublishAttestationComponentFamilyWidget {
  readonly screenId = 'configuration';
  readonly componentFamily = 'publish attestation';
  readonly sortOrder = 4;
}
