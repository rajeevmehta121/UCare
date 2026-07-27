import { NgFor, NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AccessDecision, FamilyDependentAccess, FamilyPortalState } from '../../domain';

@Component({
  selector: 'cp-family-portal-panel',
  imports: [NgFor, NgIf],
  template: `
    <section class="family-portal-panel" *ngIf="portal">
      <div class="toolbar">
        <strong>Family Portal</strong>
        <span>Dependent authority, signatures, approved updates, sharing, billing, messages, and feedback review.</span>
      </div>

      <div class="dependent-switcher">
        <button
          type="button"
          class="family-dependent-button"
          *ngFor="let dependent of portal.dependents"
          [class.active]="dependent.participantId === portal.selectedDependentId"
          (click)="dependentChange.emit(dependent.participantId)"
        >
          <b>{{ dependent.participantName }}</b>
          <span>{{ dependent.relationship }}</span>
          <small>{{ dependent.authorityStatus }} · expires {{ dependent.authorityExpires }}</small>
        </button>
      </div>

      <ng-container *ngIf="selectedDependent() as dependent">
        <div class="family-dashboard">
          <article>
            <b>Schedule</b>
            <span>{{ dependent.scheduleStatus }}</span>
          </article>
          <article>
            <b>Transport</b>
            <span>{{ dependent.transportStatus }}</span>
          </article>
          <article>
            <b>Pickup Authority</b>
            <span>{{ dependent.pickupAuthority }}</span>
          </article>
          <article>
            <b>Billing and Messages</b>
            <span>{{ dependent.billingSummary }} · {{ dependent.messagesDue }} message{{ dependent.messagesDue === 1 ? '' : 's' }} due</span>
          </article>
        </div>

        <div class="family-authority-row">
          <span><b>Permitted</b> {{ dependent.permittedCategories.join(', ') }}</span>
          <span><b>Restricted</b> {{ dependent.restrictedCategories.join(', ') }}</span>
        </div>

        <section class="family-subgrid">
          <article>
            <header>
              <b>Signature Queue</b>
              <span class="badge">{{ dependent.signatureQueue.length }}</span>
            </header>
            <div class="signature-row" *ngFor="let signature of dependent.signatureQueue">
              <div>
                <b>{{ signature.title }}</b>
                <small>{{ signature.version }} · due {{ signature.due }} · requires {{ signature.requiredAuthority }}</small>
              </div>
              <span class="badge">{{ signature.status }}</span>
              <button type="button" (click)="sign.emit(signature.id)" [disabled]="!access.allowed || signature.status === 'signed'">Sign</button>
            </div>
          </article>

          <article>
            <header>
              <b>Approved Updates</b>
              <span class="badge">privacy preview</span>
            </header>
            <div class="brief-row" *ngFor="let update of dependent.approvedUpdates.slice(0, 4)">
              <span>{{ update.title }}</span>
              <small>{{ update.summary }} · {{ update.approvedBy }}</small>
            </div>
          </article>
        </section>

        <section class="family-subgrid">
          <article>
            <header>
              <b>Sharing and Access</b>
              <span class="badge">{{ dependent.authorityStatus }}</span>
            </header>
            <div class="sharing-row" *ngFor="let request of dependent.sharingRequests">
              <div>
                <b>{{ request.label }}</b>
                <small>{{ request.reason }}</small>
              </div>
              <span class="badge">{{ request.status }}</span>
              <button type="button" (click)="requestSharing.emit(request.id)" [disabled]="!access.allowed || request.status === 'active'">Request</button>
            </div>
          </article>

          <article>
            <header>
              <b>Feedback and Complaints</b>
              <span class="badge">review queue</span>
            </header>
            <div class="feedback-row" *ngFor="let feedback of dependent.feedbackDrafts">
              <div>
                <b>{{ feedback.category }} · {{ feedback.urgency }}</b>
                <small>{{ feedback.details }}</small>
                <small>{{ feedback.status }} · attachment {{ feedback.attachmentState }} · {{ feedback.trackingId || feedback.sourceAttribution }}</small>
              </div>
              <button type="button" (click)="submitFeedback.emit(feedback.id)" [disabled]="!access.allowed || feedback.status !== 'draft'">Submit</button>
            </div>
          </article>
        </section>
      </ng-container>
    </section>
  `,
})
export class FamilyPortalPanelComponent {
  @Input() portal?: FamilyPortalState;
  @Input({ required: true }) access!: AccessDecision;
  @Output() dependentChange = new EventEmitter<string>();
  @Output() sign = new EventEmitter<string>();
  @Output() submitFeedback = new EventEmitter<string>();
  @Output() requestSharing = new EventEmitter<string>();

  selectedDependent(): FamilyDependentAccess | undefined {
    return this.portal?.dependents.find((dependent) => dependent.participantId === this.portal?.selectedDependentId);
  }
}
