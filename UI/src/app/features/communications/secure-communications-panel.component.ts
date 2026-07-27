import { NgFor, NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AccessDecision, SecureCommunicationThread } from '../../domain';

@Component({
  selector: 'cp-secure-communications-panel',
  imports: [NgFor, NgIf],
  template: `
    <section class="secure-communications-panel">
      <div class="toolbar">
        <strong>Secure Communications</strong>
        <span>Authority, preference, privacy preview, delivery, and disclosure audit rechecked before send.</span>
      </div>

      <div class="communication-grid">
        <article class="communication-thread" *ngFor="let thread of threads">
          <header>
            <div>
              <b>{{ thread.subject }}</b>
              <small>{{ thread.recipientName }} · {{ thread.audience }} · {{ thread.preferredChannel }} → {{ thread.fallbackChannel }}</small>
            </div>
            <span class="badge">{{ thread.status }}</span>
          </header>

          <div class="privacy-preview">
            <strong>Minimum Necessary Preview</strong>
            <span>{{ thread.privacyPreview }}</span>
            <small>Internal context retained: {{ thread.internalContext }}</small>
          </div>

          <div class="brief-row">
            <b>Recipient Authority</b>
            <span>{{ thread.recipientAuthority }}</span>
          </div>

          <div class="communication-columns">
            <section>
              <b>Validation</b>
              <div class="brief-row" *ngFor="let finding of thread.validationFindings">
                <span>{{ finding.label }}</span>
                <small>{{ finding.resolved ? 'resolved' : finding.severity }}</small>
              </div>
            </section>
            <section>
              <b>Delivery Events</b>
              <div class="brief-row" *ngFor="let event of thread.deliveryEvents.slice(0, 3)">
                <span>{{ event.channel }} · {{ event.status }}</span>
                <small>{{ event.reason }}</small>
              </div>
            </section>
          </div>

          <div class="brief-row" *ngIf="thread.disclosureAudit[0] as disclosure">
            <b>Disclosure Audit</b>
            <span>{{ disclosure.id }} · {{ disclosure.channel }} · minimum necessary {{ disclosure.minimumNecessary }}</span>
          </div>

          <div class="thread-messages">
            <b>Thread</b>
            <p *ngFor="let message of thread.messages.slice(0, 3)">
              <span>{{ message.sender }}</span>
              {{ message.body }}
              <small *ngIf="message.draft">draft</small>
            </p>
          </div>

          <footer>
            <button type="button" (click)="preview.emit(thread.id)" [disabled]="!access.allowed">Preview message</button>
            <button type="button" (click)="send.emit(thread.id)" [disabled]="!access.allowed || !canSend(thread)">Send with audit</button>
          </footer>
        </article>
      </div>
    </section>
  `,
})
export class SecureCommunicationsPanelComponent {
  @Input() threads: SecureCommunicationThread[] = [];
  @Input({ required: true }) access!: AccessDecision;
  @Output() preview = new EventEmitter<string>();
  @Output() send = new EventEmitter<string>();

  canSend(thread: SecureCommunicationThread): boolean {
    return thread.validationFindings.every((finding) => finding.resolved || finding.code === 'disclosure-audit');
  }
}
