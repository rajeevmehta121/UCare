import { Component, Input } from '@angular/core';

@Component({
  selector: 'cp-responsive-shell',
  template: `
    <section class="responsive-shell">
      <header>
        <strong>{{ title }}</strong>
        <span>{{ mobileMode }}</span>
      </header>
      <ng-content />
    </section>
  `,
})
export class CpResponsiveShellComponent {
  @Input() title = 'Responsive Shell';
  @Input() mobileMode = 'Phone-first priority actions';
}
