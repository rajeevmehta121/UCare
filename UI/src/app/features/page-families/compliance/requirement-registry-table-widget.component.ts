import { Component } from '@angular/core';

@Component({
  selector: 'cp-compliance-requirement-registry-table-widget',
  template: `
    <section class="component-family-widget" data-screen="compliance" data-component="requirement-registry-table">
      <header>
        <b>requirement registry table</b>
        <span>compliance.view</span>
      </header>
      <div>
        <span>Validation: Closure requires evidence completeness, attestation, reviewer independence, and current rule version.</span>
        <span>Security: Compliance evidence and restricted allegations require scoped case or quality authority.</span>
      </div>
      <button type="button">Review requirement registry table</button>
    </section>
  `,
})
export class ComplianceRequirementRegistryTableComponentFamilyWidget {
  readonly screenId = 'compliance';
  readonly componentFamily = 'requirement registry table';
  readonly sortOrder = 1;
}
