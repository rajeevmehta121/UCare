import { Component, Input } from '@angular/core';
import { AccessDecision } from '../../domain';
import { ScreenOperationalSpec } from './screen-specs';

@Component({
  selector: 'cp-screen-acceptance-controls',
  styles: [':host { display: contents; }'],
  template: `
    <article>
      <b>Controls</b>
      <span>Permission: {{ spec.primaryPermission }} / {{ access.allowed ? 'allowed' : 'limited' }}</span>
      <span>Mobile: {{ spec.mobileMode }}</span>
      <span>Route: {{ spec.routeFamily }}</span>
      <span>Seed volume: {{ spec.volumeTarget }}</span>
    </article>
  `,
})
export class ScreenAcceptanceControlsComponent {
  @Input({ required: true }) spec!: ScreenOperationalSpec;
  @Input({ required: true }) access!: AccessDecision;
}
