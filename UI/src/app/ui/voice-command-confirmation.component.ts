import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'cp-voice-command-confirmation',
  template: `
    <section class="voice-command-confirmation">
      <strong>{{ command }}</strong>
      <span>{{ confirmation }}</span>
      <button type="button" (click)="approve.emit()">Approve voice draft</button>
    </section>
  `,
})
export class CpVoiceCommandConfirmationComponent {
  @Input() command = 'Create incident draft';
  @Input() confirmation = 'Voice source retained; user must approve before submit.';
  @Output() approve = new EventEmitter<void>();
}
