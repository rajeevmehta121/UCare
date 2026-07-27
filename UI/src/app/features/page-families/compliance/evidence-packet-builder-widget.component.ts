import { Component } from '@angular/core';

@Component({
  selector: 'cp-compliance-evidence-packet-builder-widget',
  template: `
    <section class="component-family-widget" data-screen="compliance" data-component="evidence-packet-builder">
      <header>
        <b>evidence packet builder</b>
        <span>compliance.view</span>
      </header>
      <div>
        <span>Validation: Closure requires evidence completeness, attestation, reviewer independence, and current rule version.</span>
        <span>Security: Compliance evidence and restricted allegations require scoped case or quality authority.</span>
      </div>
      <button type="button">Review evidence packet builder</button>
    </section>
  `,
})
export class ComplianceEvidencePacketBuilderComponentFamilyWidget {
  readonly screenId = 'compliance';
  readonly componentFamily = 'evidence packet builder';
  readonly sortOrder = 2;
}
