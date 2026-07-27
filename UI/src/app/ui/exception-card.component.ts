import { NgFor } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'cp-exception-card',
  imports: [NgFor],
  template: `
    <article class="exception-card">
      <header>
        <strong>{{ title }}</strong>
        <span>{{ severity }}</span>
      </header>
      <p>{{ summary }}</p>
      <ul>
        <li *ngFor="let blocker of blockers">{{ blocker }}</li>
      </ul>
    </article>
  `,
})
export class CpExceptionCardComponent {
  @Input() title = '';
  @Input() severity = 'important';
  @Input() summary = '';
  @Input() blockers: string[] = [];
}
