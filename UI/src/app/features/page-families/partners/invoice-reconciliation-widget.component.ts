import { Component } from '@angular/core';

@Component({
  selector: 'cp-partners-invoice-reconciliation-widget',
  template: `
    <section class="component-family-widget" data-screen="partners" data-component="invoice-reconciliation">
      <header>
        <b>invoice reconciliation</b>
        <span>partner.manage</span>
      </header>
      <div>
        <span>Validation: Partner setup requires service scope, contacts, integration, insurance, and data sharing limits.</span>
        <span>Security: Partner portal users never see unrelated participant or operational records.</span>
      </div>
      <button type="button">Review invoice reconciliation</button>
    </section>
  `,
})
export class PartnersInvoiceReconciliationComponentFamilyWidget {
  readonly screenId = 'partners';
  readonly componentFamily = 'invoice reconciliation';
  readonly sortOrder = 3;
}
