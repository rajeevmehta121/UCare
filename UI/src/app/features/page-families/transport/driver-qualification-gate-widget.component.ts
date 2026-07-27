import { Component } from '@angular/core';

@Component({
  selector: 'cp-transport-driver-qualification-gate-widget',
  template: `
    <section class="component-family-widget" data-screen="transport" data-component="driver-qualification-gate">
      <header>
        <b>driver qualification gate</b>
        <span>transport.dispatch</span>
      </header>
      <div>
        <span>Validation: Assignment blocks failed credential, vehicle, capacity, authorization, and handoff checks.</span>
        <span>Security: Driver users see route and handoff data only for assigned trips.</span>
      </div>
      <button type="button">Review driver qualification gate</button>
    </section>
  `,
})
export class TransportDriverQualificationGateComponentFamilyWidget {
  readonly screenId = 'transport';
  readonly componentFamily = 'driver qualification gate';
  readonly sortOrder = 2;
}
