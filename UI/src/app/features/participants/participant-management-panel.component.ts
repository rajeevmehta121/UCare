import { NgFor, NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AccessDecision, ParticipantManagementState, ParticipantWorkspace } from '../../domain';

@Component({
  selector: 'cp-participant-management-panel',
  imports: [NgFor, NgIf],
  template: `
    <section class="participant-management-panel" *ngIf="state as workspaceState">
      <div class="toolbar">
        <strong>Participant Workspace</strong>
        <span>Relationship authority, duplicate prevention, visibility controls, and participant-level operational timeline.</span>
      </div>

      <div class="participant-switcher">
        <button
          type="button"
          class="participant-switcher-card"
          *ngFor="let participant of workspaceState.participants"
          [class.active]="participant.participantId === workspaceState.selectedParticipantId"
          (click)="selectParticipant.emit(participant.participantId)">
          <b>{{ participant.legalName }}</b>
          <span>{{ participant.identifier }} · {{ participant.payer }}</span>
          <small>{{ participant.status }} · duplicate {{ participant.duplicateRisk }}</small>
        </button>
      </div>

      <ng-container *ngIf="selectedParticipant(workspaceState) as participant">
        <div class="participant-hero">
          <article>
            <span>Selected participant</span>
            <strong>{{ participant.legalName }}</strong>
            <small>{{ participant.identifier }} · {{ participant.payer }}</small>
          </article>
          <article>
            <span>Relationship authority rows</span>
            <strong>{{ participant.relationshipAuthorities.length }}</strong>
            <small>Minimum necessary scope enforced before family-safe release</small>
          </article>
          <article>
            <span>Timeline events</span>
            <strong>{{ participant.timeline.length }}</strong>
            <small>Staff, family-approved, and restricted visibility bands</small>
          </article>
          <article>
            <span>Duplicate review</span>
            <strong>{{ participant.mergeCandidates.length }}</strong>
            <small>{{ participant.duplicateRisk === 'high' ? 'High merge risk' : 'No immediate merge lock' }}</small>
          </article>
        </div>

        <div class="participant-workspace-grid">
          <article class="participant-card">
            <header>
              <b>Relationship Authorities</b>
              <span>{{ access.scope }}</span>
            </header>
            <div class="participant-authority-row" *ngFor="let authority of participant.relationshipAuthorities">
              <div>
                <b>{{ authority.personName }}</b>
                <small>{{ authority.relationship }} · {{ authority.authority.join(', ') }}</small>
              </div>
              <small>{{ authority.expires }}</small>
              <button type="button" (click)="refreshAuthority.emit(authority.id)" [disabled]="!access.allowed">Refresh</button>
            </div>
          </article>

          <article class="participant-card">
            <header>
              <b>Visibility Timeline</b>
              <span>Five-pass review ready</span>
            </header>
            <div class="participant-timeline-row" *ngFor="let event of participant.timeline">
              <div>
                <b>{{ event.label }}</b>
                <small>{{ event.detail }}</small>
              </div>
              <small>{{ event.at }} · {{ event.visibility }}</small>
            </div>
          </article>

          <article class="participant-card">
            <header>
              <b>Duplicate Merge Candidates</b>
              <span>Independent review gate</span>
            </header>
            <div class="participant-merge-row" *ngFor="let candidate of participant.mergeCandidates">
              <div>
                <b>{{ candidate.label }}</b>
                <small>{{ candidate.matchReasons.join(' · ') }}</small>
              </div>
              <small>{{ candidate.status }}</small>
              <button type="button" (click)="queueMerge.emit(candidate.id)" [disabled]="!access.allowed || candidate.status !== 'open'">Queue review</button>
            </div>
            <p *ngIf="!participant.mergeCandidates.length" class="empty-state">No open merge candidates for the current participant.</p>
          </article>
        </div>
      </ng-container>
    </section>
  `,
})
export class ParticipantManagementPanelComponent {
  @Input() state?: ParticipantManagementState;
  @Input({ required: true }) access!: AccessDecision;
  @Output() selectParticipant = new EventEmitter<string>();
  @Output() queueMerge = new EventEmitter<string>();
  @Output() refreshAuthority = new EventEmitter<string>();

  selectedParticipant(state: ParticipantManagementState): ParticipantWorkspace | undefined {
    return state.participants.find((item) => item.participantId === state.selectedParticipantId) ?? state.participants[0];
  }
}
