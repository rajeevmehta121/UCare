import { Component } from '@angular/core';

@Component({
  selector: 'cp-transport-dispatch-board-page',
  template: `
    <section class="page-family-component" data-screen="transport" data-page="dispatch-board">
      <header>
        <b>dispatch board</b>
        <span>transport.dispatch · M-Full</span>
      </header>
      <div class="page-family-component-grid">
        <span>UI: Dispatch rows expose route, driver, aide, vehicle, passenger count, ETA, and exception in one dense line.</span>
        <span>Validation: Assignment blocks failed credential, vehicle, capacity, authorization, and handoff checks.</span>
        <span>Security: Driver users see route and handoff data only for assigned trips.</span>
        <span>Recovery: ETA and boarding events queue offline with explicit sync state.</span>
      </div>
      <button type="button">Open dispatch board Workspace</button>
    </section>
  `,
})
export class TransportDispatchBoardPageFamilyComponent {
  readonly screenId = 'transport';
  readonly pageFamily = 'dispatch board';
  readonly sortOrder = 1;
}
