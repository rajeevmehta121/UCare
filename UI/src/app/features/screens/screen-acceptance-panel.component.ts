import { Component, Input } from '@angular/core';
import { AccessDecision } from '../../domain';
import { ScreenAcceptanceComponentsComponent } from './screen-acceptance-components.component';
import { ScreenAcceptanceControlsComponent } from './screen-acceptance-controls.component';
import { ScreenAcceptancePagesComponent } from './screen-acceptance-pages.component';
import { ScreenAcceptancePassesComponent } from './screen-acceptance-passes.component';
import { ScreenOperationalSpec } from './screen-specs';

@Component({
  selector: 'cp-screen-acceptance-panel',
  imports: [
    ScreenAcceptanceComponentsComponent,
    ScreenAcceptanceControlsComponent,
    ScreenAcceptancePagesComponent,
    ScreenAcceptancePassesComponent,
  ],
  template: `
    <section class="panel acceptance-panel">
      <div class="toolbar">
        <strong>Screen Acceptance</strong>
        <span>{{ spec.documentRef }} &middot; {{ spec.routeFamily }} &middot; {{ spec.mobileMode }}</span>
      </div>
      <div class="acceptance-grid">
        <cp-screen-acceptance-pages [pages]="spec.pageFamilies" />
        <cp-screen-acceptance-components [componentFamilies]="spec.componentFamilies" />
        <cp-screen-acceptance-passes [spec]="spec" />
        <cp-screen-acceptance-controls [spec]="spec" [access]="access" />
      </div>
    </section>
  `,
})
export class ScreenAcceptancePanelComponent {
  @Input({ required: true }) spec!: ScreenOperationalSpec;
  @Input({ required: true }) access!: AccessDecision;
}
