import { Component } from '@angular/core';

@Component({
  selector: 'cp-transport-route-board-widget',
  template: `
    <section class="component-family-widget" data-screen="transport" data-component="route-board">
      <header>
        <b>route board</b>
        <span>transport.dispatch</span>
      </header>
      <div>
        <span>Validation: Assignment blocks failed credential, vehicle, capacity, authorization, and handoff checks.</span>
        <span>Security: Driver users see route and handoff data only for assigned trips.</span>
      </div>
      <button type="button">Review route board</button>
    </section>
  `,
})
export class TransportRouteBoardComponentFamilyWidget {
  readonly screenId = 'transport';
  readonly componentFamily = 'route board';
  readonly sortOrder = 1;
}
