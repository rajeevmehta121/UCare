import { Component } from '@angular/core';

@Component({
  selector: 'cp-configuration-template-questionnaire-widget',
  template: `
    <section class="component-family-widget" data-screen="configuration" data-component="template-questionnaire">
      <header>
        <b>template questionnaire</b>
        <span>configuration.publish</span>
      </header>
      <div>
        <span>Validation: Publish requires template compatibility, conflict checks, simulation pass, attestation, and reauthentication.</span>
        <span>Security: Configuration publish is protected and cannot grant production access from preview alone.</span>
      </div>
      <button type="button">Review template questionnaire</button>
    </section>
  `,
})
export class ConfigurationTemplateQuestionnaireComponentFamilyWidget {
  readonly screenId = 'configuration';
  readonly componentFamily = 'template questionnaire';
  readonly sortOrder = 1;
}
