import { Component } from '@angular/core';

@Component({
  selector: 'cp-transport-fleet-page',
  template: `
    <section class="page-family-component" data-screen="transport" data-page="fleet">
      <header>
        <b>fleet</b>
        <span>transport.dispatch · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Dispatch rows expose route, driver, aide, vehicle, passenger count, ETA, and exception in one dense line.</span>
        <span>Validation: Assignment blocks failed credential, vehicle, capacity, authorization, and handoff checks.</span>
        <span>Security: Driver users see route and handoff data only for assigned trips.</span>
        <span>Recovery: ETA and boarding events queue offline with explicit sync state.</span>
      </div>
      <button type="button">Open fleet Workspace</button>
    </section>
  `,
})
export class TransportFleetPageFamilyComponent {
  readonly screenId = 'transport';
  readonly pageFamily = 'fleet';
  readonly sortOrder = 6;
}
