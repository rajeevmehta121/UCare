import { Component } from '@angular/core';

@Component({
  selector: 'cp-partners-sla-monitor-widget',
  template: `
    <section class="component-family-widget" data-screen="partners" data-component="sla-monitor">
      <header>
        <b>SLA monitor</b>
        <span>partner.manage</span>
      </header>
      <div>
        <span>Validation: Partner setup requires service scope, contacts, integration, insurance, and data sharing limits.</span>
        <span>Security: Partner portal users never see unrelated participant or operational records.</span>
      </div>
      <button type="button">Review SLA monitor</button>
    </section>
  `,
})
export class PartnersSLAMonitorComponentFamilyWidget {
  readonly screenId = 'partners';
  readonly componentFamily = 'SLA monitor';
  readonly sortOrder = 4;
}
