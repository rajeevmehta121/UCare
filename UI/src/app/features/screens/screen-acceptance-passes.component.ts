import { Component, Input } from '@angular/core';
import { ScreenOperationalSpec } from './screen-specs';

@Component({
  selector: 'cp-screen-acceptance-passes',
  styles: [':host { display: contents; }'],
  template: `
    <article>
      <b>Six Passes</b>
      <span>UI: {{ spec.uiPass }}</span>
      <span>UX: {{ spec.uxPass }}</span>
      <span>Ease: {{ spec.easePass }}</span>
      <span>Validation: {{ spec.validationPass }}</span>
      <span>Security: {{ spec.securityPass }}</span>
      <span>Recovery: {{ spec.recoveryPass }}</span>
    </article>
  `,
})
export class ScreenAcceptancePassesComponent {
  @Input({ required: true }) spec!: ScreenOperationalSpec;
}
