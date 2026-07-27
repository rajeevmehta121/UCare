import { NgFor } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'cp-secure-thread',
  imports: [NgFor],
  template: `
    <section class="secure-thread">
      <header>
        <strong>{{ subject }}</strong>
        <span>{{ permission }}</span>
      </header>
      <article *ngFor="let message of messages">
        <b>{{ message.sender }}</b>
        <span>{{ message.body }}</span>
      </article>
    </section>
  `,
})
export class CpSecureThreadComponent {
  @Input() subject = 'Secure Thread';
  @Input() permission = 'family.access';
  @Input() messages: Array<{ sender: string; body: string }> = [];
}
