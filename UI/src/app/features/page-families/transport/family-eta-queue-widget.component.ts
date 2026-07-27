import { Component } from '@angular/core';

@Component({
  selector: 'cp-transport-family-eta-queue-widget',
  template: `
    <section class="component-family-widget" data-screen="transport" data-component="family-eta-queue">
      <header>
        <b>family ETA queue</b>
        <span>transport.dispatch</span>
      </header>
      <div>
        <span>Validation: Assignment blocks failed credential, vehicle, capacity, authorization, and handoff checks.</span>
        <span>Security: Driver users see route and handoff data only for assigned trips.</span>
      </div>
      <button type="button">Review family ETA queue</button>
    </section>
  `,
})
export class TransportFamilyETAQueueComponentFamilyWidget {
  readonly screenId = 'transport';
  readonly componentFamily = 'family ETA queue';
  readonly sortOrder = 4;
}
