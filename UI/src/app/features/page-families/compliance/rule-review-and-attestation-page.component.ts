import { Component } from '@angular/core';

@Component({
  selector: 'cp-compliance-rule-review-and-attestation-page',
  template: `
    <section class="page-family-component" data-screen="compliance" data-page="rule-review-and-attestation">
      <header>
        <b>rule review and attestation</b>
        <span>compliance.view · M-ViewApprove</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Compliance rows show rule, evidence, owner, due date, finding, risk, and attestation state without giant KPI cards.</span>
        <span>Validation: Closure requires evidence completeness, attestation, reviewer independence, and current rule version.</span>
        <span>Security: Compliance evidence and restricted allegations require scoped case or quality authority.</span>
        <span>Recovery: Evidence upload failures and rule-version changes produce queued recovery states.</span>
      </div>
      <button type="button">Open rule review and attestation Workspace</button>
    </section>
  `,
})
export class ComplianceRuleReviewAndAttestationPageFamilyComponent {
  readonly screenId = 'compliance';
  readonly pageFamily = 'rule review and attestation';
  readonly sortOrder = 4;
}
