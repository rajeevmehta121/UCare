import { Component } from '@angular/core';

@Component({
  selector: 'cp-configuration-conflict-validator-widget',
  template: `
    <section class="component-family-widget" data-screen="configuration" data-component="conflict-validator">
      <header>
        <b>conflict validator</b>
        <span>configuration.publish</span>
      </header>
      <div>
        <span>Validation: Publish requires template compatibility, conflict checks, simulation pass, attestation, and reauthentication.</span>
        <span>Security: Configuration publish is protected and cannot grant production access from preview alone.</span>
      </div>
      <button type="button">Review conflict validator</button>
    </section>
  `,
})
export class ConfigurationConflictValidatorComponentFamilyWidget {
  readonly screenId = 'configuration';
  readonly componentFamily = 'conflict validator';
  readonly sortOrder = 2;
}
