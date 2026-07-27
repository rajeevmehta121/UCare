import { Component } from '@angular/core';

@Component({
  selector: 'cp-compliance-risk-register-grid-widget',
  template: `
    <section class="component-family-widget" data-screen="compliance" data-component="risk-register-grid">
      <header>
        <b>risk register grid</b>
        <span>compliance.view</span>
      </header>
      <div>
        <span>Validation: Closure requires evidence completeness, attestation, reviewer independence, and current rule version.</span>
        <span>Security: Compliance evidence and restricted allegations require scoped case or quality authority.</span>
      </div>
      <button type="button">Review risk register grid</button>
    </section>
  `,
})
export class ComplianceRiskRegisterGridComponentFamilyWidget {
  readonly screenId = 'compliance';
  readonly componentFamily = 'risk register grid';
  readonly sortOrder = 4;
}
