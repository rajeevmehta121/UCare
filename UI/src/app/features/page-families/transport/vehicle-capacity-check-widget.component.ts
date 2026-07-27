import { Component } from '@angular/core';

@Component({
  selector: 'cp-transport-vehicle-capacity-check-widget',
  template: `
    <section class="component-family-widget" data-screen="transport" data-component="vehicle-capacity-check">
      <header>
        <b>vehicle capacity check</b>
        <span>transport.dispatch</span>
      </header>
      <div>
        <span>Validation: Assignment blocks failed credential, vehicle, capacity, authorization, and handoff checks.</span>
        <span>Security: Driver users see route and handoff data only for assigned trips.</span>
      </div>
      <button type="button">Review vehicle capacity check</button>
    </section>
  `,
})
export class TransportVehicleCapacityCheckComponentFamilyWidget {
  readonly screenId = 'transport';
  readonly componentFamily = 'vehicle capacity check';
  readonly sortOrder = 3;
}
