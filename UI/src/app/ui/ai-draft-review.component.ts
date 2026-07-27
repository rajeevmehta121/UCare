import { NgFor } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'cp-ai-draft-review',
  imports: [NgFor],
  template: `
    <section class="ai-draft-review">
      <header>
        <strong>{{ title }}</strong>
        <span>{{ state }}</span>
      </header>
      <p>{{ draft }}</p>
      <ul>
        <li *ngFor="let item of checks">{{ item }}</li>
      </ul>
    </section>
  `,
})
export class CpAiDraftReviewComponent {
  @Input() title = 'AI Draft Review';
  @Input() state = 'Human review required';
  @Input() draft = '';
  @Input() checks: string[] = [];
}
