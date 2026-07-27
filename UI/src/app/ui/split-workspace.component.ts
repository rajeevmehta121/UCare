import { Component, Input } from '@angular/core';

@Component({
  selector: 'cp-split-workspace',
  template: `
    <section class="split-workspace">
      <header>
        <strong>{{ title }}</strong>
        <span>{{ detail }}</span>
      </header>
      <div class="split-body">
        <ng-content select="[primary]" />
        <ng-content select="[secondary]" />
      </div>
    </section>
  `,
})
export class CpSplitWorkspaceComponent {
  @Input() title = 'Workspace';
  @Input() detail = 'Primary work and governed context';
}
